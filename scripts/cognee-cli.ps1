param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]] $CogneeArgs
)

$Root = Resolve-Path (Join-Path $PSScriptRoot "..")
$env:DATA_ROOT_DIRECTORY = Join-Path $Root ".cognee\.data_storage"
$env:SYSTEM_ROOT_DIRECTORY = Join-Path $Root ".cognee\.cognee_system"
$env:CACHE_ROOT_DIRECTORY = Join-Path $Root ".cognee\.cognee_cache"

New-Item -ItemType Directory -Force -Path $env:DATA_ROOT_DIRECTORY, $env:SYSTEM_ROOT_DIRECTORY, $env:CACHE_ROOT_DIRECTORY | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $env:SYSTEM_ROOT_DIRECTORY "databases") | Out-Null

& "C:\.venvs\cognee-radis-hackathon\Scripts\cognee-cli.exe" @CogneeArgs

