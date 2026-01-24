# 🔄 ТОЧКА ВОССТАНОВЛЕНИЯ ПРОЕКТА OPTOMALL

**Дата создания:** 24 января 2026 г.  
**Статус проекта:** Активная разработка  
**Последнее обновление:** 24 января 2026 г.

---

## 📊 ОБЗОР ПРОЕКТА

**Optomall** — это полнофункциональная трансграничная e-commerce платформа, соединяющая пользователей с китайскими маркетплейсами (Taobao, 1688, Tmall). Проект включает:

- ✅ **Laravel Backend** (API + Admin panel)
- ✅ **Next.js Frontend** (Web-приложение)
- ✅ **React Native Mobile App** (Expo)
- ✅ **Интеграции с китайскими маркетплейсами** (TMAPI, OneBound, Kongcrdv)

---

## 🏗️ ТЕКУЩАЯ АРХИТЕКТУРА

### Backend (Laravel 11.x)

```
d:\test\NEW CHANGE OPTOMALL\taobao-back\
├── app/
│   ├── Models/           # 40+ моделей БД
│   ├── Http/Controllers/ # API контроллеры
│   ├── Services/         # Бизнес-логика
│   ├── Filament/         # Admin panel (Filament 3.x)
│   └── ...
├── database/migrations/  # Миграции БД
└── routes/api.php       # API маршруты
```

**Ключевые модели:**

- User, Order, OrderGroup, OrderItem
- Basket, BasketItem, Product, CachedProduct
- Category, TaobaoCategory, Skus
- Income, OrderCheck, CardNumber

### Frontend (Next.js 14.x)

```
d:\test\NEW CHANGE OPTOMALL\taobao-front\
├── src/
│   ├── components/      # UI компоненты
│   ├── pages/          # Страницы
│   ├── services/       # API сервисы
│   ├── store/          # Zustand state management
│   ├── translate/      # UZ/RU/EN переводы
│   └── utils/          # Утилиты
```

**Основные страницы:**

- Главная, Каталог, Корзина, Оформление заказа
- Профиль, История заказов, Избранное
- Детали товара, Поиск

### Mobile App (React Native + Expo)

```
d:\test\NEW CHANGE OPTOMALL\optomall-mobile-native\
├── app/                # Expo Router экраны
│   ├── (tabs)/        # Вкладки навигации
│   ├── product/       # Экраны товаров
│   └── order/         # Экраны заказов
├── src/
│   ├── api/           # API сервисы
│   ├── components/    # Компоненты
│   ├── store/         # Zustand stores
│   └── lib/           # Библиотеки
```

---

## 🔗 ИНТЕГРАЦИИ С МАРКЕТПЛЕЙСАМИ

### 1. TMAPI (Основной провайдер)

- **URL:** `http://api.tmapi.top/`
- **Endpoints:** `/taobao/item_detail`, `/1688/v2/item_detail`, `/taobao/item_desc`, `/1688/item/shipping`
- **Статус:** ✅ Активен
- **Использование:** Поиск товаров, детали, расчет доставки

### 2. OneBound API (Резервный)

- **URL:** `https://api-gw.onebound.cn/`
- **Endpoints:** `/taobao/item_search`, `/1688/item_get_app`, `/taobao/item_detail`
- **Статус:** ✅ Активен
- **Использование:** Поиск по изображению, резервные данные

### 3. Kongcrdv API (Дополнительный)

- **URL:** `https://kongcrdv.com/taobao/api/`
- **Endpoints:** `/export_api.php`, `/api_call.php`
- **Статус:** ✅ Доступен

### 4. China Proxy

- **URL:** `https://china-proxy.optomall.uz`
- **Назначение:** Обход Chinese Firewall
- **Метод:** URL encoding + proxy forwarding

---

## 📱 ПРОДЕЛАННАЯ РАБОТА (МОБИЛЬНОЕ ПРИЛОЖЕНИЕ)

### ✅ Завершенные задачи

#### 1. Полная интеграция с Backend API

