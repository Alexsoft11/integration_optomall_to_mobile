#!/bin/bash
# change-monitor.sh - Скрипт мониторинга изменений в проекте Optomall

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$PROJECT_ROOT/taobao-back"
FRONTEND_DIR="$PROJECT_ROOT/taobao-front"
CHANGELOG_FILE="$PROJECT_ROOT/CHANGE_LOG.md"

echo -e "${BLUE}🔍 Optomall Change Monitor${NC}"
echo "========================"

# Функция для проверки изменений в Git
check_git_changes() {
    echo -e "\n${YELLOW}📁 Проверка изменений в Git:${NC}"
    
    cd "$PROJECT_ROOT"
    
    # Проверяем unstaged изменения
    if [[ -n $(git diff --name-only) ]]; then
        echo -e "${RED}⚠️  Найдены unstaged изменения:${NC}"
        git diff --name-only | head -10
        [[ $(git diff --name-only | wc -l) -gt 10 ]] && echo "... и еще $(( $(git diff --name-only | wc -l) - 10 )) файлов"
    fi
    
    # Проверяем staged изменения
    if [[ -n $(git diff --cached --name-only) ]]; then
        echo -e "${YELLOW}📝 Найдены staged изменения:${NC}"
        git diff --cached --name-only | head -10
    fi
    
    # Проверяем непрослеженные файлы
    if [[ -n $(git ls-files --others --exclude-standard) ]]; then
        echo -e "${BLUE}🆕 Найдены новые файлы:${NC}"
        git ls-files --others --exclude-standard | head -10
    fi
}

# Функция для проверки изменений в backend
check_backend_changes() {
    echo -e "\n${GREEN}🔧 Проверка изменений в Backend (Laravel):${NC}"
    
    cd "$BACKEND_DIR"
    
    # Проверяем новые миграции
    if [[ -n $(find database/migrations -name "*.php" -newer "$CHANGELOG_FILE" 2>/dev/null) ]]; then
        echo -e "${YELLOW}📊 Найдены новые миграции:${NC}"
        find database/migrations -name "*.php" -newer "$CHANGELOG_FILE" -exec basename {} \;
    fi
    
    # Проверяем изменения в контроллерах
    if [[ -n $(find app/Http/Controllers -name "*.php" -newer "$CHANGELOG_FILE" 2>/dev/null) ]]; then
        echo -e "${BLUE}📱 Найдены изменения в контроллерах:${NC}"
        find app/Http/Controllers -name "*.php" -newer "$CHANGELOG_FILE" -exec basename {} \;
    fi
    
    # Проверяем изменения в моделях
    if [[ -n $(find app/Models -name "*.php" -newer "$CHANGELOG_FILE" 2>/dev/null) ]]; then
        echo -e "${GREEN}🗃️  Найдены изменения в моделях:${NC}"
        find app/Models -name "*.php" -newer "$CHANGELOG_FILE" -exec basename {} \;
    fi
}

# Функция для проверки изменений в frontend
check_frontend_changes() {
    echo -e "\n${GREEN}🎨 Проверка изменений в Frontend (Next.js):${NC}"
    
    cd "$FRONTEND_DIR"
    
    # Проверяем изменения в компонентах
    if [[ -n $(find src/components -name "*.tsx" -newer "$CHANGELOG_FILE" 2>/dev/null) ]]; then
        echo -e "${YELLOW}🧩 Найдены изменения в компонентах:${NC}"
        find src/components -name "*.tsx" -newer "$CHANGELOG_FILE" -exec basename {} \;
    fi
    
    # Проверяем изменения в сервисах
    if [[ -n $(find src/services -name "*.ts" -newer "$CHANGELOG_FILE" 2>/dev/null) ]]; then
        echo -e "${BLUE}🔌 Найдены изменения в сервисах:${NC}"
        find src/services -name "*.ts" -newer "$CHANGELOG_FILE" -exec basename {} \;
    fi
    
    # Проверяем изменения в переводах
    if [[ -n $(find src/translate -name "*.json" -newer "$CHANGELOG_FILE" 2>/dev/null) ]]; then
        echo -e "${GREEN}🌐 Найдены изменения в переводах:${NC}"
        find src/translate -name "*.json" -newer "$CHANGELOG_FILE" -exec basename {} \;
    fi
}

# Функция для генерации отчета об изменениях
generate_change_report() {
    echo -e "\n${BLUE}📋 Генерация отчета об изменениях:${NC}"
    
    REPORT_FILE="/tmp/optomall-changes-$(date +%Y%m%d-%H%M%S).txt"
    
    {
        echo "Optomall Change Report - $(date)"
        echo "=================================="
        echo ""
        
        echo "GIT STATUS:"
        cd "$PROJECT_ROOT"
        git status --porcelain
        echo ""
        
        echo "RECENT COMMITS:"
        git log --oneline -10
        echo ""
        
        echo "UNTRACKED FILES:"
        git ls-files --others --exclude-standard
        echo ""
        
        echo "MODIFIED FILES:"
        git diff --name-only HEAD
        
    } > "$REPORT_FILE"
    
    echo -e "${GREEN}✅ Отчет сохранен в: $REPORT_FILE${NC}"
    echo "Вы можете просмотреть его командой: cat $REPORT_FILE"
}

# Функция для проверки зависимостей
check_dependencies() {
    echo -e "\n${YELLOW}📦 Проверка зависимостей:${NC}"
    
    # Проверяем backend зависимости
    if [[ -f "$BACKEND_DIR/composer.json" ]]; then
        cd "$BACKEND_DIR"
        if [[ $(git diff composer.json | wc -l) -gt 0 ]]; then
            echo -e "${RED}⚠️  Найдены изменения в composer.json${NC}"
            echo "Последние изменения:"
            git diff composer.json --stat
        fi
    fi
    
    # Проверяем frontend зависимости
    if [[ -f "$FRONTEND_DIR/package.json" ]]; then
        cd "$FRONTEND_DIR"
        if [[ $(git diff package.json | wc -l) -gt 0 ]]; then
            echo -e "${RED}⚠️  Найдены изменения в package.json${NC}"
            echo "Последние изменения:"
            git diff package.json --stat
        fi
    fi
}

# Основной скрипт
main() {
    echo -e "${BLUE}🚀 Запуск системы мониторинга изменений Optomall${NC}"
    
    check_git_changes
    check_backend_changes
    check_frontend_changes
    check_dependencies
    generate_change_report
    
    echo -e "\n${GREEN}✅ Мониторинг завершен${NC}"
    echo -e "${YELLOW}💡 Рекомендация: Обновите CHANGE_LOG.md при внесении значимых изменений${NC}"
}

# Запуск основного скрипта
main