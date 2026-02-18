$desktop = [System.Environment]::GetFolderPath('Desktop')
$shortcutPath = "$desktop\Brawl Stars Trivia.lnk"

# Delete old shortcut if it exists
if (Test-Path $shortcutPath) {
    Remove-Item $shortcutPath -Force
    Write-Host "Old shortcut deleted."
}

# Create new shortcut
$ws = New-Object -ComObject WScript.Shell
$shortcut = $ws.CreateShortcut($shortcutPath)
$shortcut.TargetPath = "c:\Users\zacha\.gemini\antigravity\playground\entropic-planck\brawl-stars-trivia\launch.bat"
$shortcut.WorkingDirectory = "c:\Users\zacha\.gemini\antigravity\playground\entropic-planck\brawl-stars-trivia"
$shortcut.Description = "Launch Brawl Stars Trivia Challenge"
$shortcut.Save()
Write-Host "New desktop shortcut created!"