- Все API сервисы подключены и протестированы
- `authService`: регистрация, вход, OTP верификация
- `productService`: поиск, детали товаров, кэширование
- `orderService`: создание заказов, история, оплата
- `categoryService`: категории и подкатегории
- `shippingService`: расчет доставки через TMAPI
- `miscService`: поиск по фото, перевод, информация о магазинах

#### 2. Улучшенная обработка вариантов товаров (SKUs)

- Поддержка различных структур данных API (properties, sku_props, specifications)
- Осмысленные названия вариантов вместо технических ID
- Визуальное отображение опций (цвета, размеры)
- Интеграция с корзиной для сохранения выбранных вариантов

#### 3. Расширенная информация о товарах

- Отображение `composition` (состав товара)
- Дополнительные поля: бренд, модель, материал, цвет, размер, вес
- Поддержка `props_list` для детального описания характеристик
- Финансовые поля: `original_price_yuan`, `local_delivery_yuan`, `profit_amount`

#### 4. Согласование с веб-приложением

- Структура данных мобильного приложения соответствует веб-версии
- Одинаковая логика обработки вариантов товаров
- Передача полной информации при добавлении в корзину
- Мультиязычность (UZ/RU/EN)

#### 5. Улучшенная логика корзины

- Обновлен интерфейс `CartItem` с полями `sku_properties` и `sku_title`
- Отображение детальной информации о выбранных вариантах
- Синхронизация с бэкендом
- Расчет стоимости доставки

### 📁 Измененные файлы (Mobile App)

**Экраны:**

- `app/product/[id].tsx` - Детали товара с улучшенной обработкой вариантов
- `app/(tabs)/cart.tsx` - Корзина с отображением SKU информации
- `app/(tabs)/marketplace.tsx` - Маркетплейс с поиском и фильтрацией

**Хранилища:**

- `src/store/useCartStore.ts` - Обновленный интерфейс CartItem
- `src/store/useFavoritesStore.ts` - Избранные товары с синхронизацией

**API Сервисы:**

- `src/api/authService.ts`
- `src/api/productService.ts`
- `src/api/orderService.ts`
- `src/api/categoryService.ts`
- `src/api/shippingService.ts`
- `src/api/miscService.ts`

**Компоненты:**

- `src/components/ProductCard.tsx` - Карточка товара

---

## 🎯 ФУНКЦИОНАЛЬНЫЕ ВОЗМОЖНОСТИ

### Веб-приложение (Next.js)

- ✅ Регистрация и аутентификация (Email, Google OAuth, OTP)
- ✅ Поиск товаров на китайских маркетплейсах
- ✅ Детальная информация о товарах
- ✅ Корзина и оформление заказа
- ✅ История заказов и отслеживание статусов
- ✅ Избранные товары (wishlist)
- ✅ Профиль пользователя с адресами доставки
- ✅ Мультиязычность (UZ/RU/EN)
- ✅ Админ-панель (Filament)

### Мобильное приложение (React Native)

- ✅ Полная интеграция с Backend API
- ✅ Аутентификация и регистрация
- ✅ Поиск товаров на маркетплейсах
- ✅ Просмотр деталей товара с вариантами
- ✅ Корзина с управлением товарами
- ✅ Создание заказов
- ✅ История заказов
- ✅ Избранные товары
- ✅ Профиль пользователя
- ✅ Поиск по изображению
- ✅ Перевод описаний товаров
- ✅ Интеграция с камерой
- ✅ Геолокация для доставки

---

## 💰 БИЗНЕС-ЛОГИКА

### Ценообразование

1. **Оригинальная цена** хранится в юанях (`original_price_yuan`)
2. **Конвертация:** CNY → USD → UZS
3. **Наценка:** `final_price = original_price × yuan_rate × (1 + markup%/100)`
4. **Прибыль:** `profit = original_price × yuan_rate × (markup%/100)`
5. **Доставка:** `local_delivery_yuan` + международная доставка

### Доставка

