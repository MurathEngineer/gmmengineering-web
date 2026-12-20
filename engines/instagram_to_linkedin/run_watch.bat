@echo off
chcp 65001 >nul
title GMM Social Sync — Surekli Takip Modu (--watch)
cd /d "%~dp0"
python run.py --watch %*
echo.
pause
