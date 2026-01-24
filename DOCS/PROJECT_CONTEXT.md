    # 📋 КОНТЕКСТ ПРОЕКТА OPTOMALL

    ## 🏗️ Обзор проекта

    **Название проекта**: OPTOMALL  
    **Архитектура**: Full-stack веб-приложение с фронтендом на Next.js и бэкендом на Laravel  
    **Назначение**: Трансграничный e-commerce платформа, соединяющая международных клиентов с китайскими маркетплейсами (Taobao, 1688, Tmall)  
    **Целевые рынки**: Узбекистан, Россия, англоязычные регионы  
    **Основные языки**: Узбекский (по умолчанию), Русский, Английский

    ---

    ## 🏗️ ТЕХНИЧЕСКАЯ АРХИТЕКТУРА

    ### 🔧 Бэкенд (Laravel)
    - **Framework**: Laravel 11.x (PHP 8.2+)
    - **Authentication**: Laravel Sanctum (JWT-based)
    - **API Documentation**: OpenAPI/Swagger (L5-Swagger)
    - **Admin Panel**: Filament 3.x with Shield permissions
    - **Database**: MySQL/MariaDB
    - **Queue System**: Redis/Laravel Queues
    - **Caching**: Redis
    - **Storage**: Local/Cloud storage drivers

    ### 🎨 Фронтенд (Next.js)
    - **Framework**: Next.js 14.x (App Router)
    - **Language**: TypeScript
    - **Styling**: Ant Design + Styled Components + SCSS
    - **State Management**: Zustand
    - **Internationalization**: next-intl
    - **HTTP Client**: Axios
    - **Animations**: Anime.js, AOS, Swiper
    - **UI Components**: Ant Design + Custom components

    ### 🔌 Сервисы интеграции
    - **Chinese Marketplaces**:
    - Taobao/Tmall API via TMAPI
    - 1688 (Alibaba) API via TMAPI
    - OneBound API proxy
    - Custom China proxy server
    - **Translation**: RapidAPI translation service
    - **Image Processing**: Sharp
    - **Notifications**: Resend.email, Slack

    ---

    ## 📁 СТРУКТУРА ПРОЕКТА

    ```
    d:\test\NEW CHANGE OPTOMALL\
    ├── taobao-back/              # Laravel Backend
    │   ├── app/
    │   │   ├── Console/          # CLI Commands
    │   │   ├── Enums/           # Enumerations
    │   │   ├── Events/          # Event classes
    │   │   ├── Exports/         # Excel exports
    │   │   ├── Filament/        # Admin panel resources
    │   │   ├── Helpers/         # Helper functions
    │   │   ├── Http/
    │   │   │   ├── Controllers/ # API controllers
    │   │   │   ├── Middleware/  # Request middleware
    │   │   │   ├── Requests/    # Form requests/validation
    │   │   │   └── Resources/   # API resources
    │   │   ├── Listeners/       # Event listeners
    │   │   ├── Mail/           # Email templates
    │   │   ├── Models/         # Eloquent models
    │   │   ├── Notifications/  # Notification classes
    │   │   ├── Policies/       # Authorization policies
    │   │   ├── Providers/      # Service providers
    │   │   ├── Services/       # Business logic services
    │   │   └── Traits/         # Reusable traits
    │   ├── config/             # Configuration files
    │   ├── database/
    │   │   ├── factories/      # Model factories
    │   │   ├── migrations/     # Database migrations
    │   │   └── seeders/        # Database seeders
    │   ├── public/             # Public assets
    │   ├── resources/
    │   │   ├── lang/           # Language files
    │   │   └── views/          # Blade templates
    │   ├── routes/             # Route definitions
    │   └── tests/              # Test suite
    │
    └── taobao-front/           # Next.js Frontend
        ├── public/             # Static assets
        ├── src/
        │   ├── components/     # Reusable UI components
        │   ├── constants/      # Application constants
        │   ├── features/       # Feature-based modules
        │   ├── interfaces/     # TypeScript interfaces
        │   ├── mockdata/       # Mock data for development
        │   ├── pages/          # Next.js pages
        │   ├── services/       # API service layer
        │   ├── store/          # Global state management
        │   ├── styles/         # Global styles
        │   ├── translate/      # Translation files
        │   ├── ui/             # UI component library
        │   └── utils/          # Utility functions
        └── next.config.mjs     # Next.js configuration
    ```

    ---

    ## 🚀 ОСНОВНАЯ ФУНКЦИОНАЛЬНОСТЬ

    ### 🛍️ Управление товарами
    - **Multi-marketplace Integration**: Taobao, 1688, Tmall
    - **Product Search**: Keyword and image-based search
    - **Product Details**: Real-time data synchronization
    - **Price Tracking**: Dynamic pricing with discounts
    - **Inventory Management**: Stock availability checks
    - **Product Caching**: Local caching with background sync

    ### 🌐 Интернационализация
    - **Supported Languages**: Uzbek (default), Russian, English
    - **Dynamic Content**: Language-specific product descriptions
    - **RTL Support**: Ready for right-to-left languages
    - **Localized UI**: All interface elements translated

    ### 👤 Управление пользователями
    - **Authentication**: Email/Phone registration + Google OAuth
    - **Profile Management**: Personal information, addresses
    - **Order History**: Complete purchase tracking
    - **Wishlist**: Save favorite products
    - **Notifications**: SMS/email alerts

    ### 📦 Обработка заказов
    - **Basket System**: Multi-item shopping cart
    - **Order Groups**: Bundle related orders
    - **Status Tracking**: Real-time order status updates
    - **Delivery Calculation**: Weight-based shipping costs
    - **Payment Integration**: Bank card processing

    ### 📊 Функции администратора
    - **Filament Dashboard**: Comprehensive admin panel
    - **User Management**: Role-based access control
    - **Order Management**: Status updates, cancellations
    - **Product Catalog**: Category management
    - **Analytics**: Sales reports and statistics

    ---

    ## 🔌 API ЭНДПОИНТЫ

    ### Аутентификация
    ```
    POST /api/register
    POST /api/login
    POST /api/google-login
    POST /api/send-otp
    POST /api/verify-otp
    POST /api/password/forgot
    POST /api/password/reset
    ```

    ### API товаров
    ```
    GET /api/products-from-taobao
    GET /api/categories-from-taobao
    GET /api/search-products-from-taobao
    GET /api/product-detail-from-taobao
    GET /api/product-detail-tmapi
    GET /api/cached-product
    POST /api/sync-product
    ```

    ### Управление заказами
    ```
    POST /api/orders
    GET /api/orders
    GET /api/user-basket
    POST /api/user-basket
    PUT /api/edit-order
    DELETE /api/remove
    ```

    ### Профиль пользователя
    ```
    GET /api/user-get-data
    POST /api/profile/update-email
    POST /api/profile/update-phone
    POST /api/profile/update-password
    ```

    ---

    ## 🌍 ИНТЕГРАЦИЯ С КИТАЙСКИМИ МАРКЕТПЛЕЙСАМИ

    ### 🔄 Источники данных
    1. **TMAPI Service**: Primary integration for Taobao/1688
    2. **OneBound API**: Backup data source and proxy service
    3. **Custom Proxy**: `china-proxy.optomall.uz` for Chinese API access
    4. **Kongcrdv API**: Additional product data source

    ### 📡 Ключевые интеграции
    - **Product Search**: Multi-provider search with fallback mechanisms
    - **Real-time Pricing**: Live price updates from Chinese platforms
    - **Inventory Sync**: Automatic stock level synchronization
    - **Shipping Calculations**: China domestic shipping costs
    - **Product Images**: CDN-optimized image processing

    ### 🔐 API ключи и токены
    - `TMAPI_TOKEN`: Main integration token
    - `ONEBOUND_SECRET`: Backup service credentials
    - Various proxy and translation service keys

    ---

    ## 🛠️ НАСТРОЙКА РАЗРАБОТКИ

    ### Требования бэкенда
    ```bash
    # PHP Dependencies
    composer install

    # Environment setup
    cp .env.example .env
    php artisan key:generate

    # Database migration
    php artisan migrate --seed

    # Development server
    php artisan serve
    ```

    ### Требования фронтенда
    ```bash
    # Node dependencies
    npm install

    # Development server
    npm run dev

    # Build for production
    npm run build
    ```

    ### Переменные окружения (Backend .env)
    ```env
    APP_URL=http://localhost:8000
    DB_CONNECTION=mysql
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=optomall
    DB_USERNAME=root
    DB_PASSWORD=

    TMAPI_TOKEN=your_tmapi_token
    ONEBOUND_SECRET=your_onebound_secret

    MAIL_MAILER=smtp
    MAIL_HOST=smtp.resend.com
    MAIL_PORT=587
    MAIL_USERNAME=your_resend_key
    ```

    ### Переменные окружения (Frontend .env.local)
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:8000/api
    NEXT_PUBLIC_APP_URL=http://localhost:3001
    ```

    ---

    ## 📱 КЛЮЧЕВЫЕ ФУНКЦИИ ПО МОДУЛЯМ

    ### 🏠 Главная страница
    - Dynamic sliders/content management
    - Featured product sections
    - Category browsing
    - Search functionality

    ### 🛒 Покупательский опыт
    - Product catalog with filters
    - Detailed product views
    - Shopping cart management
    - Wishlist functionality
    - Multi-language product descriptions

    ### 💳 Процесс оформления заказа
    - Address selection/entry
    - Delivery time scheduling
    - Payment method selection
    - Order confirmation

    ### 📊 Панель пользователя
    - Order history and tracking
    - Profile management
    - Saved items
    - Message center
    - Purchase analytics

    ### 🛠️ Панель администратора
    - User management
    - Order processing
    - Product catalog maintenance
    - Content management
    - Analytics and reporting

    ---

    ## 🔒 МЕРЫ БЕЗОПАСНОСТИ

    ### Безопасность бэкенда
    - **Sanctum Authentication**: Token-based API security
    - **Rate Limiting**: Request throttling (1200 requests/minute)
    - **Input Validation**: Form request validation
    - **Authorization**: Policy-based access control
    - **SQL Injection Protection**: Eloquent ORM protection
    - **XSS Prevention**: Output escaping

    ### Безопасность фронтенда
    - **CSRF Protection**: Form security tokens
    - **Input Sanitization**: Client-side validation
    - **Secure Headers**: HTTP security headers
    - **Environment Variables**: Secure credential storage

    ### Безопасность API
    - **Origin Validation**: CORS restrictions
    - **Token Expiration**: Automatic token refresh
    - **Request Signing**: Secure API communications
    - **Audit Logging**: Security event tracking

    ---

    ## 📈 ОПТИМИЗАЦИЯ ПРОИЗВОДИТЕЛЬНОСТИ

    ### Оптимизации бэкенда
    - **Database Indexing**: Optimized query performance
    - **Query Caching**: Redis-based result caching
    - **Background Jobs**: Queue-based processing
    - **API Response Caching**: HTTP-level caching
    - **Pagination**: Efficient data loading

    ### Оптимизации фронтенда
    - **Code Splitting**: Dynamic imports and chunking
    - **Image Optimization**: Unoptimized but CDN-ready
    - **Bundle Analysis**: Size monitoring
    - **Lazy Loading**: Component lazy loading
    - **Prefetching**: Strategic resource prefetching

    ### Сетевые оптимизации
    - **CDN Integration**: Cloudflare/global CDN
    - **Compression**: Gzip/Brotli compression
    - **Caching Strategies**: Browser and server caching
    - **Connection Pooling**: HTTP client optimization

    ---

    ## 🐛 МОНИТОРИНГ И ОТЛАДКА

    ### Отслеживание ошибок
    - **Laravel Telescope**: Backend debugging dashboard
    - **Log Aggregation**: Structured logging system
    - **Performance Monitoring**: Query and request timing
    - **Exception Handling**: Comprehensive error catching

    ### Инструменты разработки
    - **API Documentation**: Swagger/OpenAPI UI
    - **Database Seeding**: Test data generation
    - **Testing Suite**: PHPUnit for backend
    - **Debugging Tools**: Xdebug integration ready

    ---

    ## 🚀 КОНФИГУРАЦИЯ ДЕПЛОЯ

    ### Продуктовое окружение
    - **Web Server**: Nginx/Apache
    - **PHP-FPM**: Process manager
    - **Database**: MySQL 8.x/PostgreSQL
    - **Cache**: Redis cluster
    - **Queue**: Redis/Laravel Horizon
    - **SSL**: Let's Encrypt certificates

    ### Скрипты деплоя
    - **Frontend**: `deploy.sh` for production builds
    - **Process Manager**: PM2/ecosystem.config.js
    - **Health Checks**: Automated service monitoring
    - **Backup Systems**: Database and file backups

    ### CI/CD пайплайн
    - **Build Automation**: Package.json scripts
    - **Testing Integration**: Automated test runs
    - **Deployment Hooks**: Post-deployment scripts
    - **Rollback Procedures**: Quick rollback capabilities

    ---

    ## 📞 ПОДДЕРЖКА И ОБСЛУЖИВАНИЕ

    ### Документация
    - **API Docs**: Auto-generated Swagger documentation
    - **Code Comments**: Inline documentation
    - **Architecture Diagrams**: System overview diagrams
    - **Deployment Guides**: Step-by-step deployment instructions

    ### Задачи обслуживания
    - **Database Migrations**: Version-controlled schema changes
    - **Cache Clearing**: Scheduled cache invalidation
    - **Log Rotation**: Automated log management
    - **Security Updates**: Regular dependency updates

    ---

    ## 🆕 НЕДАВНИЕ ОБНОВЛЕНИЯ И ДОРОЖНАЯ КАРТА

    ### Недавние улучшения
    - ✅ Multi-language support (UZ/RU/EN)
    - ✅ 1688 marketplace integration
    - ✅ Improved product caching system
    - ✅ Enhanced admin panel features
    - ✅ Better error handling and logging

    ### Будущие улучшения
    - 🔄 Mobile app development
    - 🔄 Advanced analytics dashboard
    - 🔄 AI-powered product recommendations
    - 🔄 Multi-currency support
    - 🔄 Enhanced search algorithms

    ---

    ## 📞 КОНТАКТНАЯ ИНФОРМАЦИЯ

    **Technical Lead**: [Team contact information]  
    **Support Email**: [support@optomall.uz]  
    **Development Team**: [Developer contacts]  
    **Infrastructure**: [DevOps contact]

    ---
    
    ## 📝 ШАБЛОН ЖУРНАЛА ИЗМЕНЕНИЙ
    
    # Optomall Change Log
    
    ## [Дата]
    ### 🛠️ Изменение: [Краткое описание]
    **Затронутые модули:**
    - Backend: [список файлов Laravel]
    - Frontend: [список файлов Next.js]
    - Интеграции: [какие API затронуты]
    
    **Зависимости:**
    - Нужно обновить: `composer.json` / `package.json`
    - Миграции БД: [название миграции]
    - Environment переменные: [новые ключи]
    
    **Тестирование:**
    - Модульные тесты: [файлы тестов]
    - Интеграционные тесты: [сценарии]
    - Ручное тестирование: [чек-лист]
    
    **Риски:**
    - Высокий/Средний/Низкий
    - Митигирующие действия: [как снизить риски]
    
    **Откат:**
    - Команда отката: `git revert [commit]`
    - Восстановление БД: `php artisan migrate:rollback`
    
    ## 🔍 ФРЕЙМВОРК АНАЛИЗА РИСКОВ
    
    На основе предоставленного контекста optomall.uz, проанализируй риски перед изменением [УКАЖИ ЧТО ИМЕННО МЕНЯЕМ].
    
    ## 🔍 1. АНАЛИЗ ТЕКУЩЕГО СОСТОЯНИЯ
    **Влияние на маркетплейсы:**
    - Какие из API будут затронуты? (TMAPI/OneBound/Kongcrdv)
    - Как это повлияет на синхронизацию товаров?
    - Будут ли изменения в структуре данных от китайских площадок?
    
    **Межъязыковые зависимости:**
    - Какие файлы переводов нужно обновить? (translate/ в frontend, lang/ в backend)
    - Как изменения отразятся на трех языках (UZ/RU/EN)?
    
    ## 🏗️ 2. АРХИТЕКТУРНЫЕ ЗАВИСИМОСТИ
    **Зависимости Backend (Laravel):**
    - Модели в `app/Models/`, которые будут затронуты
    - Сервисы в `app/Services/`, зависящие от изменений
    - API контроллеры в `app/Http/Controllers/`
    - Миграции БД, которые нужно обновить
    
    **Зависимости Frontend (Next.js):**
    - Компоненты в `src/components/`
    - API сервисы в `src/services/`
    - Состояние в `src/store/`
    - Интерфейсы в `src/interfaces/`
    
    ## 🇨🇳 3. ОСОБЕННОСТИ КИТАЙСКИХ ИНТЕГРАЦИЙ
    **Лимиты и ограничения API:**
    - Как изменение повлияет на лимиты TMAPI/OneBound?
    - Нужно ли обновить proxy конфигурацию (`china-proxy.optomall.uz`)?
    - Есть ли риски блокировки из-за изменения паттернов запросов?
    
    **Синхронизация данных:**
    - Как изменения повлияют на кэширование товаров?
    - Нужно ли пересинхронизировать существующие товары?
    - Как это повлияет на актуальность цен и остатков?
    
    ## 🔄 4. МЕЖСЕРВИСНАЯ КОММУНИКАЦИЯ
    **Laravel → Next.js API:**
    - Какие endpoints будут затронуты?
    - Нужно ли обновить Swagger документацию?
    - Изменятся ли DTO/Resources в `app/Http/Resources/`?
    
    **Next.js → Laravel запросы:**
    - Какие Axios интерсепторы нужно обновить?
    - Изменения в заголовках аутентификации (Sanctum tokens)?
    - Обработка ошибок и ретраи?
    
    ## 💰 5. БИЗНЕС-ЛОГИКА И ФИНАНСЫ
    **Влияние на заказы:**
    - Как изменения отразятся на расчете стоимости?
    - Влияние на конвертацию валют (CNY→USD→UZS)?
    - Изменения в логике доставки и комиссий?
    
    **Пользовательский опыт:**
    - Изменения в flow оформления заказа
    - Влияние на корзину (`/api/user-basket`)
    - Уведомления пользователей (email/SMS)
    
    ## 🧪 6. ПЛАН ТЕСТИРОВАНИЯ
    **Модульные тесты:**
    - Обновить/добавить тесты в `tests/` (Laravel)
    - Тесты для сервисов работы с API маркетплейсов
    - Тесты для нормализации данных из разных источников
    
    Интеграционные тесты:
    - Тесты полного цикла: поиск → корзина → заказ
    - Тесты с моками китайских API (чтобы не тратить лимиты)
    - Тесты на разных языках (UZ/RU/EN)
    
    **Сценарии для проверки:**
    1. [ ] Поиск товара через TMAPI → отображение на фронте
    2. [ ] Добавление в корзину → создание заказа
    3. [ ] Смена языка интерфейса
    4. [ ] Админка: управление заказами через Filament
    
    ## 📋 7. ПОШАГОВЫЙ ПЛАН ИЗМЕНЕНИЙ
    **Порядок внесения изменений:**
    1. **Сначала Backend:**
       - Обновить модели и миграции
       - Обновить сервисы бизнес-логики
       - Обновить API контроллеры
       - Обновить API документацию (Swagger)
    
    2. **Затем Frontend:**
       - Обновить TypeScript интерфейсы
       - Обновить API сервисы
       - Обновить UI компоненты
       - Обновить переводы
    
    3. **Наконец интеграции:**
       - Обновить конфигурацию API маркетплейсов
       - Протестировать через proxy
       - Обновить кэширование
    
    ## 🚨 8. ЧЕК-ЛИСТ БЕЗОПАСНОСТИ
    - [ ] Проверены все миграции БД (не сломают production данные)
    - [ ] Обновлены все языковые файлы (UZ/RU/EN)
    - [ ] Протестированы все API endpoints через Postman/Insomnia
    - [ ] Проверена работа через `china-proxy.optomall.uz`
    - [ ] Обновлена документация в Swagger
    - [ ] Проверена совместимость с мобильными устройствами
    - [ ] Проверена производительность (нет ли новых N+1 queries)
    - [ ] Обновлены environment переменные если нужно
    
    ## 🔧 9. УТИЛИТЫ ДЛЯ ПРОВЕРКИ
    Создай временные скрипты для проверки:
    ```bash
    # 1. Проверка всех API endpoints
    php artisan route:list --path=api
    
    # 2. Проверка миграций
    php artisan migrate:status
    
    # 3. Проверка переводов
    php artisan lang:sync
    
    # 4. Проверка кэша
    php artisan cache:clear
    redis-cli keys "*" | grep -i "product"
    ```
    
    ## 📝 10. ШАБЛОН ДЛЯ КОНКРЕТНОЙ ЗАДАЧИ
    
    **Конкретно для моего изменения:** [Опиши что именно планируешь изменить]
    
    ### 📁 Список файлов для изменения:
    
    **Backend (Laravel):**
    ```
    taobao-back/
    ├── app/
    │   ├── Models/
    │   │   └── [ModelName].php
    │   ├── Http/
    │   │   ├── Controllers/
    │   │   │   └── [ControllerName].php
    │   │   └── Resources/
    │   │       └── [ResourceName].php
    │   └── Services/
    │       └── [ServiceName].php
    ├── database/
    │   └── migrations/
    │       └── [timestamp]_[migration_name].php
    └── routes/
        └── api.php
    ```
    
    **Frontend (Next.js):**
    ```
    taobao-front/
    ├── src/
    │   ├── components/
    │   │   └── [ComponentName]/
    │   │       ├── index.tsx
    │   │       └── [ComponentName].module.scss
    │   ├── services/
    │   │   └── [serviceName].ts
    │   ├── interfaces/
    │   │   └── index.ts
    │   └── translate/
    │       ├── uz.json
    │       ├── ru.json
    │       └── en.json
    ```
    
    ### 🎯 Конкретные методы/функции для изменения:
    
    **Backend:**
    - `[ControllerName]::[methodName]()` - основная бизнес-логика
    - `[ModelName]::[methodName]()` - работа с данными
    - `[ServiceName]::[methodName]()` - сервисные методы
    - `[ResourceName]::toArray()` - преобразование данных для API
    
    **Frontend:**
    - `[ComponentName]` - React компонент
    - `[serviceName].[methodName]()` - API вызовы
    - Переводы в `translate/[lang].json`
    
    ### 📋 Пошаговый план действий:
    
    1. **Подготовка** (время: 30 мин)
       - [ ] Создать feature branch: `git checkout -b feature/[название-фичи]`
       - [ ] Проверить текущее состояние: `git status`
    
    2. **Изменения Backend** (время: 2-3 часа)
       - [ ] Создать/обновить миграции БД
       - [ ] Обновить модели (Eloquent)
       - [ ] Обновить сервисы бизнес-логики
       - [ ] Обновить контроллеры API
       - [ ] Обновить API ресурсы
       - [ ] Добавить Swagger аннотации
       - [ ] Обновить комментарии в коде
    
    3. **Изменения Frontend** (время: 2-3 часа)
       - [ ] Обновить TypeScript интерфейсы
       - [ ] Обновить API сервисы
       - [ ] Обновить React компоненты
       - [ ] Добавить/обновить переводы
       - [ ] Обновить комментарии в коде
    
    4. **Тестирование** (время: 1-2 часа)
       - [ ] Модульные тесты backend
       - [ ] Тесты API endpoints
       - [ ] Тесты frontend компонентов
       - [ ] Интеграционное тестирование
    
    5. **Финальная проверка** (время: 30 мин)
       - [ ] Проверка на staging среде
       - [ ] Обновление README если нужно
       - [ ] Code review
       - [ ] Мерж в develop/main
    
    ### ⚙️ Команды для проверки каждого шага:
    
    **После изменений backend:**
    ```bash
    # Проверка миграций
    php artisan migrate:fresh --seed
    php artisan migrate:status
    
    # Проверка API документации
    php artisan l5-swagger:generate
    
    # Запуск тестов
    php artisan test --filter=[TestClassName]
    
    # Проверка кода
    ./vendor/bin/phpstan analyse
    ./vendor/bin/phpcs --standard=PSR12 app/
    ```
    
    **После изменений frontend:**
    ```bash
    # Проверка типов
    npm run type-check
    
    # Линтинг
    npm run lint
    
    # Сборка для production
    npm run build
    
    # Запуск dev сервера
    npm run dev
    ```
    
    **Общие проверки:**
    ```bash
    # Проверка всех endpoints
    php artisan route:list --path=api
    
    # Проверка кэша
    php artisan cache:clear
    php artisan config:clear
    
    # Проверка переводов
    php artisan lang:sync
    
    # Проверка базы данных
    mysql -u[user] -p[password] [database] -e "SELECT COUNT(*) FROM [table_name];"
    ```
    
    ---
    
    *Последнее обновление: 19 января 2026 г.*
    *Версия: 1.0*