@echo off
setlocal
title C2C Duality - Website Launcher

:: Automatically navigate to the project root directory (where this .bat file lives)
cd /d "%~dp0"
set "ROOT_DIR=%~dp0"
set "SERVER_DIR=%ROOT_DIR%server"
set "CLIENT_DIR=%ROOT_DIR%client"
set "BACKEND_PORT=4000"
set "FRONTEND_PORT=5173"
set "MONGODB_URI=mongodb://127.0.0.1:27017/redstring"
set "STARTED_MONGOD=0"

echo ============================================================
echo   C2C Duality - Two Halves of a Map
echo   Automatic Windows Launcher
echo ============================================================
echo.
echo [INFO] Project directory: "%ROOT_DIR%"
echo.

:: 1. Verify expected project folders and package.json files exist
if not exist "%SERVER_DIR%\package.json" (
    echo [ERROR] Could not find server\package.json in:
    echo         "%SERVER_DIR%"
    echo         Make sure START_WEBSITE.bat is in the main project folder.
    goto :error_exit
)

if not exist "%CLIENT_DIR%\package.json" (
    echo [ERROR] Could not find client\package.json in:
    echo         "%CLIENT_DIR%"
    echo         Make sure START_WEBSITE.bat is in the main project folder.
    goto :error_exit
)

:: 2. Check Node.js and npm
echo [1/5] Checking Node.js and npm...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo [ERROR] Node.js is NOT installed or not added to Windows PATH.
    echo         Please install the Node.js LTS version from:
    echo         https://nodejs.org/
    echo         After installing, restart your computer and try again.
    goto :error_exit
)

where npm >nul 2>&1
if errorlevel 1 (
    echo.
    echo [ERROR] npm is NOT available in Windows PATH.
    echo         Please reinstall Node.js LTS from https://nodejs.org/
    goto :error_exit
)

for /f "delims=" %%v in ('node -v') do set "NODE_VER=%%v"
for /f "delims=" %%v in ('call npm -v') do set "NPM_VER=%%v"
echo [OK] Found Node.js %NODE_VER% and npm %NPM_VER%.
echo.

:: 3. Check and install dependencies only if missing
echo [2/5] Checking project dependencies...
if not exist "%SERVER_DIR%\node_modules\express" (
    echo [INFO] Backend dependencies missing. Installing in server\...
    pushd "%SERVER_DIR%"
    call npm install
    if errorlevel 1 (
        popd
        echo.
        echo [ERROR] Failed to install backend dependencies in server\.
        echo         Check your internet connection and try again.
        goto :error_exit
    )
    popd
    echo [OK] Backend dependencies installed.
) else (
    echo [OK] Backend dependencies already available.
)

if not exist "%CLIENT_DIR%\node_modules\vite" (
    echo [INFO] Frontend dependencies missing. Installing in client\...
    pushd "%CLIENT_DIR%"
    call npm install
    if errorlevel 1 (
        popd
        echo.
        echo [ERROR] Failed to install frontend dependencies in client\.
        echo         Check your internet connection and try again.
        goto :error_exit
    )
    popd
    echo [OK] Frontend dependencies installed.
) else (
    echo [OK] Frontend dependencies already available.
)
echo.

:: Read PORT and MONGODB_URI from server\.env if present
if exist "%SERVER_DIR%\.env" (
    for /f "usebackq tokens=1,* delims==" %%A in ("%SERVER_DIR%\.env") do (
        if /I "%%A"=="PORT" if not "%%B"=="" set "BACKEND_PORT=%%B"
        if /I "%%A"=="MONGODB_URI" if not "%%B"=="" set "MONGODB_URI=%%B"
    )
)

:: 4. Ensure MongoDB is available if using local MongoDB
echo [3/5] Checking database configuration...
echo "%MONGODB_URI%" | findstr /I "127.0.0.1 localhost" >nul
if errorlevel 1 (
    echo [OK] Custom remote MONGODB_URI detected in server\.env. Skipping local MongoDB check.
    goto :check_ports
)

call :check_tcp 127.0.0.1 27017
if not errorlevel 1 (
    echo [OK] Local MongoDB is already running on port 27017.
    goto :check_ports
)

echo [INFO] Local MongoDB is not running on port 27017. Attempting to start it...
net start MongoDB >nul 2>&1
call :check_tcp 127.0.0.1 27017
if not errorlevel 1 (
    echo [OK] Started Windows MongoDB service.
    goto :check_ports
)

:: Try finding mongod.exe on PATH or in Program Files
set "MONGOD_EXE="
for /f "delims=" %%M in ('where mongod 2^>nul') do (
    if not defined MONGOD_EXE set "MONGOD_EXE=%%M"
)
if not defined MONGOD_EXE (
    for /f "delims=" %%M in ('powershell -NoProfile -Command "Get-ChildItem 'C:\Program Files\MongoDB\Server\*\bin\mongod.exe' -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | Select-Object -First 1 -ExpandProperty FullName"') do (
        set "MONGOD_EXE=%%M"
    )
)

if defined MONGOD_EXE (
    if not exist "%ROOT_DIR%.mongodb-data" mkdir "%ROOT_DIR%.mongodb-data"
    echo [INFO] Starting MongoDB from "%MONGOD_EXE%"...
    start "C2C Duality - MongoDB" /MIN "%MONGOD_EXE%" --dbpath "%ROOT_DIR%.mongodb-data" --port 27017
    set "STARTED_MONGOD=1"
    call :wait_tcp 127.0.0.1 27017 10
    if not errorlevel 1 (
        echo [OK] MongoDB started on port 27017.
        goto :check_ports
    )
)

