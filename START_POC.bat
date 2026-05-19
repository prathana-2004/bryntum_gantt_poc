@echo off
echo ========================================================
echo KTern Gantt POC - 1-Click Setup and Run (No Errors)
echo ========================================================
echo.
echo Installing Backend dependencies and starting server...
start cmd /k "cd backend && npm install && echo Backend running on port 3000... && npm start"

echo.
echo Installing Frontend dependencies and starting UI...
start cmd /k "cd frontend && npm install --legacy-peer-deps && echo Frontend starting up... && npm start"

echo.
echo Setup complete. Two terminal windows have opened.
echo Please wait for the frontend terminal to say "Compiled successfully".
echo Then, view the Gantt chart at: http://localhost:4200
pause