# change-monitor.ps1 - PowerShell скрипт мониторинга изменений в проекте Optomall

param(
    [switch]$GenerateReport = $false,
    [switch]$CheckDependencies = $false,
    [string]$OutputDir = "$env:TEMP"
)

# Цвета для вывода (Windows PowerShell)
$colors = @{
    Red = "Red"
    Green = "Green"
    Yellow = "Yellow"
    Blue = "Blue"
    Cyan = "Cyan"
    White = "White"
}

Write-Host "🔍 Optomall Change Monitor" -ForegroundColor $colors.Blue
Write-Host "========================" -ForegroundColor $colors.Blue

# Получаем пути к директориям
$ProjectRoot = Split-Path $PSScriptRoot -Parent
$BackendDir = Join-Path $ProjectRoot "taobao-back"
$FrontendDir = Join-Path $ProjectRoot "taobao-front"
$ChangelogFile = Join-Path $ProjectRoot "CHANGE_LOG.md"

function Write-Section {
    param([string]$Title, [string]$Color = "Yellow")
    Write-Host "`n📁 $Title" -ForegroundColor $Color
}

function Check-GitChanges {
    Write-Section "Проверка изменений в Git"
    
    Set-Location $ProjectRoot
    
    try {
        # Проверяем unstaged изменения
        $unstaged = git diff --name-only 2>$null
        if ($unstaged) {
            Write-Host "⚠️  Найдены unstaged изменения:" -ForegroundColor $colors.Red
            $unstaged | Select-Object -First 10 | ForEach-Object { Write-Host "  $_" -ForegroundColor $colors.White }
            if ($unstaged.Count -gt 10) {
                Write-Host "  ... и еще $($unstaged.Count - 10) файлов" -ForegroundColor $colors.Yellow
            }
        }
        
        # Проверяем staged изменения
        $staged = git diff --cached --name-only 2>$null
        if ($staged) {
            Write-Host "📝 Найдены staged изменения:" -ForegroundColor $colors.Yellow
            $staged | Select-Object -First 10 | ForEach-Object { Write-Host "  $_" -ForegroundColor $colors.White }
        }
        
        # Проверяем непрослеженные файлы
        $untracked = git ls-files --others --exclude-standard 2>$null
        if ($untracked) {
            Write-Host "🆕 Найдены новые файлы:" -ForegroundColor $colors.Blue
            $untracked | Select-Object -First 10 | ForEach-Object { Write-Host "  $_" -ForegroundColor $colors.White }
        }
        
        # Показываем статус
        Write-Host "`n📊 Git Status:" -ForegroundColor $colors.Cyan
        git status --short 2>$null
        
    } catch {
        Write-Host "❌ Ошибка при работе с Git: $($_.Exception.Message)" -ForegroundColor $colors.Red
    }
}

function Check-BackendChanges {
    Write-Section "Проверка изменений в Backend (Laravel)" $colors.Green
    
    if (Test-Path $BackendDir) {
        Set-Location $BackendDir
        
        # Проверяем новые миграции
        $migrations = Get-ChildItem -Path "database/migrations" -Filter "*.php" -Recurse -ErrorAction SilentlyContinue |
                     Where-Object { $_.CreationTime -gt (Get-Item $ChangelogFile -ErrorAction SilentlyContinue).LastWriteTime }
        
        if ($migrations) {
            Write-Host "📊 Найдены новые миграции:" -ForegroundColor $colors.Yellow
            $migrations | ForEach-Object { Write-Host "  $($_.Name)" -ForegroundColor $colors.White }
        }
        
        # Проверяем изменения в контроллерах
        $controllers = Get-ChildItem -Path "app/Http/Controllers" -Filter "*.php" -Recurse -ErrorAction SilentlyContinue |
                      Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-7) }
        
        if ($controllers) {
            Write-Host "📱 Найдены недавние изменения в контроллерах:" -ForegroundColor $colors.Blue
            $controllers | ForEach-Object { Write-Host "  $($_.Name)" -ForegroundColor $colors.White }
        }
        
        # Проверяем изменения в моделях
        $models = Get-ChildItem -Path "app/Models" -Filter "*.php" -Recurse -ErrorAction SilentlyContinue |
                 Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-7) }
        
        if ($models) {
            Write-Host "🗃️  Найдены недавние изменения в моделях:" -ForegroundColor $colors.Green
            $models | ForEach-Object { Write-Host "  $($_.Name)" -ForegroundColor $colors.White }
        }
    } else {
        Write-Host "❌ Директория backend не найдена: $BackendDir" -ForegroundColor $colors.Red
    }
}

