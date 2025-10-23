@echo off
echo Starting Email Dashboard Services...

echo.
echo Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo.
echo Starting RAG Microservice (Backend)...
start "RAG Service" cmd /k "cd conversational-rag-bot && python main.py"

timeout /t 3 /nobreak > nul

echo.
echo Starting Frontend Dashboard...
start "Frontend" cmd /k "cd email-dashboard && npm run dev"

echo.
echo Services starting...
echo - RAG Service: http://localhost:8000
echo - Frontend: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul