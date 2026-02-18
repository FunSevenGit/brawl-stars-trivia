@echo off
title Brawl Stars Trivia
cd /d "c:\Users\zacha\.gemini\antigravity\playground\entropic-planck\brawl-stars-trivia"
echo Starting Brawl Stars Trivia server...
echo.
echo Once you see "Available on: http://127.0.0.1:8080", open that URL in your browser.
echo Close this window to stop the server.
echo.
npx -y http-server . -p 8080 -o
pause
