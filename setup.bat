@echo off
echo Setting up Email Dashboard...

echo.
echo Installing frontend dependencies...
cd email-dashboard
call npm install

echo.
echo Installing backend dependencies...
cd ..\conversational-rag-bot
pip install -r requirements.txt

echo.
echo Setup complete! Run start-services.bat to start both services.
pause