@echo off
rem Copia el juego actualizado (generado por el editor) dentro del proyecto Android.
cd /d "%~dp0"
if not exist "..\game\michi-aventura.html" (echo No encuentro ..\game\michi-aventura.html & exit /b 1)
copy /Y "..\game\michi-aventura.html" "app\src\main\assets\index.html" >nul
echo Juego copiado a app\src\main\assets\index.html
