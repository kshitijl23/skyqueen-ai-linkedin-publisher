[CmdletBinding()]
param(
    [string]$RootPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$extensions = @(
    '.md', '.txt', '.json', '.js', '.jsx', '.ts', '.tsx',
    '.html', '.css', '.yml', '.yaml', '.xml', '.env', '.properties'
)

$excludedDirectories = @(
    '.git',
    'node_modules',
    'dist',
    'build',
    '.vite',
    '.cache',
    'coverage'
)

$patterns = [ordered]@{
    'OpenRouter key'        = 'sk-or-[A-Za-z0-9_-]{16,}'
    'Tavily key'            = 'tvly-[A-Za-z0-9_-]{16,}'
    'Google API key'        = 'AIza[0-9A-Za-z_-]{30,}'
    'GitHub token'          = 'gh[pousr]_[A-Za-z0-9]{20,}'
    'Slack token'           = 'xox[baprs]-[A-Za-z0-9-]{16,}'
    'Azure public host'     = '(?i)[A-Za-z0-9.-]+\.cloudapp\.azure\.com'
    'OAuth callback'        = '(?i)/rest/oauth2-credential/callback'
    'LinkedIn person URN'   = '(?i)urn:li:person:[A-Za-z0-9_-]+'
    'n8n credentials block' = '"credentials"\s*:'
    'n8n instance ID'       = '"instanceId"\s*:'
    'n8n version ID'        = '"versionId"\s*:'
    'n8n webhook ID'        = '"webhookId"\s*:'
    'Secret assignment'     = '(?i)(client_secret|api[_-]?key|access[_-]?token|refresh[_-]?token|password)\s*[:=]\s*["'']?[^\s,"'']{8,}'
    'Email address'         = '(?i)\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b'
}

$findings = @()

$files = Get-ChildItem -Path $RootPath -Recurse -File |
    Where-Object {
        $relative = $_.FullName.Substring($RootPath.Length).TrimStart('\','/')
        $segments = $relative -split '[\\/]'

        $isExcluded = @(
            $segments | Where-Object {
                $_ -in $excludedDirectories
            }
        ).Count -gt 0

        (-not $isExcluded) -and (
            $extensions -contains $_.Extension.ToLowerInvariant() -or
            $_.Name -eq '.env.example'
        )
    }

foreach ($file in $files) {
    $lineNumber = 0

    Get-Content -LiteralPath $file.FullName | ForEach-Object {
        $lineNumber++
        $line = $_

        foreach ($entry in $patterns.GetEnumerator()) {
            if ($line -match $entry.Value) {
                $safeExample = $line -match '(?i)(example\.com|replace[_-]?me|my_[a-z0-9_]+|your_[a-z0-9_]+|placeholder|changeme|redacted|<[^>]+>|\.example|process\.env\.|import\.meta\.env\.)'

                if (-not $safeExample) {
                    $findings += [pscustomobject]@{
                        Type = $entry.Key
                        File = $file.FullName.Substring($RootPath.Length).TrimStart('\','/')
                        Line = $lineNumber
                        Preview = $line.Trim()
                    }
                }
            }
        }
    }
}

if ($findings.Count -gt 0) {
    Write-Host 'Potential sensitive values were found:' -ForegroundColor Red
    $findings |
        Sort-Object File, Line, Type |
        Format-Table -AutoSize

    throw 'Secret scan failed. Inspect and remove or replace every finding before publishing.'
}

Write-Host 'Secret scan passed.' -ForegroundColor Green
