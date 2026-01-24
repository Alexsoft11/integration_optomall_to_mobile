# 📊 OPTOMALL FINAL CONTEXT

<!-- Этот файл содержит полную техническую документацию проекта Optomall -->
<!-- Используется для: анализа архитектуры, планирования изменений, онбординга разработчиков -->

## 1. DATABASE MODELS AND FIELDS

<!-- Модели базы данных и их поля. Используются для хранения всей бизнес-информации -->

### User Model
<!-- Хранит информацию о пользователях: регистрационные данные, профиль, аутентификация -->
- id, name, email, email_verified_at, password, phone, avatar, is_verified, provider, provider_id, remember_token, created_at, updated_at

### OrderGroup Model
<!-- Группирует связанные заказы одного пользователя, управляет общей стоимостью и статусом -->
- id, status, status_color, total_price, user_id, is_paid, unique_id, delivery_china, created_at, updated_at

### Order Model
<!-- Основная модель заказа: детали доставки, статус, связь с группой заказов -->
- id, user_id, delivery_time, total_price, status, substatus, status_color, user_name, user_phone, location_url, location_name, region, district, street, house, post_index, country, substatus_uz, substatus_ru, substatus_en, substatus_color, substatus_slug, kg, unique_id, seller_id, provider, order_group_id, is_paid, delivery_china, delivery_type, created_at, updated_at

### OrderItem Model
<!-- Элементы заказа: конкретные товары, их количество, цена, финансовые данные -->
- id, order_id, product_url, product_id, title, image_url, quantity, price, skuId, provider, delivery_price, product_info, delivery_type, original_price_yuan, local_delivery_yuan, profit_amount, created_at, updated_at

### Basket Model
<!-- Корзина пользователя: временно хранит выбранные товары до оформления заказа -->
- id, user_id, created_at, updated_at

### BasketItem Model
<!-- Товары в корзине: цена, количество, варианты, финансовые поля для расчетов -->
- id, title, price, quantity, max_quantity, image_url, product_id, seller_id, provider, product_url, skuId, basket_id, user_id, product_info, quantity_ranges, original_price_yuan, local_delivery_yuan, profit_amount, created_at, updated_at

### Product Model
<!-- Товары из китайских маркетплейсов: основная информация, рейтинги, продажи -->
- id, product_id, title, price, image_url, description, category_id, rating, sales, location, product_url, videos, created_at, updated_at

### ProductLocal Model
<!-- Локальные товары: управление собственным каталогом, SKU, вариантами -->
- id, title, description, price, status, category_id, brand, quantity, sale_count, created_at, updated_at

### Category Model
<!-- Категории товаров: иерархическая структура, мультиязычные названия -->
- id, name_uz, name_ru, name_en, slug, is_active, parent_id, image, sort_order, created_at, updated_at

### CachedProduct Model
<!-- Кэшированные товары: локальное хранение данных для быстрого доступа -->
- id, product_id, title, price, image_url, description, category_id, rating, sales, location, product_url, videos, cached_at, created_at, updated_at

### Comment Model
<!-- Отзывы пользователей: рейтинги, комментарии, изображения -->
- id, name, user_id, product_id, rating, images, created_at, updated_at

### Properties Model
<!-- Свойства товаров: цвета, размеры, характеристики для вариантов -->
- id, property_id, name, value, originalName, originalValue, order_item_id, basket_item_id, created_at, updated_at

### Income Model
<!-- Финансовая отчетность: расчет доходов, связь с группами заказов -->
- id, user_id, amount, type, order_group_id, original_price_yuan, local_delivery_yuan, profit_amount, created_at, updated_at

### OrderStatus Model
<!-- Статусы заказов: жизненный цикл заказа, цветовая кодировка -->
- id, name, color, is_cancel, for_first, sort_order, created_at, updated_at

### OrderSubStatus Model
<!-- Подстатусы заказов: детализация основных статусов, мультиязычность -->
- id, name_uz, name_ru, name_en, color, order_status_id, slug, created_at, updated_at

### CardNumber Model
<!-- Банковские карты: реквизиты для приема платежей, активные счета -->
- id, card_number, name, money, type, is_active, created_at, updated_at

### OrderCheck Model
<!-- Чеки оплаты: подтверждение платежей, связь с группами заказов -->
- id, order_group_id, card_number_id, image, type, created_at, updated_at

