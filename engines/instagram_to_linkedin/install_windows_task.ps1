# ==============================================================================
# GMM Engineering — Instagram (@gmm.engineering) -> LinkedIn (/in/gmmengineering/)
# Windows Zamanlanmis Gorev Kurulumu (Her 15 Dakikada Bir Arka Planda Calisir)
# ==============================================================================
param(
    [int]$IntervalMinutes = 15
)

$ErrorActionPreference = "Stop"
$EngineDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RunPy = Join-Path $EngineDir "run.py"

$PyExe = (Get-Command python -ErrorAction SilentlyContinue).Source
if (-not $PyExe) { $PyExe = (Get-Command py -ErrorAction SilentlyContinue).Source }
if (-not $PyExe) { throw "Python 3 bulunamadi. PATH'e Python ekleyin." }

$Action = New-ScheduledTaskAction -Execute $PyExe -Argument "`"$RunPy`" --once" -WorkingDirectory $EngineDir
$TriggerLogon = New-ScheduledTaskTrigger -AtLogOn
$TriggerRepeat = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(1) -RepetitionInterval (New-TimeSpan -Minutes $IntervalMinutes)
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -MultipleInstances IgnoreNew

Register-ScheduledTask `
    -TaskName "GMM_Instagram_To_LinkedIn_Sync" `
    -Action $Action `
    -Trigger @($TriggerLogon, $TriggerRepeat) `
    -Settings $Settings `
    -Description "Instagram @gmm.engineering gonderilerini LinkedIn /in/gmmengineering/ profiline senkronize eder." `
    -Force | Out-Null

Write-Host "[OK] GMM_Instagram_To_LinkedIn_Sync gorevi her $IntervalMinutes dakikada bir calisacak sekilde kuruldu." -ForegroundColor Green
