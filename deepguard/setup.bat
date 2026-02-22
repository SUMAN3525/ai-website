@echo off
REM DeepGuard Setup Script for Windows

echo.
echo  DeepGuard Setup Script
echo  ======================
echo.

REM Check prerequisites
echo Checking prerequisites...

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is required. Install from https://nodejs.org/
    exit /b 1
)

where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Python is required. Install from https://www.python.org/
    exit /b 1
)

where mongosh >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo MongoDB is required. Install from https://www.mongodb.com/
    exit /b 1
)

echo [OK] All prerequisites installed
echo.

REM Setup Frontend
echo Setting up frontend...
cd client
call npm install
echo [OK] Frontend dependencies installed
echo.

REM Setup Backend
echo Setting up backend...
cd ..\server
call npm install
copy .env.example .env
echo [OK] Backend dependencies installed
echo.

REM Setup AI Model
echo Setting up AI model...
cd ..\ai-model
python -m venv venv
call venv\Scripts\activate.bat
call python -m pip install --upgrade pip
call pip install -r requirements.txt
echo [OK] AI model dependencies installed
echo.

echo [SUCCESS] Setup complete!
echo.
echo Next steps:
echo 1. Start MongoDB: mongod
echo 2. Start Backend: cd server ^&^& npm run dev
echo 3. Start Frontend: cd client ^&^& npm run dev
echo 4. Start AI Model: cd ai-model ^&^& venv\Scripts\activate ^&^& python main.py
echo.
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo AI Model: http://localhost:8000
echo.
pause
