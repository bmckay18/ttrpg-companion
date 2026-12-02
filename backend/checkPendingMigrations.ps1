Write-Host "Checking for pending migrations."

dotnet ef migrations has-pending-model-changes --project Data/Data.csproj --startup-project Api/Api.csproj --configuration Release

if ($LASTEXITCODE -ne 0) {
    Write-Error "Failed to create migration."
    exit 1
}