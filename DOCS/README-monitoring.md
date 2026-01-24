# 📊 Optomall Change Monitoring System

Система автоматического мониторинга изменений для проекта Optomall - комплексное решение для отслеживания, документирования и управления изменениями в кодовой базе.

## 🚀 Быстрый старт

### Для Windows (PowerShell):
```powershell
# Базовая проверка изменений
.\change-monitor.ps1

# С полной генерацией отчета
.\change-monitor.ps1 -GenerateReport

# С проверкой зависимостей
.\change-monitor.ps1 -CheckDependencies

# Все опции сразу
.\change-monitor.ps1 -GenerateReport -CheckDependencies
```

### Для Linux/macOS (Bash):
```bash
# Сделать скрипт исполняемым
chmod +x change-monitor.sh

# Запустить мониторинг
./change-monitor.sh
```

## 📁 Структура файлов

```
optomall-root/
├── CHANGE_LOG.md              # Основной журнал изменений
├── change-monitor.ps1         # PowerShell скрипт (Windows)
├── change-monitor.sh          # Bash скрипт (Linux/macOS)
├── monitor-config.conf        # Конфигурационный файл
└── README-monitoring.md       # Эта документация
```

## 📊 Функциональность

### 🔍 Автоматическое отслеживание:
- **Git изменения**: unstaged, staged, untracked файлы
- **Backend изменения**: миграции, контроллеры, модели
- **Frontend изменения**: компоненты, сервисы, переводы
- **Зависимости**: изменения в composer.json и package.json
- **Критические файлы**: автоматическое выявление важных изменений

### 📈 Метрики и мониторинг:
- Количество измененных файлов
- Время последнего изменения
- Типы измененных файлов
- Критичность изменений

### 📋 Генерация отчетов:
- Подробный отчет об изменениях
- Статистика по типам файлов
- История коммитов
- Список затронутых модулей

## ⚙️ Конфигурация

### Основные параметры (monitor-config.conf):

```bash
# Базовые настройки
PROJECT_NAME="Optomall"
MONITOR_INTERVAL_MINUTES=30

# Директории для мониторинга
BACKEND_DIR="taobao-back"
FRONTEND_DIR="taobao-front"

# Пороги и лимиты
FILE_CHANGE_THRESHOLD=50
WARNING_THRESHOLD_PERCENTAGE=80
CRITICAL_THRESHOLD_PERCENTAGE=95
```

### Настройки уведомлений:

```bash
# Email уведомления
ENABLE_EMAIL_NOTIFICATIONS=true
EMAIL_RECIPIENTS=("admin@optomall.uz" "dev-team@optomall.uz")

# Slack интеграция
ENABLE_SLACK_NOTIFICATIONS=true
SLACK_WEBHOOK_URL="https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK"

# Webhook уведомления
ENABLE_WEBHOOK_NOTIFICATIONS=true
WEBHOOK_URL="https://your-monitoring-service.com/webhook"
```

## 🛠️ Использование

### Регулярный мониторинг:
Добавьте в cron (Linux) или Task Scheduler (Windows):

```bash
# Каждые 30 минут
*/30 * * * * /path/to/change-monitor.sh

# Ежедневно в 9:00
0 9 * * * /path/to/change-monitor.sh -GenerateReport
```

### Ручной запуск:
```powershell
# PowerShell (Windows)
.\change-monitor.ps1 -GenerateReport -OutputDir "C:\Reports"

# Bash (Linux/macOS)
./change-monitor.sh
```

## 📈 Пример вывода

```
🔍 Optomall Change Monitor
========================
📁 Проверка изменений в Git:
⚠️  Найдены unstaged изменения:
  app/Http/Controllers/ProductController.php
  resources/views/products.blade.php

📁 Проверка изменений в Backend (Laravel):
📊 Найдены новые миграции:
  2026_01_19_120000_add_product_variants_table.php
📱 Найдены недавние изменения в контроллерах:
  ProductController.php
  OrderController.php

📁 Проверка изменений в Frontend (Next.js):
🧩 Найдены недавние изменения в компонентах:
  ProductCard.tsx
  OrderSummary.tsx
🌐 Найдены недавние изменения в переводах:
  ru.json
  uz.json

✅ Мониторинг завершен
💡 Рекомендация: Обновите CHANGE_LOG.md при внесении значимых изменений
```

## 🚨 Уровни критичности изменений

### 🔴 Высокая критичность:
- Изменения в миграциях БД
- Изменения в критических API endpoints
- Изменения в системе аутентификации
- Изменения в платежной системе

### 🟡 Средняя критичность:
- Изменения в бизнес-логике
- Изменения в основных компонентах
- Изменения в сервисах интеграции
- Изменения в переводах

### 🟢 Низкая критичность:
- Добавление новых файлов
- Изменения в документации
- Минорные правки кода
- Обновления зависимостей

## 📊 Интеграции

### CI/CD интеграция:
```yaml
# GitHub Actions пример
name: Change Monitoring
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  monitor-changes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run Change Monitor
        run: ./change-monitor.sh -GenerateReport
      - name: Upload Report
        uses: actions/upload-artifact@v2
        with:
          name: change-report
          path: /tmp/optomall-changes-*.txt
```

### Prometheus/Grafana:
```bash
# Экспорт метрик
EXPORT_METRICS_TO_PROMETHEUS=true
PROMETHEUS_EXPORTER_PORT=9090
```

## 🔧 Расширение функциональности

### Добавление кастомных проверок:
```bash
# В change-monitor.sh/.ps1
function Check-CustomModule {
    # Ваша логика проверки
}
```

### Кастомные уведомления:
```bash
# В конфигурации
CUSTOM_NOTIFICATION_SCRIPT="/path/to/your/notification-script.sh"
```

## 📞 Поддержка

### Частые проблемы:

**Q: Скрипт не находит файлы проекта**
A: Проверьте переменные путей в конфигурации

**Q: Ошибки с правами доступа**
A: Убедитесь, что скрипт имеет права на чтение директорий

**Q: Не отправляются уведомления**
A: Проверьте настройки SMTP/Slack/webhook

### Логирование:
```bash
# Просмотр логов
tail -f logs/change-monitor.log

# Отладочный режим
LOG_LEVEL="DEBUG"
```

## 📅 Планирование улучшений

- [ ] Интеграция с Jira/Trello
- [ ] Автоматическое создание Pull Request
- [ ] ML-анализ паттернов изменений
- [ ] Предиктивный анализ рисков
- [ ] Интеграция с ChatOps
- [ ] Мобильные уведомления

---

*Система мониторинга Optomall v1.0*
*Последнее обновление: 19 января 2026 г.*