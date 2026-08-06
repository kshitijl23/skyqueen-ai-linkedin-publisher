[CmdletBinding()]
param(
    [string]$RootPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$excludedDirectories = @(
    '.git',
    'node_modules',
    'dist',
    'build',
    '.vite',
    '.cache',
    'coverage'
)

$patterns = @(
    '\b(19|20)\d{2}[-/]\d{1,2}[-/]\d{1,2}\b',
    '\b\d{1,2}[-/]\d{1,2}[-/](19|20)\d{2}\b',
    '(?i)\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},?\s+(19|20)\d{2}\b',
    '(?i)\bLast updated\b',
    '(?i)\bCreated on\b'
)

$findings = @()

$files = Get-ChildItem -Path $RootPath -Recurse -File -Include *.md,*.txt |
    Where-Object {
        $relative = $_.FullName.Substring($RootPath.Length).TrimStart('\','/')
        $segments = $relative -split '[\\/]'

        @(
            $segments | Where-Object {
                $_ -in $excludedDirectories
            }
        ).Count -eq 0
    }

foreach ($file in $files) {
    $lineNumber = 0

    Get-Content -LiteralPath $file.FullName | ForEach-Object {
        $lineNumber++
        $line = $_

        foreach ($pattern in $patterns) {
            if ($line -match $pattern) {
                $findings += [pscustomobject]@{
                    File = $file.FullName.Substring($RootPath.Length).TrimStart('\','/')
                    Line = $lineNumber
                    Text = $line.Trim()
                }
            }
        }
    }
}

if ($findings.Count -gt 0) {
    $findings | Format-Table -AutoSize
    throw 'Document date scan failed. Remove dates and date-status labels from public documentation.'
}

Write-Host 'Document date scan passed.' -ForegroundColor Green
