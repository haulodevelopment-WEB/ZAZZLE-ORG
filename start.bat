@echo off
title Zazzle Salon — Dev Launcher
cls

echo =======================================================================
echo                           ZAZZLE SALON (v1.0)                         
echo            Haute Coiffure & Luxury Beauty Experience — Dev Server     
echo =======================================================================
echo.

:: 1. Launch Lightweight Frontend Server on port 3000
echo [1/3] Starting Frontend Server on http://localhost:3000...
start /b powershell -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -Command ^
  "$listener = [System.Net.HttpListener]::new();" ^
  "$listener.Prefixes.Add('http://localhost:3000/');" ^
  "$listener.Start();" ^
  "while ($listener.IsListening) {" ^
  "  try {" ^
  "    $ctx = $listener.GetContext();" ^
  "    $req = $ctx.Request;" ^
  "    $res = $ctx.Response;" ^
  "    $urlPath = $req.Url.LocalPath;" ^
  "    if ($urlPath -eq '/' -or [string]::IsNullOrWhiteSpace($urlPath)) { $urlPath = '/home/home.html' }" ^
  "    $filePath = '%~dp0frontend' + $urlPath.Replace('/', '\');" ^
  "    if (Test-Path $filePath -PathType Leaf) {" ^
  "      $bytes = [System.IO.File]::ReadAllBytes($filePath);" ^
  "    } elseif (Test-Path ($filePath.TrimEnd('\') + '\home.html')) {" ^
  "      $bytes = [System.IO.File]::ReadAllBytes($filePath.TrimEnd('\') + '\home.html');" ^
  "    } elseif (Test-Path ($filePath.TrimEnd('\') + '\index.html')) {" ^
  "      $bytes = [System.IO.File]::ReadAllBytes($filePath.TrimEnd('\') + '\index.html');" ^
  "    } else {" ^
  "      $bytes = [System.Text.Encoding]::UTF8.GetBytes('<html><body><h2>404 - Not Found</h2><p><a href=\"/home/home.html\">Go to Home</a></p></body></html>');" ^
  "      $res.StatusCode = 404;" ^
  "    }" ^
  "    $ext = [System.IO.Path]::GetExtension($filePath).ToLower();" ^
  "    $res.ContentType = switch ($ext) {" ^
  "      '.html' { 'text/html; charset=utf-8' }" ^
  "      '.css'  { 'text/css; charset=utf-8' }" ^
  "      '.js'   { 'application/javascript; charset=utf-8' }" ^
  "      '.png'  { 'image/png' }" ^
  "      '.jpg'  { 'image/jpeg' }" ^
  "      '.jpeg' { 'image/jpeg' }" ^
  "      '.svg'  { 'image/svg+xml' }" ^
  "      '.ico'  { 'image/x-icon' }" ^
  "      default { 'application/octet-stream' }" ^
  "    };" ^
  "    $res.ContentLength64 = $bytes.Length;" ^
  "    $res.OutputStream.Write($bytes, 0, $bytes.Length);" ^
  "    $res.OutputStream.Close();" ^
  "  } catch {}" ^
  "}"

echo Frontend URL    : http://localhost:3000/home/home.html
echo.

:: 2. Auto-Launch Chrome / Default Browser
echo [2/3] Opening Zazzle Salon in browser...
start /b powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "for ($i=0; $i -lt 20; $i++) {" ^
  "  try {" ^
  "    $r = Invoke-WebRequest -Uri 'http://localhost:3000/home/home.html' -UseBasicParsing -TimeoutSec 2;" ^
  "    if ($r.StatusCode -eq 200) {" ^
  "      try { Start-Process 'chrome' 'http://localhost:3000/home/home.html' } catch { Start-Process 'http://localhost:3000/home/home.html' };" ^
  "      break;" ^
  "    }" ^
  "  } catch {};" ^
  "  Start-Sleep -Milliseconds 600;" ^
  "}"

echo.
echo [3/3] Starting Spring Boot Application...
echo Backend Port    : http://localhost:8080
echo.
echo =======================================================================
echo   Zazzle Salon is live! Press Ctrl+C in this terminal to stop server.
echo =======================================================================
echo.

if exist "%~dp0mvnw.cmd" (
  call "%~dp0mvnw.cmd" spring-boot:run
) else (
  echo Spring Boot wrapper not found. Running frontend server.
  pause
)
