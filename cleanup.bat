@echo off
echo Starting HyamFinality cleanup for Vercel deployment...
echo.

echo Removing plugins directory...
if exist plugins rmdir /s /q plugins

echo Removing node_modules...
if exist node_modules rmdir /s /q node_modules

echo Removing .git directory...
if exist .git rmdir /s /q .git
if exist .git.backup rmdir /s /q .git.backup

echo Removing cache directories...
if exist .react-router rmdir /s /q .react-router
if exist __create rmdir /s /q __create
if exist test rmdir /s /q test

echo Removing lock files...
if exist bun.lock del /f /q bun.lock
if exist package-lock.json del /f /q package-lock.json
if exist yarn.lock del /f /q yarn.lock
if exist pnpm-lock.yaml del /f /q pnpm-lock.yaml

echo Removing test configuration...
if exist vitest.config.ts del /f /q vitest.config.ts

echo Cleanup complete!
echo Your project is now ready for Vercel deployment.
pause
