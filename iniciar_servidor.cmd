@echo off
chcp 65001 >nul
title Portal de Garantias BorgWarner do Brasil

cls
echo ===============================================================================
echo            PORTAL DE GARANTIAS BORGWARNER DO BRASIL - SERVIDOR
echo ===============================================================================
echo.

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERRO] Node.js nao foi localizado no sistema.
    echo.
    echo Por favor, instale o Node.js v18 ou superior antes de iniciar o servidor:
    echo https://nodejs.org/
    echo.
    pause
    exit /b 1
)

cd /d "%~dp0server"

if not exist "node_modules" (
    echo [INFO] Pasta node_modules nao encontrada.
    echo [INFO] Instalando dependencias do projeto via npm...
    call npm.cmd install
    if %errorlevel% neq 0 (
        echo [ERRO] Falha ao instalar dependencias do Node.js.
        pause
        exit /b 1
    )
    echo [OK] Dependencias instaladas com sucesso.
    echo.
)

echo [INFO] Inicializando servidor corporativo na porta 3001...
echo [INFO] Abrindo navegador padrao em http://localhost:3001...
echo.

start "" http://localhost:3001

node server.js

if %errorlevel% neq 0 (
    echo.
    echo [AVISO] O servidor foi encerrado.
    pause
)