### TaobaoCategory Model
<!-- Категории Taobao: классификация товаров китайских маркетплейсов -->
- id, name_uz, name_ru, name_en, is_active, sort_order, created_at, updated_at

### TaobaoSubcategory Model
<!-- Подкатегории Taobao: детализация категорий, уникальные идентификаторы -->
- id, taobao_category_id, name_uz, name_ru, name_en, unique_id, is_active, sort_order, created_at, updated_at

### TaobaoSubcategoryName Model
<!-- Названия подкатегорий: мультиязычные варианты для пользовательского интерфейса -->
- id, taobao_subcategory_id, name_uz, name_ru, name_en, is_active, sort_order, created_at, updated_at

### Skus Model
<!-- Варианты товаров: размеры, цвета, цены, количество для локальных продуктов -->
- id, sku_id, product_local_id, quantity, price, total_price, properties, properties_name, sale_count, specid, created_at, updated_at

### SkuProp Model
<!-- Свойства вариантов: типы характеристик (цвет, размер) для SKU -->
- pid, prop_name, product_local_id, created_at, updated_at

### SkuValue Model
<!-- Значения свойств: конкретные значения для вариантов товаров -->
- vid, sku_prop_id, name, imageUrl, created_at, updated_at

### PrImage Model
<!-- Изображения товаров: галерея, главные фото для локальных продуктов -->
- id, product_local_id, image_url, is_main, created_at, updated_at

### PrDescription Model
<!-- Описания товаров: детальное описание, технические характеристики -->
- id, product_local_id, image, created_at, updated_at

### PrComposition Model
<!-- Состав товаров: материалы, компоненты, состав продуктов -->
- id, product_local_id, composition, composition_name, created_at, updated_at

### HomePageProduct Model
<!-- Товары на главной:_featured_ товары, порядок отображения -->
- id, product_id, category_id, sort_order, is_active, created_at, updated_at

### BannerProduct Model
<!-- Баннерные товары: рекламные предложения, категории, изображения -->
- id, product_id, category_id, image, title_uz, title_ru, title_en, sort_order, is_active, created_at, updated_at

### Slider Model
<!-- Слайдеры: карусели на главной странице, мультиязычные заголовки -->
- id, image, title_uz, title_ru, title_en, link, sort_order, is_active, created_at, updated_at

### Socials Model
<!-- Социальные сети: ссылки, иконки, порядок отображения в футере -->
- id, name, link, icon, sort_order, is_active, created_at, updated_at

### Question Model
<!-- Вопросы FAQ: часто задаваемые вопросы, мультиязычные ответы -->
- id, question_uz, question_ru, question_en, answer_uz, answer_ru, answer_en, sort_order, is_active, created_at, updated_at

### Answer Model
<!-- Ответы на вопросы: связанные ответы для вопросов FAQ -->
- id, question_id, answer_uz, answer_ru, answer_en, sort_order, is_active, created_at, updated_at

### Hint Model
<!-- Подсказки: помощь пользователям при выборе подкатегорий -->
- id, taobao_subcategory_id, hint_uz, hint_ru, hint_en, sort_order, is_active, created_at, updated_at

### LikedProduct Model
<!-- Избранные товары: список желаемого пользователя -->
- id, user_id, product_id, created_at, updated_at

### Exchanges Model
<!-- Курсы валют: обменные курсы для конвертации цен -->
- id, from_currency, to_currency, rate, created_at, updated_at

### SmsToken Model
<!-- SMS токены: одноразовые коды для верификации по SMS -->
- id, phone, token, expires_at, created_at, updated_at

### TemporaryUser Model
<!-- Временные пользователи: временные данные для регистрации -->
- id, phone, temp_id, expires_at, created_at, updated_at

### TempUser Model
<!-- Временные пользователи (альтернативная модель): резервная система регистрации -->
- id, phone, temp_id, expires_at, created_at, updated_at

### UserMessage Model
<!-- Сообщения пользователям: уведомления, статус прочтения -->
- id, user_id, message_uz, message_ru, message_en, is_read, created_at, updated_at

## 2. CONTROLLERS AND METHODS

<!-- Контроллеры API и их методы. Обрабатывают запросы, реализуют бизнес-логику -->

### AuthController
<!-- Аутентификация: регистрация, вход, верификация, восстановление пароля -->
- register(), verifyEmail(), login(), checkEmail(), verifyOTP(), googleLoginViaAccessToken(), personalData(), sendOTP(), refreshToken()

### ForgotPasswordController
<!-- Восстановление пароля: сброс и установка нового пароля -->
- forgotPassword(), resetPassword()

### ProfileController
<!-- Профиль пользователя: обновление данных, адресов, контактной информации -->
- locationForm(), updateEmail(), updateName(), updatePhone(), sendUpdatePhoneOTP(), verifyUpdatePhoneOTP(), updatePassword()

### UserController
<!-- Управление пользователями: получение данных пользователя -->
- user()

### ListController
<!-- Списки и контент: социальные сети, вопросы, комментарии, сообщения -->
- socials(), questions(), getComments(), postComment(), getUserMessages()

### SliderController
<!-- Слайдеры: управление каруселями на главной странице -->
- index()

### OrderController
<!-- Заказы: создание, управление, расчет стоимости, доставка, оплата -->
- create(), userBasket(), getUserBasket(), getUserOrders(), getOrders(), getOrderItems(), getOrder(), hasItems(), editOrder(), getCargo(), updateBasketItemSizeQuantity(), removeBasketItems(), addCheck(), getSuccessOrders(), getUserProducts(), updateOrder(), deliveryFees(), deliveryFeesTmapi(), deliveryFeesForBasketItems()

### ProductController
<!-- Товары: поиск, детали, интеграции с китайскими маркетплейсами -->
- productsFromTaobao(), categoriesFromTaoBao(), subCategoriesFromTaoBao(), searchProductsFromTaobao(), productDetailFromTaoBao(), productDetail(), productDetailOtapi(), productDetailOnbound(), productDetailDesc(), productDetailTmapi(), searchProductsTmapi(), productRatings(), getShopInformation(), getShopProducts(), extractId(), translate(), imageSearch(), getChinaProductInfo(), getItemFee(), addLikedProduct(), getLikedProducts(), getLikedProductsId(), productDetailFromTaoBaoToken(), additionalProductsToken(), categoriesToken(), productsToken(), productsFromTaobaoToken(), searchProductsFromTaobaoToken(), products(), getPrices(), categories(), getOneCategory(), additionalProducts(), storeSkuProps()

### ProductLocalController
<!-- Локальные товары: CRUD операции для собственного каталога -->
- index(), store(), show(), update(), destroy(), storeSkuProps()

### CachedProductController
<!-- Кэшированные товары: получение, синхронизация, проверка наличия -->
- getCachedProduct(), syncProduct(), checkAvailability()

## 3. FRONTEND COMPONENTS AND PROPS

<!-- React компоненты и их свойства. Строительные блоки пользовательского интерфейса -->

### Auth Components
<!-- Компоненты аутентификации: вход, регистрация, восстановление -->
- LoginPage: onLogin, onRegister, isLoading
- RegisterPage: onSubmit, isLoading
- ForgotPassword: onReset, isLoading
- OTPForm: onVerify, phone, isLoading

### Cart Components
<!-- Компоненты корзины: отображение товаров, оформление заказа -->
- CartSummary: cost, itemCount, createOrderData
- CartItem: item, onUpdateQuantity, onRemove
- OrderBlock: cost, itemValue, orderId, createOrderData, type, editOrderData, setDataFailed, delivery_china, product_cost

### Product Components
<!-- Компоненты товаров: карточки, детали, галерея, варианты -->
- ProductCard: product, onAddToCart, onLike
- ProductDetail: productId, onAddToBasket
- ProductGallery: images, videos
- ProductVariants: skus, onSelectVariant

### Order Components
<!-- Компоненты заказов: отслеживание, история, подтверждение -->
- OrderSummary: order, onConfirm, onCancel
- OrderTracking: orderId, status
- OrderHistory: orders, onLoadMore

### User Components
<!-- Компоненты профиля: данные пользователя, адреса, заказы -->
- UserProfile: user, onUpdate
- UserAddress: addresses, onSelect, onAdd
- UserOrders: orders, onRefresh

### UI Components
<!-- Базовые UI компоненты: кнопки, формы, модальные окна -->
- Button: label, onClick, isLoading, disabled, variant
- Modal: open, onClose, title, children
- Input: value, onChange, placeholder, type, error
- Select: options, value, onChange, placeholder
- LoadingSpinner: size, color
- LanguageSelector: currentLang, onChange

### Layout Components
<!-- Компоненты макета: шапка, футер, боковое меню -->
- Header: user, onLogout, onCartClick
- Footer: links, socials
- Sidebar: menuItems, activeItem
- Breadcrumb: items

### Navigation Components
<!-- Компоненты навигации: пагинация, табы, меню -->
- Pagination: currentPage, totalPages, onPageChange
- Tabs: tabs, activeTab, onChange
- Menu: items, onItemClick

## 4. API ENDPOINTS

<!-- Все API эндпоинты проекта с методами, URL и параметрами -->

### Authentication
<!-- Эндпоинты аутентификации: регистрация, вход, верификация -->
- POST /api/register - email, password, name, phone
- GET /api/verify-email/{token}
- POST /api/login - email, password
- POST /api/check-email - email
- POST /api/verify-otp - phone, otp
- POST /api/google-login - access_token
- POST /api/personal-data - name, phone
- POST /api/send-otp - phone, origin
- POST /api/refresh-token
- POST /api/password/forgot - email
- POST /api/password/reset - token, email, password, password_confirmation

### User Profile
<!-- Эндпоинты профиля: данные пользователя, обновление информации -->
- GET /api/user-get-data
- POST /api/location-form - region, district, street, house, post_index
- POST /api/profile/update-email - email
- POST /api/profile/update-name - name
- POST /api/profile/update-phone - phone
- POST /api/profile/send-update-phone-otp - phone
- POST /api/profile/verify-update-phone-otp - phone, otp
- POST /api/profile/update-password - current_password, password, password_confirmation

### Products
<!-- Эндпоинты товаров: поиск, детали, интеграции с API -->
- GET /api/products-from-taobao - subCategory, page, productsCount, lang
- GET /api/categories-from-taobao
- GET /api/sub-categories-from-taobao - categoryId
- GET /api/search-products-from-taobao - q, page, productsCount, lang, provider
- GET /api/product-detail-from-taobao - productId, provider, lang
- GET /api/product-detail - productId
- GET /api/product-detail-otapi - productId
- GET /api/product-detail-onbound - productId
- GET /api/product-detail-desc - productId
- GET /api/product-detail-tmapi - productId, provider
- GET /api/search-products-from-tmapi - q, page, productsCount, provider
- GET /api/product-ratings - productId
- GET /api/shop-information - shopId
- GET /api/shop-products - shopId, page, pageSize
- GET /api/extract-id - url
- POST /api/translate - text, from, to
- POST /api/image-search - image, provider
- GET /api/get-china-product-info/{productId}
- GET /api/get-item-fee - productId, quantity, location

### Cart/Basket
<!-- Эндпоинты корзины: добавление, удаление, управление товарами -->
- POST /api/user-basket - items[]
- GET /api/get-user-basket
- PUT /api/add - itemId, quantity
- DELETE /api/remove - itemIds[]
- GET /api/has-items

### Orders
<!-- Эндпоинты заказов: создание, управление, статусы -->
- POST /api/orders - items[], total_price, delivery_china
- GET /api/orders
- GET /api/get-orders
- GET /api/get-order-items - orderId
- GET /api/get-order - orderId
- PUT /api/edit-order - orderId, data
- GET /api/get-cargo - orderId
- POST /api/add-check - image, type, order_group_id
- GET /api/success-orders
- GET /api/user-products
- PATCH /api/update-order - orderId, status

### Delivery Fees
<!-- Эндпоинты доставки: расчет стоимости, варианты доставки -->
- GET /api/orders/{order}/delivery-fees - items[]
- GET /api/orders/{order}/delivery-fees/tmapi - items[]
- GET /api/basket/delivery-fees/tmapi - items[]

### Wishlist
<!-- Эндпоинты избранного: добавление, получение любимых товаров -->
- POST /api/liked-product - product_id
- GET /api/liked-products
- GET /api/liked-products-id

