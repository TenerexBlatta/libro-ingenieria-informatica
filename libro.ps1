<#
.SYNOPSIS
  Prepara, compila y abre el libro de Ingeniería Informática.

.DESCRIPTION
  Sin opciones: instala las dependencias si faltan, valida kb/, genera dist/libro.html y lo abre.

.PARAMETER Dev
  Abre el servidor de desarrollo (Vite) en http://localhost:5173 en lugar de compilar.

.PARAMETER Pruebas
  Ejecuta las pruebas, la comprobación de tipos y la validación del contenido, sin compilar.

.PARAMETER SinAbrir
  Compila sin abrir el libro al terminar.

.PARAMETER Reinstalar
  Borra node_modules y vuelve a instalar las dependencias antes de seguir.

.EXAMPLE
  .\libro.ps1
.EXAMPLE
  .\libro.ps1 -Dev
.EXAMPLE
  .\libro.ps1 -Pruebas
#>
[CmdletBinding()]
param(
  [switch]$Dev,
  [switch]$Pruebas,
  [switch]$SinAbrir,
  [switch]$Reinstalar
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

function Write-Paso([string]$texto) { Write-Host ''; Write-Host "== $texto" -ForegroundColor Cyan }
function Stop-ConError([string]$texto) { Write-Host ''; Write-Host "ERROR: $texto" -ForegroundColor Red; exit 1 }
function Invoke-Paso([string]$titulo, [string]$exe, [string[]]$argumentos) {
  Write-Paso $titulo
  & $exe @argumentos
  if ($LASTEXITCODE -ne 0) { Stop-ConError "falló: $exe $($argumentos -join ' ')" }
}

# 1. Node 24 o superior (ejecuta las herramientas .ts sin compilarlas).
$node = Get-Command node -ErrorAction SilentlyContinue
if ($null -eq $node) { Stop-ConError 'no encuentro Node.js. Instala Node 24 o superior desde https://nodejs.org y vuelve a abrir la terminal.' }
$version = (& node --version).TrimStart('v')
$mayor = [int]($version.Split('.')[0])
if ($mayor -lt 24) { Stop-ConError "este proyecto necesita Node 24 o superior; tienes la $version." }
Write-Host "Node $version" -ForegroundColor DarkGray

# 2. Dependencias.
if ($Reinstalar -and (Test-Path -LiteralPath 'node_modules')) {
  Write-Paso 'Borrando node_modules'
  Remove-Item -LiteralPath 'node_modules' -Recurse -Force -Confirm:$false
}
if (-not (Test-Path -LiteralPath 'node_modules')) {
  if (Test-Path -LiteralPath 'package-lock.json') { Invoke-Paso 'Instalando dependencias (npm ci)' 'npm' @('ci') }
  else { Invoke-Paso 'Instalando dependencias (npm install)' 'npm' @('install') }
}

# 3. Lo que se pidió.
if ($Pruebas) {
  Invoke-Paso 'Pruebas' 'npm' @('test')
  Invoke-Paso 'Tipos' 'npm' @('run', 'check')
  Invoke-Paso 'Validación del contenido' 'node' @('herramientas/atlas.ts', 'validar')
  Write-Host ''; Write-Host 'Todo en verde.' -ForegroundColor Green
  exit 0
}

if ($Dev) {
  # El servidor de desarrollo lee src/generado/libro.json: se regenera antes (compilar también valida).
  Invoke-Paso 'Validando y generando los datos del libro' 'node' @('herramientas/atlas.ts', 'compilar')
  Write-Paso 'Servidor de desarrollo en http://localhost:5173 (Ctrl+C para salir)'
  Start-Process 'http://localhost:5173'
  & npm run dev -- --port 5173 --strictPort
  exit $LASTEXITCODE
}

Invoke-Paso 'Validando y compilando el libro' 'node' @('herramientas/atlas.ts', 'compilar')
$libro = Join-Path $PSScriptRoot 'dist\libro.html'
if (-not (Test-Path -LiteralPath $libro)) { Stop-ConError 'la compilación terminó pero no encuentro dist\libro.html.' }
Write-Host ''; Write-Host "Listo: $libro" -ForegroundColor Green
if (-not $SinAbrir) { Invoke-Item -LiteralPath $libro }
