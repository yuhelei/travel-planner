@echo off
setlocal
title Travel Planner - http://127.0.0.1:8080
cd /d "%~dp0"

set "JAVABIN=java"
if exist "%JAVA_HOME%\bin\java.exe" set "JAVABIN=%JAVA_HOME%\bin\java.exe"

if not exist "target\travel-planner-1.0.0.jar" goto nojar

echo.
echo   Travel Planner is starting...
echo   Open http://127.0.0.1:8080 in your browser.
echo.
echo   Admin : admin / admin123
echo   User  : demo  / demo123
echo.
echo   Frontend files : .\frontend\   edit and refresh browser, no rebuild needed
echo   Database      : .\data\travel.mv.db   users are SAVED after restart
echo   H2 console    : http://127.0.0.1:8080/h2-console
echo   Keep this window open. Close it to stop the server.
echo.

"%JAVABIN%" "-Dfile.encoding=UTF-8" -jar "target\travel-planner-1.0.0.jar" "--spring.web.resources.static-locations=file:./frontend/,classpath:/static/"

echo.
echo Server stopped.
pause
goto :eof

:nojar
echo.
echo   [ERROR] target\travel-planner-1.0.0.jar not found.
echo   Run "mvn -DskipTests package" first, or start it from IntelliJ IDEA / VS Code.
echo.
pause
goto :eof
