@echo off
powershell -NoProfile -Command "$s = (New-Object -ComObject WScript.Shell).CreateShortcut([Environment]::GetFolderPath('Desktop') + '\Nexora.lnk'); $s.TargetPath = '%~dp0Nexora.exe'; $s.WorkingDirectory = '%~dp0'; $s.IconLocation = '%~dp0app.ico'; $s.Save()"
echo Nexora Desktop shortcut created!
pause