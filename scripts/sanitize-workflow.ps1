[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$InputPath,

    [Parameter(Mandatory = $true)]
    [string]$OutputPath
)

$ErrorActionPreference = 'Stop'

function Remove-Property {
    param(
        [Parameter(Mandatory = $true)]
        [object]$Object,

        [Parameter(Mandatory = $true)]
        [string]$Name
    )

    if ($null -ne $Object -and $Object.PSObject.Properties[$Name]) {
        $Object.PSObject.Properties.Remove($Name)
    }
}

if (-not (Test-Path -LiteralPath $InputPath -PathType Leaf)) {
    throw "Input workflow was not found: $InputPath"
}

$workflow = Get-Content -LiteralPath $InputPath -Raw |
    ConvertFrom-Json -Depth 100

# Remove workflow-level identifiers and runtime metadata.
foreach ($propertyName in @(
    'id',
    'versionId',
    'meta',
    'pinData',
    'staticData'
)) {
    Remove-Property -Object $workflow -Name $propertyName
}

# A public-demo workflow must never be active after import.
$workflow.active = $false

foreach ($node in $workflow.nodes) {
    # Remove reusable credential references from every node.
    Remove-Property -Object $node -Name 'credentials'

    # Remove environment-specific webhook identifiers.
    Remove-Property -Object $node -Name 'webhookId'

    # Replace random webhook paths with readable public-demo paths.
    switch ($node.name) {
        'WEB_GenerateLinkedInPost' {
            $node.parameters.path = 'skyqueen-linkedin-generate-demo'
        }
        'WEB_PublishLinkedInPost' {
            $node.parameters.path = 'skyqueen-linkedin-publish-demo'
        }
    }
}

# Convert to JSON before applying string-level redaction.
$json = $workflow | ConvertTo-Json -Depth 100

# Replace private or reusable values if they appear anywhere in the export.
$json = $json -replace `
    'https://[A-Za-z0-9.-]+\.cloudapp\.azure\.com', `
    'https://n8n-dev.example.com'

$json = $json -replace `
    '(?i)urn:li:person:[A-Za-z0-9_-]+', `
    'urn:li:person:REDACTED'

$json = $json -replace `
    '(?i)[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}', `
    'user@example.com'

$json = $json -replace `
    'sk-or-[A-Za-z0-9_-]{16,}', `
    'REDACTED_OPENROUTER_KEY'

$json = $json -replace `
    'tvly-[A-Za-z0-9_-]{16,}', `
    'REDACTED_TAVILY_KEY'

$json = $json -replace `
    'AIza[0-9A-Za-z_-]{30,}', `
    'REDACTED_GOOGLE_KEY'

$outputDirectory = Split-Path -Parent $OutputPath
if ($outputDirectory) {
    New-Item `
        -ItemType Directory `
        -Path $outputDirectory `
        -Force |
    Out-Null
}

$json | Set-Content -LiteralPath $OutputPath -Encoding utf8

# Validate that the output is still valid JSON.
$sanitizedWorkflow = Get-Content -LiteralPath $OutputPath -Raw |
    ConvertFrom-Json -Depth 100

# Workflow-specific acceptance checks.
$forbiddenPatterns = @(
    '"credentials"\s*:',
    '"instanceId"\s*:',
    '"versionId"\s*:',
    '"webhookId"\s*:',
    '"pinData"\s*:',
    '"staticData"\s*:',
    '\.cloudapp\.azure\.com',
    'urn:li:person:[A-Za-z0-9_-]+',
    'sk-or-[A-Za-z0-9_-]{16,}',
    'tvly-[A-Za-z0-9_-]{16,}',
    'AIza[0-9A-Za-z_-]{30,}'
)

$sanitizedText = Get-Content -LiteralPath $OutputPath -Raw
$findings = foreach ($pattern in $forbiddenPatterns) {
    if ($sanitizedText -match $pattern) {
        $pattern
    }
}

if ($findings) {
    $findings | ForEach-Object {
        Write-Host "Forbidden pattern remains: $_" -ForegroundColor Red
    }
    throw 'Workflow sanitization failed.'
}

if ($sanitizedWorkflow.active -ne $false) {
    throw 'Workflow sanitization failed: active must be false.'
}

$nodeNames = @($sanitizedWorkflow.nodes.name)

if ('MOCK_PublishLinkedInPost' -notin $nodeNames) {
    throw 'Workflow sanitization failed: mock publisher node is missing.'
}

if ('LNK_PublishLinkedInPost' -in $nodeNames) {
    throw 'Workflow sanitization failed: real LinkedIn node is still present.'
}

Write-Host "Sanitized workflow written to: $OutputPath" -ForegroundColor Green
Write-Host 'Workflow-specific sanitization validation passed.' -ForegroundColor Green
Write-Host 'Run scan-secrets.ps1 and validate-package.ps1 before committing.' -ForegroundColor Yellow
