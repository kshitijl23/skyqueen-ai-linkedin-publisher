[CmdletBinding()]
param(
    [string]$RootPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$requiredPaths = @(
    'README.md',
    'SECURITY.md',
    'PUBLIC_DEMO_NOTICE.md',
    'LICENSE',
    '.gitignore',
    '.env.example',
    'frontend/README.md',
    'frontend/app/package.json',
    'frontend/app/src',
    'n8n/README.md',
    'n8n/workflows/skyqueen-linkedin-publisher.public-demo.json',
    'docs/architecture.md',
    'docs/security-and-guardrails.md',
    'docs/evidence-checklist.md'
)

$missing = foreach ($relativePath in $requiredPaths) {
    $fullPath = Join-Path $RootPath $relativePath

    if (-not (Test-Path -LiteralPath $fullPath)) {
        $relativePath
    }
}

if ($missing) {
    Write-Host 'Required repository paths are missing:' -ForegroundColor Red
    $missing | ForEach-Object {
        Write-Host " - $_"
    }
    throw 'Package validation failed.'
}

$privatePatterns = @(
    'private',
    'unsanitized',
    'raw-export',
    'raw_export'
)

$unsafeFiles = Get-ChildItem -Path $RootPath -Recurse -File |
    Where-Object {
        $relative = $_.FullName.Substring($RootPath.Length).TrimStart('\','/').ToLowerInvariant()

        @(
            $privatePatterns | Where-Object {
                $relative -like "*$_*"
            }
        ).Count -gt 0
    }

if ($unsafeFiles) {
    Write-Host 'Potential private-export files are present:' -ForegroundColor Red
    $unsafeFiles.FullName
    throw 'Package validation failed.'
}

$workflowPath = Join-Path `
    $RootPath `
    'n8n/workflows/skyqueen-linkedin-publisher.public-demo.json'

$workflow = Get-Content -LiteralPath $workflowPath -Raw |
    ConvertFrom-Json -Depth 100

if ($workflow.active -ne $false) {
    throw 'Package validation failed: the public-demo workflow must be inactive.'
}

$nodeNames = @($workflow.nodes.name)

$requiredNodes = @(
    'WEB_GenerateLinkedInPost',
    'AI_GenerateLinkedInPost',
    'LLM_OpenRouter_LinkedInPost',
    'RSP_ReturnLinkedInPost',
    'WEB_PublishLinkedInPost',
    'MOCK_PublishLinkedInPost',
    'RSP_ConfirmLinkedInPublish'
)

$missingNodes = $requiredNodes | Where-Object {
    $_ -notin $nodeNames
}

if ($missingNodes) {
    Write-Host 'Required workflow nodes are missing:' -ForegroundColor Red
    $missingNodes | ForEach-Object {
        Write-Host " - $_"
    }
    throw 'Package validation failed.'
}

if ('LNK_PublishLinkedInPost' -in $nodeNames) {
    throw 'Package validation failed: the real LinkedIn publishing node is present.'
}

$workflowText = Get-Content -LiteralPath $workflowPath -Raw

$forbiddenPatterns = @(
    '"credentials"\s*:',
    '"instanceId"\s*:',
    '"versionId"\s*:',
    '"webhookId"\s*:',
    '\.cloudapp\.azure\.com',
    'urn:li:person:[A-Za-z0-9_-]+'
)

foreach ($pattern in $forbiddenPatterns) {
    if ($workflowText -match $pattern) {
        throw "Package validation failed: forbidden workflow pattern remains: $pattern"
    }
}

Write-Host 'Required repository structure is present.' -ForegroundColor Green
Write-Host 'Sanitized SKYQueen workflow validation passed.' -ForegroundColor Green