function Check-FrontendChanges {
    Write-Section "Проверка изменений в Frontend (Next.js)" $colors.Green
    
    if (Test-Path $FrontendDir) {
        Set-Location $FrontendDir
        
        # Проверяем изменения в компонентах
        $components = Get-ChildItem -Path "src/components" -Filter "*.tsx" -Recurse -ErrorAction SilentlyContinue |
                     Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-7) }
        
        if ($components) {
            Write-Host "🧩 Найдены недавние изменения в компонентах:" -ForegroundColor $colors.Yellow
            $components | Select-Object -First 10 | ForEach-Object { Write-Host "  $($_.Name)" -ForegroundColor $colors.White }
        }
        
        # Проверяем изменения в сервисах
        $services = Get-ChildItem -Path "src/services" -Filter "*.ts" -Recurse -ErrorAction SilentlyContinue |
                   Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-7) }
        
        if ($services) {
            Write-Host "🔌 Найдены недавние изменения в сервисах:" -ForegroundColor $colors.Blue
            $services | ForEach-Object { Write-Host "  $($_.Name)" -ForegroundColor $colors.White }
        }
        
        # Проверяем изменения в переводах
        $translations = Get-ChildItem -Path "src/translate" -Filter "*.json" -Recurse -ErrorAction SilentlyContinue |
                       Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-7) }
        
        if ($translations) {
            Write-Host "🌐 Найдены недавние изменения в переводах:" -ForegroundColor $colors.Green
            $translations | ForEach-Object { Write-Host "  $($_.Name)" -ForegroundColor $colors.White }
        }
    } else {
        Write-Host "❌ Директория frontend не найдена: $FrontendDir" -ForegroundColor $colors.Red
    }
}

function Check-Dependencies {
    Write-Section "Проверка зависимостей" $colors.Yellow
    
    # Проверяем backend зависимости
    $composerJson = Join-Path $BackendDir "composer.json"
    if (Test-Path $composerJson) {
        $composerModified = (Get-Item $composerJson).LastWriteTime
        if ($composerModified -gt (Get-Date).AddDays(-7)) {
            Write-Host "⚠️  Найдены недавние изменения в composer.json" -ForegroundColor $colors.Red
            Write-Host "  Последнее изменение: $composerModified" -ForegroundColor $colors.White
        }
    }
    
    # Проверяем frontend зависимости
    $packageJson = Join-Path $FrontendDir "package.json"
    if (Test-Path $packageJson) {
        $packageModified = (Get-Item $packageJson).LastWriteTime
        if ($packageModified -gt (Get-Date).AddDays(-7)) {
            Write-Host "⚠️  Найдены недавние изменения в package.json" -ForegroundColor $colors.Red
            Write-Host "  Последнее изменение: $packageModified" -ForegroundColor $colors.White
        }
    }
}

function Generate-ChangeReport {
    Write-Section "Генерация отчета об изменениях" $colors.Blue
    
    $timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $reportFile = Join-Path $OutputDir "optomall-changes-$timestamp.txt"
    
    try {
        $reportContent = @"
Optomall Change Report - $(Get-Date)
==================================

PROJECT ROOT: $ProjectRoot
BACKEND DIR: $BackendDir
FRONTEND DIR: $FrontendDir

GIT STATUS:
$((git status --porcelain 2>$null) -join "`n")

RECENT COMMITS:
$((git log --oneline -10 2>$null) -join "`n")

UNTRACKED FILES:
$((git ls-files --others --exclude-standard 2>$null) -join "`n")

MODIFIED FILES (last 7 days):
"@
        
        # Добавляем список измененных файлов
        $recentFiles = Get-ChildItem -Path $ProjectRoot -Recurse -File |
                      Where-Object { $_.LastWriteTime -gt (Get-Date).AddDays(-7) -and $_.FullName -notlike "*node_modules*" -and $_.FullName -notlike "*.git*" } |
                      Select-Object -First 50
        
        $reportContent += ($recentFiles | ForEach-Object { $_.FullName.Replace($ProjectRoot, "") }) -join "`n"
        
        $reportContent | Out-File -FilePath $reportFile -Encoding UTF8
        
        Write-Host "✅ Отчет сохранен в: $reportFile" -ForegroundColor $colors.Green
        Write-Host "Вы можете просмотреть его командой: Get-Content '$reportFile'" -ForegroundColor $colors.Yellow
        
    } catch {
        Write-Host "❌ Ошибка при генерации отчета: $($_.Exception.Message)" -ForegroundColor $colors.Red
    }
}

# Основной скрипт
try {
    Write-Host "🚀 Запуск системы мониторинга изменений Optomall" -ForegroundColor $colors.Blue
    
    Check-GitChanges
    Check-BackendChanges
    Check-FrontendChanges
    
    if ($CheckDependencies) {
        Check-Dependencies
    }
    
    if ($GenerateReport) {
        Generate-ChangeReport
    }
    
    Write-Host "`n✅ Мониторинг завершен" -ForegroundColor $colors.Green
    Write-Host "💡 Рекомендация: Обновите CHANGE_LOG.md при внесении значимых изменений" -ForegroundColor $colors.Yellow
    
} catch {
    Write-Host "❌ Критическая ошибка: $($_.Exception.Message)" -ForegroundColor $colors.Red
    exit 1
} finally {
    # Возвращаемся в исходную директорию
    Set-Location $PSScriptRoot
}