# 📊 АНАЛИЗ ЗАВИСИМОСТЕЙ КОДА OPTOMALL

## 🔍 Результаты критического анализа кода

Основано на комплексном анализе структуры проекта Optomall и бизнес-логики.

---

## 1. [Топ-5 файлов, которые нельзя менять без тестов]

### 1. **`taobao-back/app/Http/Controllers/Api/Products/OrderController.php`**
- **Уровень риска**: 🔴 КРИТИЧЕСКИЙ
- **Причина**: Содержит сложную финансовую логику расчета для обработки заказов, стоимости доставки и ценообразования
- **Ключевые методы**: 
  - `create()` - Создание заказа с обработкой транзакций
  - `deliveryFees()` - Расчет стоимости доставки из Китая
  - `deliveryFeesForBasketItems()` - Расчет доставки для элементов корзины
- **Зависимости**: Интеграция TMAPI, конвертация валют, расчеты на основе веса

### 2. **`taobao-back/app/Models/OrderGroup.php`**
- **Уровень риска**: 🔴 КРИТИЧЕСКИЙ
- **Причина**: Центральная модель для группировки заказов с автоматической синхронизацией доходов
- **Ключевые методы**:
  - `syncIncome()` - Синхронизация финансовой отчетности
  - `recalculateTotals()` - Пересчет итоговых сумм группы заказов
  - События модели (boot, updated, updating)
- **Зависимости**: Модели Order, Income, User

### 3. **`taobao-back/app/Models/BasketItem.php`**
- **Уровень риска**: 🟡 ВЫСОКИЙ
- **Причина**: Содержит критические финансовые поля и логику корзины
- **Ключевые поля**: `original_price_yuan`, `local_delivery_yuan`, `profit_amount`
- **Зависимости**: Модели User, Basket, Properties
- **Типы приведения**: Десятичное приведение для финансовой точности

### 4. **`taobao-front/src/features/Cart/components/CartSummary/index.tsx`**
- **Уровень риска**: 🟡 ВЫСОКИЙ
- **Причина**: Фронтенд компонент, напрямую взаимодействующий с критическими API расчета доставки
- **Ключевые функции**: 
  - `handleOrder()` - Логика отправки заказа
  - Вызовы API стоимости доставки
  - Отображение и валидация цен
- **Зависимости**: API сервисы, интернационализация, управление состоянием

### 5. **Database Migrations (Financial Tables)**
- **Уровень риска**: 🔴 КРИТИЧЕСКИЙ
- **Затронутые файлы**: 
  - `database/migrations/*_create_orders_table.php`
  - `database/migrations/*_create_order_groups_table.php`
  - `database/migrations/*_create_income_table.php`
  - `database/migrations/*_create_basket_items_table.php`
- **Причина**: Структурные изменения влияют на все финансовые расчеты и целостность данных

---

## 2. [Топ-3 места, где сломается всё, если изменить]

### 1. **China Delivery Cost Calculation System**
**Location**: `OrderController.php` → `deliveryFees()` and `deliveryFeesForBasketItems()` methods

**Критическая логика**:
```php
// Многоуровневая система резервирования:
// 1. Расчет через API TMAPI
// 2. Локальный резервный расчет  
// 3. Конвертация валют (CNY → USD → UZS)
// 4. Ценообразование на основе веса
```

**Последствия при поломке**: 
- ❌ Неправильные стоимости доставки, показанные пользователям
- ❌ Финансовые потери из-за неверных расчетов
- ❌ Сбои в обработке заказов
- ❌ Проблемы с доверием клиентов

### 2. **Income Synchronization Mechanism**
**Location**: `OrderGroup.php` → `syncIncome()` method

**Критическая логика**:
```php
// Автоматический расчет доходов при:
// - Изменении статуса оплаты группы заказов
// - Обновлении итоговых цен
// - Отмене/восстановлении заказов
```

**Последствия при поломке**:
- ❌ Финансовая отчетность становится неточной
- ❌ Сбои в отслеживании доходов
- ❌ Расхождения в бухгалтерском учете
- ❌ Повреждение данных бизнес-аналитики

### 3. **Order Group Total Recalculation**
**Location**: `OrderGroup.php` → `recalculateTotals()` method

