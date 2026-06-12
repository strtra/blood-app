param(
  [string]$branch = "feature/theme",
  [string]$message = "feat: add dark/light theme and responsive styles"
)

Write-Host "Staging changes..."
git add .

Write-Host "Committing: $message"
git commit -m $message
if($LASTEXITCODE -ne 0){
  Write-Host "Commit failed. Check git status and resolve any issues." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host "Pushing to origin/$branch..."
git push -u origin $branch
if($LASTEXITCODE -ne 0){
  Write-Host "Push failed. Check remote/permissions." -ForegroundColor Red
  exit $LASTEXITCODE
}

Write-Host "Done. Branch pushed: origin/$branch" -ForegroundColor Green