echo.
echo [ERROR] MongoDB is NOT installed or not running on 127.0.0.1:27017.
echo         This website's backend requires MongoDB to store game rooms.
echo.
echo         How to fix this:
echo         Option A (Local MongoDB - Recommended):
echo           1. Download and install MongoDB Community Server from:
echo              https://www.mongodb.com/try/download/community
echo              (Or run in PowerShell as Admin: winget install MongoDB.Server)
echo           2. Leave "Install MongoDB as a Service" checked during setup.
echo           3. Double-click START_WEBSITE.bat again.
echo.
echo         Option B (Cloud MongoDB Atlas):
echo           Update MONGODB_URI in "%SERVER_DIR%\.env" with your Atlas URI.
goto :error_exit

:check_ports
echo.
echo [4/5] Checking if ports %BACKEND_PORT% and %FRONTEND_PORT% are free...
call :check_port_in_use %BACKEND_PORT%
if not errorlevel 1 (
    echo [ERROR] Port %BACKEND_PORT% is already in use by another program or server.
    echo         If the website is already running, close the previous server windows
    echo         first, or open http://localhost:%FRONTEND_PORT% in your browser.
    goto :error_exit
)
call :check_port_in_use %FRONTEND_PORT%
if not errorlevel 1 (
    echo [ERROR] Port %FRONTEND_PORT% is already in use by another program or server.
    echo         If the website is already running, close the previous server windows
    echo         first, or open http://localhost:%FRONTEND_PORT% in your browser.
    goto :error_exit
)
echo [OK] Ports %BACKEND_PORT% and %FRONTEND_PORT% are available.
echo.

:: 5. Start Backend and Frontend using existing package.json scripts
echo [5/5] Starting Backend and Frontend servers...
echo [INFO] Launching Backend Server (npm run dev in server\)...
start "C2C Duality - Backend Server" /D "%SERVER_DIR%" cmd /k "title C2C Duality - Backend Server && echo Starting Backend Server... && npm run dev"

echo [WAIT] Waiting for Backend Server on http://localhost:%BACKEND_PORT% ...
call :wait_http "http://localhost:%BACKEND_PORT%/" 20
if errorlevel 1 (
    echo.
    echo [ERROR] The Backend Server did not respond on http://localhost:%BACKEND_PORT% within 20 seconds.
    echo         Please check the "C2C Duality - Backend Server" window for details.
    goto :error_exit
)
echo [OK] Backend Server is ready on http://localhost:%BACKEND_PORT%

echo [INFO] Launching Frontend Server (npm run dev in client\)...
start "C2C Duality - Frontend (Vite)" /D "%CLIENT_DIR%" cmd /k "title C2C Duality - Frontend (Vite) && echo Starting Frontend Server... && npm run dev"

echo [WAIT] Waiting for Frontend Server on http://localhost:%FRONTEND_PORT% ...
call :wait_http "http://localhost:%FRONTEND_PORT%/" 20
if errorlevel 1 (
    echo.
    echo [ERROR] The Frontend Server did not respond on http://localhost:%FRONTEND_PORT% within 20 seconds.
    echo         Please check the "C2C Duality - Frontend (Vite)" window for details.
    goto :error_exit
)
echo [OK] Frontend Server is ready on http://localhost:%FRONTEND_PORT%
echo.

echo [INFO] Opening website in your default browser...
start "" "http://localhost:%FRONTEND_PORT%"
echo.
echo ============================================================
echo   WEBSITE IS RUNNING!
echo   Website URL : http://localhost:%FRONTEND_PORT%
echo   Backend API : http://localhost:%BACKEND_PORT%
echo.
echo   Keep the server windows open while using the website.
echo   To STOP the website and close all server windows:
echo     - Press any key in THIS window, OR
echo     - Close the Backend and Frontend windows manually.
echo ============================================================
echo.
pause >nul

echo.
echo [INFO] Stopping servers...
taskkill /FI "WINDOWTITLE eq C2C Duality - Frontend (Vite)*" /T /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq C2C Duality - Backend Server*" /T /F >nul 2>&1
if "%STARTED_MONGOD%"=="1" (
    taskkill /FI "WINDOWTITLE eq C2C Duality - MongoDB*" /T /F >nul 2>&1
)
echo [OK] All servers stopped.
ping -n 3 127.0.0.1 >nul
exit /b 0

:check_tcp
powershell -NoProfile -Command "try { $c = New-Object System.Net.Sockets.TcpClient; $ar = $c.BeginConnect('%~1', %~2, $null, $null); if ($ar.AsyncWaitHandle.WaitOne(500) -and $c.Connected) { $c.Close(); exit 0 } else { $c.Close(); exit 1 } } catch { exit 1 }" >nul 2>&1
exit /b %errorlevel%

:check_port_in_use
call :check_tcp 127.0.0.1 %~1
if not errorlevel 1 exit /b 0
call :check_tcp ::1 %~1
if not errorlevel 1 exit /b 0
exit /b 1

:wait_tcp
set /a "_tries=0"
:_wait_tcp_loop
call :check_tcp %~1 %~2
if not errorlevel 1 exit /b 0
set /a "_tries+=1"
if %_tries% GEQ %~3 exit /b 1
ping -n 2 127.0.0.1 >nul
goto :_wait_tcp_loop

:wait_http
set /a "_tries=0"
:_wait_http_loop
powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri '%~1' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -ge 200 -and $r.StatusCode -lt 400) { exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>&1
if not errorlevel 1 exit /b 0
set /a "_tries+=1"
if %_tries% GEQ %~2 exit /b 1
ping -n 2 127.0.0.1 >nul
goto :_wait_http_loop

:error_exit
echo.
echo ============================================================
echo   Startup stopped due to an error above.
echo   Press any key to close this window.
echo ============================================================
pause >nul
exit /b 1