### Lists
<!-- Эндпоинты списков: социальные сети, вопросы, комментарии -->
- GET /api/socials
- GET /api/questions
- GET /api/get-comments
- POST /api/post-comment - product_id, rating, comment, images[]
- GET /api/user/messages

### Local Products
<!-- Эндпоинты локальных товаров: CRUD операции -->
- GET /api/local-products
- POST /api/local-products - title, description, price, category_id
- GET /api/local-products/{id}
- PUT /api/local-products/{id}
- DELETE /api/local-products/{id}
- POST /api/local-products/skus - product_id, skus[]

### Cached Products
<!-- Эндпоинты кэшированных товаров: получение, синхронизация -->
- GET /api/cached-product - product_id
- POST /api/sync-product - product_id
- GET /api/check-availability - product_ids[]

### Additional Products
<!-- Дополнительные эндпоинты товаров: категории, цены -->
- GET /api/additional-categories
- GET /api/get-one-additional-category - categoryId
- GET /api/additional-products - categoryId, page
- GET /api/products
- GET /api/get-prices - productIds[]

### Token-based Endpoints
<!-- Эндпоинты с токенами: защищенные API вызовы -->
- GET /api/product-detail-from-taobao-token - productId, provider, lang
- GET /api/additional-products-token - categoryId, page
- GET /api/additional-categories-token
- GET /api/products-token
- GET /api/products-from-taobao-token - subCategory, page
- GET /api/search-products-from-taobao-token - q, page

## 5. FILE DEPENDENCIES GRAPH

<!-- Граф зависимостей между файлами и модулями проекта -->

### Backend Dependencies
<!-- Зависимости бэкенда: модели, контроллеры, сервисы -->
```
Models:
User → Basket, Order, OrderGroup, Income, Comment, LikedProduct, UserMessage
OrderGroup → Order, Income, OrderCheck
Order → OrderItem, OrderStatus, OrderSubStatus
Basket → BasketItem
BasketItem → Properties
Product → Comment, LikedProduct, CachedProduct, HomePageProduct, BannerProduct
ProductLocal → Skus, SkuProp, PrImage, PrDescription, PrComposition
Category → Product, ProductLocal, BannerProduct
TaobaoCategory → TaobaoSubcategory
TaobaoSubcategory → TaobaoSubcategoryName, Hint

Controllers:
AuthController → User, SmsToken
OrderController → Order, OrderGroup, OrderItem, BasketItem, Properties
ProductController → Product, CachedProduct, TaobaoCategory, TaobaoSubcategory
ProductLocalController → ProductLocal, Skus, SkuProp
CachedProductController → CachedProduct

Services:
OrderService → OrderController, OrderGroup, Order
ProductService → ProductController, CachedProduct
AuthService → AuthController, User

Resources:
OrderResource → Order, OrderItem
ProductResource → Product
UserResource → User
```

### Frontend Dependencies
<!-- Зависимости фронтенда: компоненты, сервисы, хранилище -->
```
Pages:
_app.tsx → IntlWrapperProvider, Layout
index.tsx → MainSlider, ProductsSection
cart.tsx → CartSummary, CartItem
product/[id].tsx → ProductDetail, ProductGallery
order/[id].tsx → OrderSummary, OrderTracking
profile.tsx → UserProfile, UserAddress
purchases.tsx → UserOrders, OrderHistory

Components:
CartSummary → useQueryApiClient, Modal
OrderBlock → useQueryApiClient, Upload
ProductDetail → useQueryApiClient, ProductGallery
ProductCard → useQueryApiClient, Button
UserProfile → useQueryApiClient, Form

Services:
apiClient → axios, authInterceptor
useQueryApiClient → apiClient, react-query

Store:
useCartStore → zustand
useUserStore → zustand
useProductStore → zustand

Interfaces:
types.ts → all component interfaces
apiTypes.ts → all API response types
```

## 6. BUSINESS RULES

<!-- Бизнес-правила проекта: логика доставки, ценообразования, заказов -->

### Delivery Rules
<!-- Правила доставки: расчет стоимости, вес, интеграции -->
- China domestic shipping calculated via TMAPI for 1688 products
- Weight-based calculation: unit_weight × quantity
- Fallback to local calculation if API fails
- Currency conversion: CNY → USD → UZS
- Minimum delivery fee applied for small packages
- Free shipping thresholds based on order value

