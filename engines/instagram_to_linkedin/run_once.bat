@echo off
chcp 65001 >nul
title GMM Social Sync — Tek Seferlik Calistir (--once)
cd /d "%~dp0"
python run.py --once %*
echo.
pause
