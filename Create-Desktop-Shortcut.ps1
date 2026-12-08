$WScriptShell = New-Object -ComObject WScript.Shell
$DesktopPath = [Environment]::GetFolderPath('Desktop')
$TargetDir = "C:\Users\LENOVO\OneDrive\Documents\Student 2"
$ExePath = Join-Path $TargetDir "SeonStudyRoom.exe"
$IconPath = Join-Path $TargetDir "assets\app_icon.ico"
$ShortcutPath = Join-Path $DesktopPath "Seon Study Room.lnk"

$Shortcut = $WScriptShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = $ExePath
$Shortcut.WorkingDirectory = $TargetDir
$Shortcut.IconLocation = "$IconPath, 0"
$Shortcut.Description = "Adaptive Student Life Assistant - Playful Neo-Pop Study Sanctuary"
$Shortcut.Save()

Write-Output "✅ Desktop shortcut created successfully at: $ShortcutPath"