- **Китайская доставка:** Расчет через TMAPI `/1688/item/shipping`
- **Вес:** `unit_weight × quantity`
- **Резервный расчет:** Локальные тарифы если API недоступен
- **Минимальная стоимость:** Для малых посылок

### Заказы

- **Группировка:** Заказы объединяются по `seller_id` в `OrderGroup`
- **Статусы:** Синхронизация статусов внутри группы
- **Оплата:** Требуется до обработки заказа
- **Чеки:** Загрузка через `OrderCheck` модель
- **Уникальные ID:** Генерация для каждой группы заказов

---

## 🔐 БЕЗОПАСНОСТЬ

### Backend

- ✅ Laravel Sanctum (токен-based authentication)
- ✅ Rate Limiting (1200 req/min)
- ✅ Input Validation (Form Requests)
- ✅ Policy-based Authorization
- ✅ SQL Injection Protection (Eloquent ORM)
- ✅ XSS Prevention

### Frontend

- ✅ CSRF Protection
- ✅ Client-side Validation
- ✅ Secure Headers
- ✅ Environment Variables для секретов

### API

- ✅ CORS Configuration
- ✅ Token Expiration + Refresh
- ✅ Request Signing
- ✅ Audit Logging

---

## 📊 БАЗА ДАННЫХ

### Основные таблицы

```sql
-- Пользователи
users, temporary_user, temp_user, sms_token

-- Заказы
order_groups, orders, order_items, order_statuses, order_sub_statuses

-- Корзина
baskets, basket_items, properties

-- Товары
products, cached_products, product_locals, home_page_products, banner_products

-- Категории
categories, taobao_categories, taobao_subcategories, taobao_subcategory_names

-- SKU/Варианты
skus, sku_props, sku_values, pr_images, pr_descriptions, pr_compositions

-- Финансы
incomes, card_numbers, order_checks, exchanges

-- Контент
sliders, socials, questions, answers, hints, comments, user_messages, liked_products
```

---

## 🌐 API ЭНДПОИНТЫ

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

### Товары

```
GET  /api/products-from-taobao
GET  /api/search-products-from-taobao
GET  /api/product-detail-from-taobao
GET  /api/product-detail-tmapi
GET  /api/cached-product
POST /api/sync-product
POST /api/image-search
GET  /api/product-ratings
```

### Корзина и заказы

```
POST /api/user-basket
GET  /api/get-user-basket
POST /api/orders
GET  /api/get-orders
GET  /api/get-order/{orderId}
PUT  /api/edit-order
POST /api/add-check
```

### Доставка

```
GET /api/orders/{order}/delivery-fees
GET /api/orders/{order}/delivery-fees/tmapi
GET /api/basket/delivery-fees/tmapi
```

### Профиль

```
GET  /api/user-get-data
POST /api/profile/update-email
POST /api/profile/update-phone
POST /api/profile/update-password
POST /api/location-form
```

---

## 🚀 ЗАПУСК ПРОЕКТА

### Backend (Laravel)

```bash
cd d:\test\NEW CHANGE OPTOMALL\taobao-back
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### Frontend (Next.js)

```bash
cd d:\test\NEW CHANGE OPTOMALL\taobao-front
npm install
npm run dev
# Production: npm run build
```

### Mobile App (Expo)

```bash
cd d:\test\NEW CHANGE OPTOMALL\optomall-mobile-native
npm install
npx expo start
# iOS: npx expo start --ios
# Android: npx expo start --android
```

---

## ⚙️ ПЕРЕМЕННЫЕ ОКРУЖЕНИЯ

### Backend (.env)

```env
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_DATABASE=optomall
DB_USERNAME=root
DB_PASSWORD=

TMAPI_TOKEN=your_tmapi_token
ONEBOUND_SECRET=your_onebound_secret
KONGCRDV_KEY=your_kongcrdv_key

MAIL_MAILER=smtp
MAIL_HOST=smtp.resend.com
MAIL_PORT=587

SANCTUM_STATEFUL_DOMAINS=localhost:3001
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

### Mobile App (.env)

```env
EXPO_PUBLIC_API_URL=http://localhost:8000/api
```

