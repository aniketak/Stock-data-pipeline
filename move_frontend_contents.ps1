# PowerShell helper to move frontend folder from src/frontend to frontend at repo root
Write-Host "Moving src\frontend -> frontend"
if (Test-Path "src\frontend") {
    Move-Item -Path "src\frontend\*" -Destination "frontend" -Force -Verbose
    Write-Host "Removing empty src folder if exists"
    if ((Get-ChildItem -Path src -Recurse | Measure-Object).Count -eq 0) {
        Remove-Item -Path src -Recurse -Force
    } else {
        Write-Host "src is not empty; not removing"
    }
} else {
    Write-Host "src\frontend does not exist"
}