### Pricing Rules
<!-- Правила ценообразования: наценки, конвертация валют, прибыль -->
- Original price stored in Yuan (original_price_yuan)
- Markup percentage applied: final_price = original_price × yuan_rate × (1 + markup_percent/100)
- Profit amount calculated: profit = original_price × yuan_rate × (markup_percent/100)
- Local delivery cost factored into final price
- Price ranges displayed for quantity discounts

### Order Rules
<!-- Правила заказов: группировка, статусы, оплата -->
- Orders grouped by seller_id into OrderGroup
- Automatic status synchronization within groups
- Payment required before order processing
- Cancellation affects group totals and income calculation
- Active orders (non-cancelled) only counted in totals
- Unique ID generation for each order group

### Inventory Rules
<!-- Правила инвентаря: наличие, количества, синхронизация -->
- Real-time stock checking from Chinese platforms
- Max quantity limits based on availability
- Quantity ranges for bulk discounts
- Automatic synchronization with cached products
- Sold count tracking for popularity metrics

### User Rules
<!-- Правила пользователей: верификация, профиль, уведомления -->
- Phone number verification required
- Email/SMS notifications for order status
- Google OAuth integration supported
- Profile completion required for checkout
- Address validation for delivery

### Financial Rules
<!-- Финансовые правила: расчеты, точность, аудит -->
- Income calculation synchronized with payment status
- Automatic deletion of income records for unpaid orders
- Decimal precision for all monetary values
- Transaction isolation for order creation
- Audit logging for financial operations

## 7. INTEGRATIONS

<!-- Внешние интеграции проекта: API, сервисы, провайдеры -->

### TMAPI Integration
<!-- Интеграция с TMAPI: основной провайдер данных Taobao/1688 -->
- Base URL: http://api.tmapi.top/
- Endpoints:
  - /taobao/item_detail - Product details
  - /1688/v2/item_detail - 1688 product details
  - /taobao/item_desc - Product descriptions
  - /1688/item/shipping - Delivery calculations
  - /1688/en/search/items - Product search
  - /1688/shop/items - Shop products
- Authentication: apiToken parameter
- Proxy: china-proxy.optomall.uz

### OneBound Integration
<!-- Интеграция с OneBound: резервный источник данных -->
- Base URL: https://api-gw.onebound.cn/
- Endpoints:
  - /taobao/item_search - Product search
  - /taobao/item_search_img - Image search
  - /1688/item_get_app - Product details
  - /taobao/item_detail - Item details
- Authentication: key parameter + secret
- Providers: taobao, 1688

### Kongcrdv Integration
<!-- Интеграция с Kongcrdv: дополнительный источник данных -->
- Base URL: https://kongcrdv.com/taobao/api/
- Endpoints:
  - /export_api.php - Product export
  - /api_call.php - API calls
- Authentication: key parameter
- Methods: item_search, item_detail

### China Proxy
<!-- Китайский прокси: обход ограничений Великого Китайского Файервола -->
- URL: https://china-proxy.optomall.uz
- Purpose: Bypass Chinese firewall restrictions
- Usage: urlencode(target_api_url)
- Supported APIs: TMAPI, OneBound
- Logging: Request/response tracking

### Translation API
<!-- API перевода: автоматический перевод на китайский язык -->
- Provider: RapidAPI (aibit-translator)
- URL: https://aibit-translator.p.rapidapi.com/api/v1/translator/text
- Headers: x-rapidapi-host, x-rapidapi-key
- Languages: auto detect → zh-CN
- Usage: Product titles and descriptions

### Payment Integrations
<!-- Интеграции оплаты: банковские карты, верификация платежей -->
- Card numbers managed in CardNumber model
- OrderCheck for payment verification
- Multiple payment types supported
- Status tracking for payment confirmation

### Notification Services
<!-- Сервисы уведомлений: email, SMS, Slack, in-app сообщения -->
- Email: Resend.email service
- SMS: Third-party SMS gateway
- Slack: Order status notifications
- In-app: UserMessage model

### Image Services
<!-- Сервисы изображений: CDN, обработка, оптимизация -->
- CDN: Cloud storage integration
- Processing: Sharp library
- Formats: JPEG, PNG, WebP
- Optimization: Automatic compression

*Last Updated: January 19, 2026*
*Version: 1.0*