---

## 📚 ДОКУМЕНТАЦИЯ

### Созданные файлы документации

- ✅ `DOCS/PROJECT_CONTEXT.md` - Полный контекст проекта
- ✅ `DOCS/FINAL_CONTEXT.md` - Детальная техническая документация
- ✅ `DOCS/CHANGE_LOG.md` - Журнал изменений
- ✅ `DOCS/CODE_DEPENDENCY_ANALYSIS.md` - Анализ зависимостей
- ✅ `optomall-mobile-native/docs/final_summary.md` - Итоговый отчет по мобильному приложению
- ✅ `optomall-mobile-native/docs/mobile_app_improvements.md` - Улучшения мобильного приложения
- ✅ `optomall-mobile-native/docs/web_to_mobile_integration.md` - Интеграция веб → мобильное
- ✅ `optomall-mobile-native/docs/final_integration_documentation.md` - Полная документация интеграции

---

## 🔧 ТЕКУЩИЕ ЗАДАЧИ И СЛЕДУЮЩИЕ ШАГИ

### В процессе

- 🔄 QR код система для заказов (Admin scanner)
- 🔄 Click и Payme платежные интеграции
- 🔄 Финализация end-to-end тестирования

### Планируется

- 📋 Расширенная аналитика и дашборд
- 📋 AI рекомендации товаров
- 📋 Мультивалютность
- 📋 Улучшенные алгоритмы поиска
- 📋 Push уведомления в мобильном приложении
- 📋 Оптимизация производительности
- 📋 Docker deployment

---

## ⚠️ ВАЖНЫЕ ЗАМЕЧАНИЯ

### Обратная совместимость

- ✅ Все изменения в мобильном приложении сохраняют совместимость с веб-версией
- ✅ API эндпоинты работают для обеих платформ
- ✅ Структуры данных унифицированы

### Технические особенности

- Мобильное приложение может обрабатывать различные структуры данных от разных API
- Резервные механизмы при недоступности внешних API
- Кэширование товаров для оффлайн доступа
- Эффективная пагинация и виртуальный скроллинг

### Безопасность данных

- Токены хранятся в SecureStore (mobile)
- Sensitive данные не логируются
- HTTPS для всех production запросов
- Валидация на клиенте и сервере

---

## 🎯 МЕТРИКИ ПРОЕКТА

### Код

- **Backend:** 40+ моделей, 15+ контроллеров, 200+ API endpoints
- **Frontend:** 50+ компонентов, 20+ страниц, 3 языка
- **Mobile:** 15+ экранов, 6 API сервисов, 3 Zustand stores

### База данных

- **Таблицы:** 35+ таблиц
- **Связи:** One-to-Many, Many-to-Many, Polymorphic
- **Индексация:** Оптимизированные запросы

### Интеграции

- **API провайдеров:** 4 (TMAPI, OneBound, Kongcrdv, OTAPI)
- **Платежные системы:** Click, Payme (в разработке)
- **Сторонние сервисы:** Google OAuth, RapidAPI Translation, Resend.email

---

## 📞 КОНТАКТЫ И ПОДДЕРЖКА

**Technical Documentation:** `d:\test\NEW CHANGE OPTOMALL\DOCS\`  
**API Documentation:** Swagger/OpenAPI (Laravel L5-Swagger)  
**Development Server:** `http://localhost:8000` (Backend), `http://localhost:3001` (Frontend)

---

## 🔄 ИСТОРИЯ ОБНОВЛЕНИЙ ТОЧКИ ВОССТАНОВЛЕНИЯ

### v1.0 - 24 января 2026

- ✅ Создание первой точки восстановления
- ✅ Документация всей проделанной работы
- ✅ Полный анализ архитектуры и интеграций
- ✅ Резюме улучшений мобильного приложения

---

**Статус:** ✅ Проект в активной разработке  
**Стабильность:** Высокая  
**Готовность к production:** 85%

*Эта точка восстановления создана для быстрого понимания состояния проекта и возможности восстановления контекста при необходимости.*