**Критическая логика**:
```php
// Расчет итогов в реальном времени для:
// - Только активных (неотмененных) заказов
// - Автоматической синхронизации статусов
// - Каскадных обновлений связанных сущностей
```

**Последствия при поломке**:
- ❌ Отображение неправильных итогов заказов
- ❌ Сбои в обработке платежей
- ❌ Ошибки выставления счетов клиентам
- ❌ Админ-панель показывает неверные данные

---

## 3. [Главные зависимости между модулями]

### Критические цепочки зависимостей:

#### 💰 **Финансовая цепочка зависимостей**:
```
BasketItem ─original_price_yuan─→ OrderItem ─price─→ Order ─total_price─→ OrderGroup ─amount─→ Income
     ↓                              ↓           ↓           ↓                ↓               ↓
financial fields              pricing logic   totals    group totals   income reporting  business metrics
```

#### 🛒 **Цепочка обработки заказов**:
```
User ─creates─→ Basket ─contains─→ BasketItem ─converts to─→ Order ─groups in─→ OrderGroup ─tracks─→ Status updates
```

#### 🌍 **Цепочка интеграции**:
```
Chinese API (TMAPI/OneBound) ─provides─→ Product data ─caches in─→ CachedProduct ─displays to─→ Frontend ─adds to─→ Basket
```

#### 🏗️ **Связи моделей**:
- **OrderGroup** `hasMany` Order (cascading deletes)
- **Order** `belongsTo` OrderStatus, OrderSubStatus
- **Order** `hasMany` OrderItem (pricing details)
- **BasketItem** `hasMany` Properties (product variants)
- **ProductLocal** `hasMany` Skus, Images, Descriptions

### Сложные зависимости бизнес-логики:

#### 1. **Логика расчета прибыли**:
```
Original Price (CNY) → Yuan Rate → Markup Percentage → Final Price (UZS)
         ↓                ↓              ↓                    ↓
   stored in DB      from settings    configurable        displayed to user
```

#### 2. **Логика стоимости доставки**:
```
Product Weight → China Shipping API → Local Fallback → Currency Conversion → Final Cost
      ↓               ↓                    ↓                  ↓                  ↓
   from product    external call      internal calc      rate conversion    user payment
```

#### 3. **Логика группировки заказов**:
```
Multiple Orders → Same Seller → Automatic Grouping → Shared Status → Collective Processing
       ↓              ↓                ↓                  ↓                  ↓
   user baskets    seller ID       OrderGroup        synchronized      batch operations
```

---

## ⚠️ Матрица оценки рисков

| Компонент | Риск изменений | Бизнес-влияние | Необходимое тестирование |
|-----------|-------------|-----------------|------------------|
| OrderController | ВЫСОКИЙ | ФИНАНСОВЫЙ | Расширенные модульные + интеграционные |
| Модель OrderGroup | ВЫСОКИЙ | ФИНАНСОВЫЙ | Полное регрессионное тестирование |
| Модель BasketItem | СРЕДНИЙ | ПОЛЬЗОВАТЕЛЬСКИЙ ОПЫТ | Функциональное тестирование |
| Компонент CartSummary | СРЕДНИЙ | ПОТОК ПОЛЬЗОВАТЕЛЯ | UI + API тестирование |
| Миграции БД | КРИТИЧЕСКИЙ | ЦЕЛОСТНОСТЬ ДАННЫХ | Полный цикл QA |

---

## 🛡️ Стратегии снижения рисков

### Для изменений с высоким риском:
1. **Всегда создавайте резервную ветку**
2. **Реализуйте комплексные модульные тесты**
3. **Используйте staging-среду для валидации**
4. **Мониторьте финансовые метрики после деплоя**
5. **Подготовьте процедуры отката**

### Чек-лист тестирования:
- [ ] Точность финансовых расчетов
- [ ] Точность конвертации валют  
- [ ] Стабильность интеграции API
- [ ] Валидация ограничений базы данных
- [ ] Целостность пользовательского потока
- [ ] Сценарии обработки ошибок
- [ ] Оценка влияния на производительность

---

*Дата анализа: 19 января 2026 г.*  
*Версия: 1.0*  
*Автор: Система анализа зависимостей кода*