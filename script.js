/* ==========================================================================
   GOLD ANDIJAN — Premium Jewelry Store Application (Vanilla JS)
   90 Products | 3 Languages (UZ/RU/EN) | Cart & Wishlist (localStorage)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEYS = {
    cart: 'ga_cart_v1',
    wishlist: 'ga_wishlist_v1',
    lang: 'ga_lang_v1',
    theme: 'ga_theme_v1'
  };

  // Luxury SVG Fallback for broken external network images
  const FALLBACK_SVG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 660">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#141414"/>
            <stop offset="100%" stop-color="#262014"/>
          </linearGradient>
        </defs>
        <rect width="600" height="660" fill="url(#g)"/>
        <path d="M230 230h140l60 75-130 145-130-145 60-75z" fill="none" stroke="#D4AF37" stroke-width="5"/>
        <path d="M170 305h260M230 230l70 220 70-220" fill="none" stroke="#D4AF37" stroke-width="3"/>
        <text x="300" y="510" text-anchor="middle" fill="#D4AF37" font-family="Georgia,serif" font-size="26" letter-spacing="6">GOLD ANDIJAN</text>
      </svg>`
    );

  // --------------------------------------------------------------------------
  // 1. Trilingual Dictionary (O'zbek, Русский, English)
  // --------------------------------------------------------------------------
  const I18N = {
    uz: {
      'brand.tagline': 'HAR BIR DETALDA HASHAMAT',
      'announcement.text': 'Bepul sug‘urtalangan yetkazib berish — O‘zbekiston bo‘ylab 24–48 soatda',
      'announcement.cta': 'Limited Edition 2026',
      'nav.home': 'Bosh sahifa',
      'nav.rings': 'Uzuklar',
      'nav.earrings': 'Ziraklar',
      'nav.bracelets': 'Brasletlar',
      'nav.necklaces': 'Bo‘yin taqinchoqlari',
      'nav.limited': 'Limited Collection',
      'nav.about': 'Biz haqimizda',
      'nav.faq': 'FAQ',
      'nav.contact': 'Aloqa',
      'search.placeholder': 'Zargarlik buyumlarini qidiring (uzuk, brilliant, marvarid)...',
      'search.clear': 'Tozalash',
      'hero.subtitle': 'Har bir taqinchoqda o‘ziga xos nafislik',
      'hero.ctaCollection': 'Kolleksiyani ko‘rish',
      'hero.ctaLimited': 'Limited Collection',
      'cat.all': 'Barchasi',
      'cat.rings': 'Uzuklar',
      'cat.ringsSub': '18K Oltin & Brilliant',
      'cat.earrings': 'Ziraklar',
      'cat.earringsSub': 'Halqa, Marvarid & Stud',
      'cat.bracelets': 'Brasletlar',
      'cat.braceletsSub': 'Zanjir & Tennis',
      'cat.necklaces': 'Bo‘yin taqinchoqlari',
      'cat.necklacesSub': 'Kulon & Choker',
      'cat.limited': 'Limited Collection',
      'cat.limitedSub': 'Noyob Eksklyuziv',
      'promo.kicker': 'CURATED CAMPAIGNS',
      'promo.title': 'Eksklyuziv Kolleksiyalar',
      'countdown.badge': 'MAXSUS MAVSUMIY TAKLIF',
      'countdown.title': 'Qishki Oltin Chegirmalar — 25% gacha',
      'countdown.desc': 'Tanlangan brilliant uzuklar, ziraklar va marvarid marjonlar uchun cheklangan vaqtli imkoniyat.',
      'countdown.days': 'Kun',
      'countdown.hours': 'Soat',
      'countdown.mins': 'Daqiqa',
      'countdown.secs': 'Soniya',
      'countdown.cta': 'Chegirmalarni ko‘rish',
      'limited.kicker': 'HIGH JEWELRY ARCHIVE',
      'limited.title': 'Limited Collection — 5 ta Noyob Asar',
      'limited.subtitle': 'Har bir buyum qo‘l mehnati bilan yagona nusxalarda yaratilgan va raqamlangan sertifikat bilan taqdim etiladi.',
      'catalog.kicker': 'SIGNATURE BOUTIQUE',
      'catalog.title': 'Barcha Zargarlik Buyumlari',
      'catalog.subtitle': '90 ta asl dizayndagi uzuklar, ziraklar, brasletlar, bo‘yin taqinchoqlari va cheklangan kolleksiya.',
      'catalog.searchPlaceholder': 'Nomi yoki material bo‘yicha qidirish...',
      'catalog.onlyNew': 'Yangi (NEW)',
      'catalog.onlySale': 'Chegirma (SALE)',
      'catalog.sortLabel': 'Saralash',
      'sort.featured': 'Tavsiya etilgan',
      'sort.priceAsc': 'Arzondan qimmatga',
      'sort.priceDesc': 'Qimmatdan arzonga',
      'sort.newest': 'Eng yangilari',
      'sort.rating': 'Reyting bo‘yicha',
      'sort.sale': 'Chegirmadagilar',
      'catalog.priceLabel': 'Narx:',
      'price.all': 'Barcha narxlar',
      'price.under500': '$500 gacha',
      'price.mid': '$500 – $1,200',
      'price.high': '$1,200 – $3,000',
      'price.luxury': '$3,000+',
      'catalog.reset': 'Filterni tozalash',
      'catalog.showAll': 'Barchasini ko‘rsatish',
      'catalog.showPaged': 'Sahifalab ko‘rsatish',
      'catalog.emptyTitle': 'Hech qanday mahsulot topilmadi',
      'catalog.emptyDesc': 'Qidiruv so‘zini o‘zgartiring yoki barcha filtrlarni tozalang.',
      'about.badgeText': 'Sertifikatlangan 585 / 750 Oltin',
      'about.kicker': 'OUR HERITAGE',
      'about.title': 'GOLD ANDIJAN — Zargarlik San’atining Cho‘qqisi',
      'about.lead': 'Andijonning boy hunarmandchilik an’analari va Yevropaning zamonaviy minimalist hashamati bir nuqtada tutashgan brend.',
      'about.body': 'Har bir uzuk, zirak, braslet va marjon GIA sertifikatiga ega tabiiy olmoslar, sara marvaridlar hamda 18K/24K sof oltindan tajribali zargarlar tomonidan yaratiladi. GOLD ANDIJAN — bu shunchaki bezak emas, avloddan avlodga o‘tadigan merosdir.',
      'service.deliveryTitle': 'Tezkor va Sug‘urtalangan Yetkazib Berish',
      'service.deliveryDesc': 'Andijon, Toshkent va barcha viloyatlarga 24–48 soat ichida bepul kuryer yetkazib berishi.',
      'service.paymentTitle': 'Qulay To‘lov Usullari',
      'service.paymentDesc': 'Uzcard, Humo, Visa, Mastercard, naqd va foizsiz bo‘lib to‘lash imkoniyati (demo vitrina).',
      'service.warrantyTitle': 'Umrbod Kafolat va Qadoqlash',
      'service.warrantyDesc': 'Barcha buyumlar baxmal sovg‘a qutisi, probali muhr va rasmiy sifat pasporti bilan topshiriladi.',
      'faq.kicker': 'CLIENT CONCIERGE',
      'faq.title': 'Ko‘p So‘raladigan Savollar',
      'contact.kicker': 'PRIVATE CONCIERGE',
      'contact.title': 'Shaxsiy Maslahat va Buyurtma',
      'contact.desc': 'O‘lcham tanlash, maxsus gravirovka yoki VIP ko‘rik uchun so‘rov qoldiring. (Frontend demo forma)',
      'form.name': 'Ismingiz',
      'form.phone': 'Telefon raqamingiz',
      'form.email': 'Email',
      'form.message': 'Xabaringiz',
      'form.send': 'So‘rov yuborish (Demo)',
      'newsletter.badge': 'GOLD ANDIJAN CLUB',
      'newsletter.title': 'Yopiq Kolleksiyalar va Yangiliklarga Obuna Bo‘ling',
      'newsletter.desc': 'Yangi Limited Edition chiqishlari va mavsumiy chegirmalar haqida birinchilardan bo‘lib xabardor bo‘ling.',
      'newsletter.placeholder': 'Email manzilingiz...',
      'newsletter.cta': 'Obuna bo‘lish',
      'contact.showroomLabel': 'Flagman Butik',
      'contact.showroomAddr': 'Andijon sh., Bobur shoh ko‘chasi, 45',
      'contact.phoneLabel': 'Aloqa markazi',
      'notFound.title': 'Sahifa topilmadi',
      'notFound.desc': 'Siz izlayotgan zargarlik sahifasi boshqa kolleksiyaga ko‘chirilgan yoki mavjud emas.',
      'notFound.cta': 'Bosh sahifaga qaytish',
      'footer.aboutText': 'GOLD ANDIJAN — nafislik, abadiy qiymat va yuqori zargarlik san’atining ramzi. 90 xil sara buyumlar bitta kolleksiyada.',
      'footer.shopTitle': 'Xarid qilish',
      'footer.allProducts': 'Barcha mahsulotlar',
      'footer.delivery': 'Yetkazib berish va to‘lov',
      'footer.page404': '404 Sahifa ko‘rinishi',
      'footer.catTitle': 'Kategoriyalar',
      'footer.contactTitle': 'Aloqa',
      'footer.hours': 'Har kuni: 10:00 – 21:00',
      'footer.copyright': '© 2026 GOLD ANDIJAN. Barcha huquqlar himoyalangan. Frontend Showcase.',
      'footer.demoNote': 'Savatcha va formalar frontend demo rejimida ishlaydi.',
      'cart.title': 'Savatcha',
      'cart.emptyTitle': 'Savatchangiz hozircha bo‘sh',
      'cart.emptyDesc': 'O‘zingizga yoqqan nafis taqinchoqni tanlab savatchaga qo‘shing.',
      'cart.browse': 'Katalogni ko‘rish',
      'cart.subtotal': 'Jami summa:',
      'cart.shipping': 'Yetkazib berish:',
      'cart.freeShipping': 'Bepul',
      'cart.demoNotice': 'Demo buyurtma: haqiqiy to‘lov amalga oshirilmaydi.',
      'cart.confirmOrder': 'Buyurtmani tasdiqlash (Demo)',
      'cart.checkout': 'Buyurtma berish',
      'cart.clear': 'Savatchani tozalash',
      'wishlist.title': 'Sevimlilar',
      'wishlist.emptyTitle': 'Sevimlilar ro‘yxati bo‘sh',
      'wishlist.emptyDesc': 'Yoqtirgan buyumlaringizdagi yurak belgisini bosing.',
      'wishlist.clear': 'Sevimlilarni tozalash',
      'ui.addToCart': 'Savatchaga',
      'ui.quickView': 'Batafsil',
      'ui.moveToCart': 'Savatchaga o‘tkazish',
      'ui.remove': 'O‘chirish',
      'ui.material': 'Materiali',
      'ui.size': 'O‘lchami',
      'ui.availability': 'Mavjudligi',
      'ui.edition': 'Kolleksiya',
      'ui.related': 'O‘xshash taqinchoqlar',
      'ui.showing': '{shown} / {total} ta taqinchoq ko‘rsatilmoqda',
      'toast.addedCart': 'Savatchaga qo‘shildi',
      'toast.removedCart': 'Savatchadan olib tashlandi',
      'toast.clearedCart': 'Savatcha tozalandi',
      'toast.addedWish': 'Sevimlilarga qo‘shildi',
      'toast.removedWish': 'Sevimlilardan olib tashlandi',
      'toast.clearedWish': 'Sevimlilar tozalandi',
      'toast.demoOrder': 'Demo buyurtma qabul qilindi! (Haqiqiy to‘lov olinmadi)',
      'toast.contactSent': 'So‘rovingiz qabul qilindi! (Frontend demo)',
      'toast.subscribed': 'GOLD ANDIJAN Club a’zoligiga muvaffaqiyatli obuna bo‘ldingiz! (Demo)',
      'toast.invalidForm': 'Iltimos, barcha maydonlarni to‘g‘ri to‘ldiring.',
      'toast.langChanged': 'Til o‘zgartirildi: O‘zbekcha'
    },
    ru: {
      'brand.tagline': 'РОСКОШЬ В КАЖДОЙ ДЕТАЛИ',
      'announcement.text': 'Бесплатная застрахованная доставка — по Узбекистану за 24–48 часов',
      'announcement.cta': 'Limited Edition 2026',
      'nav.home': 'Главная',
      'nav.rings': 'Кольца',
      'nav.earrings': 'Серьги',
      'nav.bracelets': 'Браслеты',
      'nav.necklaces': 'Колье и цепи',
      'nav.limited': 'Limited Collection',
      'nav.about': 'О нас',
      'nav.faq': 'FAQ',
      'nav.contact': 'Контакты',
      'search.placeholder': 'Поиск украшений (кольцо, бриллиант, жемчуг)...',
      'search.clear': 'Очистить',
      'hero.subtitle': 'Исключительная утончённость в каждом украшении',
      'hero.ctaCollection': 'Смотреть коллекцию',
      'hero.ctaLimited': 'Limited Collection',
      'cat.all': 'Все',
      'cat.rings': 'Кольца',
      'cat.ringsSub': 'Золото 750 & Бриллианты',
      'cat.earrings': 'Серьги',
      'cat.earringsSub': 'Конго, Жемчуг & Пусеты',
      'cat.bracelets': 'Браслеты',
      'cat.braceletsSub': 'Цепи & Теннис',
      'cat.necklaces': 'Колье и цепи',
      'cat.necklacesSub': 'Кулоны & Чокеры',
      'cat.limited': 'Limited Collection',
      'cat.limitedSub': 'Редкий эксклюзив',
      'promo.kicker': 'ИЗБРАННЫЕ КАМПАНИИ',
      'promo.title': 'Эксклюзивные Коллекции',
      'countdown.badge': 'ОСОБОЕ СЕЗОННОЕ ПРЕДЛОЖЕНИЕ',
      'countdown.title': 'Зимние Золотые Скидки — до 25%',
      'countdown.desc': 'Ограниченное предложение на избранные кольца с бриллиантами, серьги и жемчужные колье.',
      'countdown.days': 'Дней',
      'countdown.hours': 'Часов',
      'countdown.mins': 'Минут',
      'countdown.secs': 'Секунд',
      'countdown.cta': 'Смотреть скидки',
      'limited.kicker': 'ВЫСОКОЕ ЮВЕЛИРНОЕ ИСКУССТВО',
      'limited.title': 'Limited Collection — 5 Уникальных Шедевров',
      'limited.subtitle': 'Каждое изделие создано вручную в единичных экземплярах и сопровождается номерным сертификатом.',
      'catalog.kicker': 'ЮВЕЛИРНЫЙ БУТИК',
      'catalog.title': 'Каталог Украшений',
      'catalog.subtitle': '90 оригинальных изделий: кольца, серьги, браслеты, колье и лимитированная коллекция.',
      'catalog.searchPlaceholder': 'Поиск по названию или материалу...',
      'catalog.onlyNew': 'Новинки (NEW)',
      'catalog.onlySale': 'Скидки (SALE)',
      'catalog.sortLabel': 'Сортировка',
      'sort.featured': 'Рекомендуемые',
      'sort.priceAsc': 'Сначала дешевле',
      'sort.priceDesc': 'Сначала дороже',
      'sort.newest': 'Сначала новинки',
      'sort.rating': 'По рейтингу',
      'sort.sale': 'Товары со скидкой',
      'catalog.priceLabel': 'Цена:',
      'price.all': 'Все цены',
      'price.under500': 'До $500',
      'price.mid': '$500 – $1,200',
      'price.high': '$1,200 – $3,000',
      'price.luxury': '$3,000+',
      'catalog.reset': 'Сбросить фильтры',
      'catalog.showAll': 'Показать все',
      'catalog.showPaged': 'По страницам',
      'catalog.emptyTitle': 'Ничего не найдено',
      'catalog.emptyDesc': 'Измените поисковый запрос или сбросьте фильтры.',
      'about.badgeText': 'Сертифицированное золото 585 / 750',
      'about.kicker': 'НАШЕ НАСЛЕДИЕ',
      'about.title': 'GOLD ANDIJAN — Вершина Ювелирного Искусства',
      'about.lead': 'Бренд, соединяющий богатые ювелирные традиции Андижана и современный европейский минимализм.',
      'about.body': 'Каждое кольцо, пара серег, браслет и колье создаются опытными мастерами из золота 18K/24K, природных бриллиантов с сертификатом GIA и отборного жемчуга.',
      'service.deliveryTitle': 'Быстрая и Застрахованная Доставка',
      'service.deliveryDesc': 'Бесплатная курьерская доставка по Андижану, Ташкенту и всему Узбекистану за 24–48 часов.',
      'service.paymentTitle': 'Удобные Способы Оплаты',
      'service.paymentDesc': 'Uzcard, Humo, Visa, Mastercard, наличные и беспроцентная рассрочка (демо-витрина).',
      'service.warrantyTitle': 'Пожизненная Гарантия и Подарочная Упаковка',
      'service.warrantyDesc': 'Изделия доставляются в бархатном футляре с пробирным клеймом и паспортом качества.',
      'faq.kicker': 'КЛИЕНТСКИЙ СЕРВИС',
      'faq.title': 'Часто Задаваемые Вопросы',
      'contact.kicker': 'ПЕРСОНАЛЬНЫЙ КОНСЬЕРЖ',
      'contact.title': 'Консультация и Индивидуальный Заказ',
      'contact.desc': 'Оставьте заявку на подбор размера, гравировку или VIP-примерку. (Frontend демо-форма)',
      'form.name': 'Ваше имя',
      'form.phone': 'Номер телефона',
      'form.email': 'Email',
      'form.message': 'Сообщение',
      'form.send': 'Отправить заявку (Демо)',
      'newsletter.badge': 'GOLD ANDIJAN CLUB',
      'newsletter.title': 'Подписка на Закрытые Коллекции',
      'newsletter.desc': 'Узнавайте первыми о выходах Limited Edition и закрытых сезонных привилегиях.',
      'newsletter.placeholder': 'Ваш email...',
      'newsletter.cta': 'Подписаться',
      'contact.showroomLabel': 'Флагманский бутик',
      'contact.showroomAddr': 'г. Андижан, проспект Бобура, 45',
      'contact.phoneLabel': 'Контакт-центр',
      'notFound.title': 'Страница не найдена',
      'notFound.desc': 'Запрашиваемая страница перенесена в другую коллекцию или не существует.',
      'notFound.cta': 'Вернуться на главную',
      'footer.aboutText': 'GOLD ANDIJAN — символ утончённости, вечной ценности и высокого ювелирного искусства. 90 эксклюзивных украшений.',
      'footer.shopTitle': 'Покупателям',
      'footer.allProducts': 'Все украшения',
      'footer.delivery': 'Доставка и оплата',
      'footer.page404': 'Просмотр страницы 404',
      'footer.catTitle': 'Категории',
      'footer.contactTitle': 'Контакты',
      'footer.hours': 'Ежедневно: 10:00 – 21:00',
      'footer.copyright': '© 2026 GOLD ANDIJAN. Все права защищены. Frontend Showcase.',
      'footer.demoNote': 'Корзина и формы работают в демонстрационном frontend-режиме.',
      'cart.title': 'Корзина',
      'cart.emptyTitle': 'Ваша корзина пока пуста',
      'cart.emptyDesc': 'Выберите понравившееся украшение и добавьте его в корзину.',
      'cart.browse': 'Перейти в каталог',
      'cart.subtotal': 'Подытог:',
      'cart.shipping': 'Доставка:',
      'cart.freeShipping': 'Бесплатно',
      'cart.demoNotice': 'Демо-заказ: реальная оплата не списывается.',
      'cart.confirmOrder': 'Подтвердить заказ (Демо)',
      'cart.checkout': 'Оформить заказ',
      'cart.clear': 'Очистить корзину',
      'wishlist.title': 'Избранное',
      'wishlist.emptyTitle': 'Список избранного пуст',
      'wishlist.emptyDesc': 'Нажмите на сердце на карточке любого украшения.',
      'wishlist.clear': 'Очистить избранное',
      'ui.addToCart': 'В корзину',
      'ui.quickView': 'Подробнее',
      'ui.moveToCart': 'В корзину',
      'ui.remove': 'Удалить',
      'ui.material': 'Материал',
      'ui.size': 'Размер',
      'ui.availability': 'Наличие',
      'ui.edition': 'Коллекция',
      'ui.related': 'Похожие украшения',
      'ui.showing': 'Показано {shown} из {total} украшений',
      'toast.addedCart': 'Добавлено в корзину',
      'toast.removedCart': 'Удалено из корзины',
      'toast.clearedCart': 'Корзина очищена',
      'toast.addedWish': 'Добавлено в избранное',
      'toast.removedWish': 'Удалено из избранного',
      'toast.clearedWish': 'Избранное очищено',
      'toast.demoOrder': 'Демо-заказ оформлен! (Реальная оплата не проводилась)',
      'toast.contactSent': 'Заявка принята! (Frontend демо)',
      'toast.subscribed': 'Вы подписались на GOLD ANDIJAN Club! (Демо)',
      'toast.invalidForm': 'Пожалуйста, корректно заполните все поля.',
      'toast.langChanged': 'Язык изменён: Русский'
    },
    en: {
      'brand.tagline': 'LUXURY IS IN EVERY DETAIL',
      'announcement.text': 'Complimentary insured courier delivery — across Uzbekistan in 24–48h',
      'announcement.cta': 'Limited Edition 2026',
      'nav.home': 'Home',
      'nav.rings': 'Rings',
      'nav.earrings': 'Earrings',
      'nav.bracelets': 'Bracelets',
      'nav.necklaces': 'Necklaces',
      'nav.limited': 'Limited Collection',
      'nav.about': 'About Us',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'search.placeholder': 'Search fine jewelry (ring, diamond, pearl)...',
      'search.clear': 'Clear',
      'hero.subtitle': 'Timeless elegance crafted in every jewel',
      'hero.ctaCollection': 'Explore Collection',
      'hero.ctaLimited': 'Limited Collection',
      'cat.all': 'All Pieces',
      'cat.rings': 'Rings',
      'cat.ringsSub': '18K Gold & Diamonds',
      'cat.earrings': 'Earrings',
      'cat.earringsSub': 'Hoops, Pearls & Studs',
      'cat.bracelets': 'Bracelets',
      'cat.braceletsSub': 'Chains & Tennis',
      'cat.necklaces': 'Necklaces',
      'cat.necklacesSub': 'Pendants & Chokers',
      'cat.limited': 'Limited Collection',
      'cat.limitedSub': 'Rare Exclusives',
      'promo.kicker': 'CURATED CAMPAIGNS',
      'promo.title': 'Exclusive Collections',
      'countdown.badge': 'SPECIAL SEASONAL PRIVILEGE',
      'countdown.title': 'Winter Gold Event — Up to 25% Off',
      'countdown.desc': 'Limited-time savings on selected diamond rings, gold earrings, and pearl necklaces.',
      'countdown.days': 'Days',
      'countdown.hours': 'Hours',
      'countdown.mins': 'Mins',
      'countdown.secs': 'Secs',
      'countdown.cta': 'Shop Sale',
      'limited.kicker': 'HIGH JEWELRY ARCHIVE',
      'limited.title': 'Limited Collection — 5 Rare Masterpieces',
      'limited.subtitle': 'Each masterpiece is handcrafted in strictly limited numbers with an individual certificate of provenance.',
      'catalog.kicker': 'SIGNATURE BOUTIQUE',
      'catalog.title': 'Fine Jewelry Catalog',
      'catalog.subtitle': '90 curated designs across rings, earrings, bracelets, necklaces, and our Limited Collection.',
      'catalog.searchPlaceholder': 'Search by name or material...',
      'catalog.onlyNew': 'New Arrivals (NEW)',
      'catalog.onlySale': 'On Sale (SALE)',
      'catalog.sortLabel': 'Sort',
      'sort.featured': 'Featured',
      'sort.priceAsc': 'Price: Low to High',
      'sort.priceDesc': 'Price: High to Low',
      'sort.newest': 'Newest First',
      'sort.rating': 'Highest Rated',
      'sort.sale': 'Special Offers',
      'catalog.priceLabel': 'Price:',
      'price.all': 'All Prices',
      'price.under500': 'Under $500',
      'price.mid': '$500 – $1,200',
      'price.high': '$1,200 – $3,000',
      'price.luxury': '$3,000+',
      'catalog.reset': 'Reset Filters',
      'catalog.showAll': 'Show All',
      'catalog.showPaged': 'Paginated View',
      'catalog.emptyTitle': 'No jewelry matches your filter',
      'catalog.emptyDesc': 'Try adjusting your search query or clearing active filters.',
      'about.badgeText': 'Certified 585 / 750 Gold',
      'about.kicker': 'OUR HERITAGE',
      'about.title': 'GOLD ANDIJAN — The Pinnacle of Fine Jewelry',
      'about.lead': 'Where Andijan’s centuries-old goldsmith heritage meets contemporary European minimalism.',
      'about.body': 'Every ring, earring, bracelet, and necklace is sculpted from certified 18K/24K solid gold, GIA-graded diamonds, and luminous natural pearls by master artisans.',
      'service.deliveryTitle': 'Express Insured Delivery',
      'service.deliveryDesc': 'Complimentary 24–48 hour insured courier delivery across Andijan, Tashkent, and all regions.',
      'service.paymentTitle': 'Flexible Payment Options',
      'service.paymentDesc': 'Uzcard, Humo, Visa, Mastercard, cash on delivery, and 0% installment plans (frontend demo).',
      'service.warrantyTitle': 'Lifetime Care & Signature Packaging',
      'service.warrantyDesc': 'Delivered in a velvet presentation box with official hallmark stamp and authenticity passport.',
      'faq.kicker': 'CLIENT CONCIERGE',
      'faq.title': 'Frequently Asked Questions',
      'contact.kicker': 'PRIVATE CONCIERGE',
      'contact.title': 'Private Styling & Inquiries',
      'contact.desc': 'Request sizing assistance, custom engraving, or a private showroom appointment. (Frontend demo)',
      'form.name': 'Full Name',
      'form.phone': 'Phone Number',
      'form.email': 'Email',
      'form.message': 'Message',
      'form.send': 'Send Request (Demo)',
      'newsletter.badge': 'GOLD ANDIJAN CLUB',
      'newsletter.title': 'Join Our Private Collectors List',
      'newsletter.desc': 'Receive early access to Limited Edition releases and seasonal private events.',
      'newsletter.placeholder': 'Enter your email...',
      'newsletter.cta': 'Subscribe',
      'contact.showroomLabel': 'Flagship Boutique',
      'contact.showroomAddr': '45 Bobur Avenue, Andijan, Uzbekistan',
      'contact.phoneLabel': 'Concierge Line',
      'notFound.title': 'Page Not Found',
      'notFound.desc': 'The jewelry showcase page you requested has been moved or does not exist.',
      'notFound.cta': 'Return to Boutique',
      'footer.aboutText': 'GOLD ANDIJAN — an emblem of timeless value, artistry, and luminous elegance across 90 fine jewelry creations.',
      'footer.shopTitle': 'Client Care',
      'footer.allProducts': 'All Jewelry',
      'footer.delivery': 'Delivery & Payment',
      'footer.page404': '404 Page Preview',
      'footer.catTitle': 'Categories',
      'footer.contactTitle': 'Contact',
      'footer.hours': 'Daily: 10:00 – 21:00',
      'footer.copyright': '© 2026 GOLD ANDIJAN. All rights reserved. Frontend Showcase.',
      'footer.demoNote': 'Shopping bag and forms operate in frontend demo mode.',
      'cart.title': 'Shopping Bag',
      'cart.emptyTitle': 'Your bag is currently empty',
      'cart.emptyDesc': 'Discover our handcrafted gold and diamond pieces to add them here.',
      'cart.browse': 'Explore Catalog',
      'cart.subtotal': 'Subtotal:',
      'cart.shipping': 'Delivery:',
      'cart.freeShipping': 'Complimentary',
      'cart.demoNotice': 'Demo checkout: no real payment will be charged.',
      'cart.confirmOrder': 'Confirm Order (Demo)',
      'cart.checkout': 'Proceed to Checkout',
      'cart.clear': 'Clear Bag',
      'wishlist.title': 'Wishlist',
      'wishlist.emptyTitle': 'Your wishlist is empty',
      'wishlist.emptyDesc': 'Tap the heart icon on any piece to save your favorites.',
      'wishlist.clear': 'Clear Wishlist',
      'ui.addToCart': 'Add to Bag',
      'ui.quickView': 'Quick View',
      'ui.moveToCart': 'Move to Bag',
      'ui.remove': 'Remove',
      'ui.material': 'Material',
      'ui.size': 'Dimensions / Size',
      'ui.availability': 'Availability',
      'ui.edition': 'Edition',
      'ui.related': 'Similar Creations',
      'ui.showing': 'Showing {shown} of {total} pieces',
      'toast.addedCart': 'Added to shopping bag',
      'toast.removedCart': 'Removed from bag',
      'toast.clearedCart': 'Shopping bag cleared',
      'toast.addedWish': 'Saved to wishlist',
      'toast.removedWish': 'Removed from wishlist',
      'toast.clearedWish': 'Wishlist cleared',
      'toast.demoOrder': 'Demo order submitted! (No real transaction occurred)',
      'toast.contactSent': 'Inquiry received! (Frontend demo)',
      'toast.subscribed': 'Welcome to GOLD ANDIJAN Club! (Demo)',
      'toast.invalidForm': 'Please fill in all fields accurately.',
      'toast.langChanged': 'Language switched: English'
    }
  };

  // --------------------------------------------------------------------------
  // 2. Hero Slides (5) & Editorial Promo Banners (5)
  // --------------------------------------------------------------------------
  const HERO_SLIDES = [
    {
      image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=1600&q=80',
      eyebrow: { uz: '2026 SIGNATURE ATELIER', ru: 'КОЛЛЕКЦИЯ ATELIER 2026', en: '2026 SIGNATURE ATELIER' },
      caption: {
        uz: '18K sof oltin va GIA sertifikatli brilliantlar uyg‘unligi — 90 ta sara asar.',
        ru: 'Союз золота 750 пробы и сертифицированных бриллиантов GIA — 90 шедевров.',
        en: 'Pure 18K solid gold paired with GIA-graded diamonds across 90 curated masterpieces.'
      }
    },
    {
      image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=1600',
      eyebrow: { uz: 'BRIDAL & SOLITAIRE', ru: 'ПОМОЛВОЧНАЯ КОЛЛЕКЦИЯ', en: 'BRIDAL & SOLITAIRE' },
      caption: {
        uz: 'Abadiy muhabbat ramzi bo‘lgan 25 xil noyob uzuklar to‘plami.',
        ru: '25 изысканных колец, созданных как символ вечной преданности.',
        en: '25 distinctive solitaire, halo, and classic gold rings crafted for eternal moments.'
      }
    },
    {
      image: 'https://images.pexels.com/photos/28976815/pexels-photo-28976815.jpeg?auto=compress&cs=tinysrgb&w=1600',
      eyebrow: { uz: 'GOLDEN NECKLACES', ru: 'ЗОЛОТЫЕ КОЛЬЕ', en: 'GOLDEN NECKLACES' },
      caption: {
        uz: 'Nozik zanjirlar, marvarid shodalari va hashamatli kulonlar kolleksiyasi.',
        ru: 'Изящные золотые цепи, жемчужные нити и акцентные кулоны.',
        en: 'Layered gold chains, lustrous pearls, and sculptural diamond pendants.'
      }
    },
    {
      image: 'https://images.pexels.com/photos/29080968/pexels-photo-29080968.jpeg?auto=compress&cs=tinysrgb&w=1600',
      eyebrow: { uz: 'LUMINOUS EARRINGS', ru: 'СИЯНИЕ СЕРЁГ', en: 'LUMINOUS EARRINGS' },
      caption: {
        uz: '30 xil zamonaviy halqa, brilliant stud va tabiiy marvarid ziraklar.',
        ru: '30 моделей: от минималистичных пусетов до вечерних серёг-люстр.',
        en: '30 original designs from sculptural gold hoops to freshwater pearl drops.'
      }
    },
    {
      image: 'https://images.unsplash.com/photo-1758995116383-f51775896add?auto=format&fit=crop&w=1600&q=80',
      eyebrow: { uz: 'LIMITED EDITION 2026', ru: 'ЛИМИТИРОВАННАЯ СЕРИЯ', en: 'LIMITED EDITION 2026' },
      caption: {
        uz: 'Faqat 5 ta eksklyuziv yuqori zargarlik san’ati namunasi.',
        ru: 'Всего 5 уникальных произведений высокого ювелирного искусства.',
        en: 'Strictly 5 numbered high-jewelry creations for discerning collectors.'
      }
    }
  ];

  const PROMO_SLIDES = [
    {
      tag: 'GOLDEN COLLECTION',
      cat: 'rings',
      image: 'https://images.unsplash.com/photo-1666800715778-4b0409bb66bf?auto=format&fit=crop&w=1200&q=80',
      title: { uz: 'GOLDEN COLLECTION — 750 Oltin Merosi', ru: 'GOLDEN COLLECTION — Наследие Золота 750', en: 'GOLDEN COLLECTION — 18K Heritage' },
      desc: { uz: 'Kundalik nafislik va tantanali kechalar uchun klassik oltin uzuklar hamda bilakuzuklar.', ru: 'Классические золотые кольца и браслеты для особого стиля каждый день.', en: 'Signature yellow and rose gold silhouettes built to shine across generations.' },
      cta: { uz: 'Uzuklarni ko‘rish', ru: 'Смотреть кольца', en: 'Shop Rings' }
    },
    {
      tag: 'NEW ARRIVALS',
      cat: 'earrings',
      image: 'https://images.unsplash.com/photo-1633934542430-0905ccb5f050?auto=format&fit=crop&w=1200&q=80',
      title: { uz: 'NEW ARRIVALS — Yangi 2026 Mavsum', ru: 'NEW ARRIVALS — Новинки Сезона 2026', en: 'NEW ARRIVALS — 2026 Atelier Drop' },
      desc: { uz: 'Zamonaviy geometrik ziraklar va nozik ko‘p qavatli zanjirlar yangi yetib keldi.', ru: 'Свежая коллекция геометрических серёг и многослойных колье.', en: 'Fresh sculptural hoops, pavé studs, and luminous pearl drops just unveiled.' },
      cta: { uz: 'Ziraklarni ko‘rish', ru: 'Смотреть серьги', en: 'Shop Earrings' }
    },
    {
      tag: 'LUXURY JEWELRY',
      cat: 'necklaces',
      image: 'https://images.pexels.com/photos/20838859/pexels-photo-20838859.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: { uz: 'LUXURY JEWELRY — Qirollik Marjonlari', ru: 'LUXURY JEWELRY — Королевские Колье', en: 'LUXURY JEWELRY — Royal Necklaces' },
      desc: { uz: 'To‘y va gala-kechalar uchun maxsus tanlangan olmos va marvarid marjonlar.', ru: 'Роскошные бриллиантовые и жемчужные колье для торжественных выходов.', en: 'Statement diamond collars and Akoya pearl strands crafted for grand evenings.' },
      cta: { uz: 'Marjonlarni ko‘rish', ru: 'Смотреть колье', en: 'Shop Necklaces' }
    },
    {
      tag: 'LIMITED EDITION',
      cat: 'limited',
      image: 'https://images.pexels.com/photos/2732096/pexels-photo-2732096.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: { uz: 'LIMITED EDITION — Yagona Nusxalar', ru: 'LIMITED EDITION — Единичные Экземпляры', en: 'LIMITED EDITION — Collector Vault' },
      desc: { uz: 'Faqat 5 ta raqamlangan hashamatli asar — har biri shaxsiy muhrga ega.', ru: 'Только 5 номерных шедевров высокой ювелирной коллекции.', en: 'Five numbered high-jewelry creations accompanied by signed provenance papers.' },
      cta: { uz: 'Limited ko‘rish', ru: 'Смотреть Limited', en: 'View Limited' }
    },
    {
      tag: 'SPECIAL OFFERS',
      cat: 'sale',
      image: 'https://images.pexels.com/photos/5370650/pexels-photo-5370650.jpeg?auto=compress&cs=tinysrgb&w=1200',
      title: { uz: 'SPECIAL OFFERS — 25% gacha Chegirma', ru: 'SPECIAL OFFERS — Скидки до 25%', en: 'SPECIAL OFFERS — Seasonal Privilege' },
      desc: { uz: 'Chegirmadagi sara brilliant va oltin taqinchoqlarni maxsus narxlarda qo‘lga kiriting.', ru: 'Приобретайте избранные украшения с бриллиантами по особой цене.', en: 'Discover curated gold and diamond pieces with limited-time seasonal savings.' },
      cta: { uz: 'Chegirmalarni ochish', ru: 'Открыть скидки', en: 'View Offers' }
    }
  ];

  // --------------------------------------------------------------------------
  // 3. Verified 90-Product Catalog Data (25 Rings, 30 Earrings, 15 Bracelets, 15 Necklaces, 5 Limited)
  // --------------------------------------------------------------------------
  const VERIFIED_IMAGES = {
    rings: [
      'https://images.pexels.com/photos/10075092/pexels-photo-10075092.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2849742/pexels-photo-2849742.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/17261921/pexels-photo-17261921.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/11378845/pexels-photo-11378845.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5009521/pexels-photo-5009521.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/6438667/pexels-photo-6438667.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/30649703/pexels-photo-30649703.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/17833396/pexels-photo-17833396.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/13456843/pexels-photo-13456843.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3094345/pexels-photo-3094345.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/12427696/pexels-photo-12427696.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/30381180/pexels-photo-30381180.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/33044590/pexels-photo-33044590.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/28843749/pexels-photo-28843749.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/265856/pexels-photo-265856.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600396512484-5ab819b8dc6e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1705326455036-0fab8ecba04d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1729751291840-3da5d4b56e6c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1591209662757-ab76fb411c70?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1631982686092-e6561a853187?auto=format&fit=crop&w=800&q=80'
    ],
    earrings: [
      'https://images.pexels.com/photos/37601639/pexels-photo-37601639.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/31285201/pexels-photo-31285201.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/38273607/pexels-photo-38273607.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/38984016/pexels-photo-38984016.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/9649312/pexels-photo-9649312.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7882737/pexels-photo-7882737.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/9421333/pexels-photo-9421333.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/9471044/pexels-photo-9471044.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5370641/pexels-photo-5370641.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/28389453/pexels-photo-28389453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/37304725/pexels-photo-37304725.png?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5370643/pexels-photo-5370643.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/633985/pexels-photo-633985.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1621334119886-cbc9e36fcf7c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1682822749969-61a63203c501?auto=format&fit=crop&w=800&q=80',
      'https://images.pexels.com/photos/5370644/pexels-photo-5370644.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/12471831/pexels-photo-12471831.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/12486667/pexels-photo-12486667.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80',
      'https://images.pexels.com/photos/10082804/pexels-photo-10082804.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/10976654/pexels-photo-10976654.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/8489649/pexels-photo-8489649.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/8054049/pexels-photo-8054049.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/24018377/pexels-photo-24018377.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/18285705/pexels-photo-18285705.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/9788770/pexels-photo-9788770.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    bracelets: [
      'https://images.pexels.com/photos/37485307/pexels-photo-37485307.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/34549909/pexels-photo-34549909.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/20141640/pexels-photo-20141640.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/10030284/pexels-photo-10030284.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/10816570/pexels-photo-10816570.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/37401709/pexels-photo-37401709.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/32039109/pexels-photo-32039109.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/374090/pexels-photo-374090.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/35612735/pexels-photo-35612735.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1605884878538-6468614df578?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573446238824-c28afa0cd312?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1708390073312-96c7e2faf0a2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1770394644046-c875d8c42714?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80'
    ],
    necklaces: [
      'https://images.pexels.com/photos/19564918/pexels-photo-19564918.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/14355033/pexels-photo-14355033.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4735885/pexels-photo-4735885.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/16935588/pexels-photo-16935588.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7679824/pexels-photo-7679824.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/32780784/pexels-photo-32780784.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/7514818/pexels-photo-7514818.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/36854160/pexels-photo-36854160.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/10215179/pexels-photo-10215179.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/4595719/pexels-photo-4595719.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/12197267/pexels-photo-12197267.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/15856321/pexels-photo-15856321.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=800&q=80'
    ],
    limited: [
      'https://images.pexels.com/photos/35697086/pexels-photo-35697086.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5442446/pexels-photo-5442446.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/32988531/pexels-photo-32988531.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  };

  // Unique descriptive templates per product so all 90 items feel individually curated
  const RING_TITLES = [
    ['Andijan Promise Solitaire', 'Кольцо Солитер «Promise»', 'Andijan Promise Solitaire Ring'],
    ['Celestial Pavé Halo Ring', 'Кольцо «Celestial Halo»', 'Celestial Pavé Halo Ring'],
    ['Satin Dual Gold Band', 'Двойное матовое кольцо', 'Satin Dual Gold Band'],
    ['Rose Eternity Whisper', 'Кольцо «Rose Whisper»', 'Rose Eternity Whisper Ring'],
    ['Samarkand Lumière Duo', 'Дуэт колец «Lumière»', 'Samarkand Lumière Duo Ring'],
    ['Ottoman Filigree Signet', 'Ажурное кольцо с узором', 'Ottoman Filigree Gold Ring'],
    ['Velvet Box Proposal Ring', 'Помолвочное кольцо в футляре', 'Velvet Proposal Solitaire'],
    ['Minimalist 18K Slim Band', 'Тонкое золотое кольцо 750', 'Minimalist 18K Slim Band'],
    ['Royal Crown Pavé Ring', 'Кольцо «Royal Crown»', 'Royal Crown Pavé Ring'],
    ['Classic Harmony Couple Set', 'Парные золотые кольца', 'Classic Harmony Couple Band'],
    ['Pearl & Gold Embrace', 'Кольцо с жемчужным акцентом', 'Pearl & Gold Embrace Ring'],
    ['White Gold Marquis Trio', 'Бриллиантовый сет «Marquis»', 'White Gold Marquis Trio'],
    ['Bridal Cathedral Diamond', 'Свадебное кольцо «Cathedral»', 'Bridal Cathedral Diamond Ring'],
    ['Sunlit Textured Cigar Band', 'Фактурное кольцо 18K', 'Sunlit Textured Gold Band'],
    ['Platinum Cushion Solitaire', 'Платиновое кольцо «Cushion»', 'Platinum Cushion Solitaire'],
    ['Imperial Twin Wedding Bands', 'Обручальные кольца «Imperial»', 'Imperial Twin Wedding Bands'],
    ['Empress Halo Diamond', 'Кольцо «Empress Halo»', 'Empress Halo Diamond Ring'],
    ['Brushed Heritage Gold Pair', 'Матовая пара золотых колец', 'Brushed Heritage Gold Pair'],
    ['Blossom Eternity Diamond', 'Кольцо вечности «Blossom»', 'Blossom Eternity Diamond Ring'],
    ['Morganite Emerald-Cut Ring', 'Кольцо с розовым морганитом', 'Morganite Emerald-Cut Ring'],
    ['Triple Stacked Pavé Ring', 'Тройное кольцо с бриллиантами', 'Triple Stacked Pavé Ring'],
    ['Graceful Solitaire 1.2ct', 'Солитер 1.2 карата «Grace»', 'Graceful 1.2ct Solitaire Ring'],
    ['Sovereign Engraved Signet', 'Золотая печатка «Sovereign»', 'Sovereign Engraved Gold Signet'],
    ['Blush Velvet Diamond Ring', 'Кольцо с бриллиантом 750', 'Blush Velvet Diamond Ring'],
    ['Double Diamond Twist Ring', 'Двойное бриллиантовое кольцо', 'Double Diamond Twist Ring']
  ];

  const EARRING_TITLES = [
    ['Andijan Jhumka Pearl Drops', 'Серьги «Jhumka» с жемчугом', 'Andijan Jhumka Pearl Drops'],
    ['Sculpted Molten Gold Studs', 'Скульптурные золотые пусеты', 'Sculpted Molten Gold Studs'],
    ['Rose Crystal Blossom Stud', 'Серьги с розовыми кристаллами', 'Rose Crystal Blossom Studs'],
    ['Silver Pavé Huggie Hoops', 'Кольца конго с фианитами', 'Silver Pavé Huggie Hoops'],
    ['Diamond Pavé Hoop Earrings', 'Бриллиантовые серьги-кольца', 'Diamond Pavé Hoop Earrings'],
    ['Classic 18K Bold Gold Hoops', 'Классические золотые конго', 'Classic 18K Bold Gold Hoops'],
    ['Turquoise Silk Tassel Drops', 'Серьги с бирюзовыми кистями', 'Turquoise Silk Tassel Drops'],
    ['Akoya Pearl Drop Elegance', 'Изящные серьги с жемчугом', 'Akoya Pearl Drop Earrings'],
    ['Baroque Pearl Charm Hoops', 'Конго с барочным жемчугом', 'Baroque Pearl Charm Hoops'],
    ['Solitaire Diamond Studs 1ct', 'Бриллиантовые пусеты 1ct', 'Solitaire Diamond Studs 1ct'],
    ['Gemstone Rainbow Stud Suite', 'Набор пусетов с самоцветами', 'Gemstone Rainbow Stud Suite'],
    ['Four-Prong Gold Studs', 'Золотые пусеты 4 крапана', 'Four-Prong Gold Studs'],
    ['Pavé Triangle Gold Studs', 'Треугольные серьги с паве', 'Pavé Triangle Gold Studs'],
    ['Royal Blue Sapphire Studs', 'Пусеты с синим сапфиром', 'Royal Blue Sapphire Studs'],
    ['Noir Chandelier Drops', 'Вечерние серьги-люстры', 'Noir Chandelier Drop Earrings'],
    ['Azure Heart Gold Drops', 'Золотые подвески «Azure Heart»', 'Azure Heart Gold Drops'],
    ['Twisted Rope Gold Hoops', 'Витые золотые кольца-конго', 'Twisted Rope Gold Hoops'],
    ['Pink Tourmaline Stud Set', 'Серьги с розовым турмалином', 'Pink Tourmaline Stud Set'],
    ['Freshwater Pearl Gold Studs', 'Золотые пусеты с жемчугом', 'Freshwater Pearl Gold Studs'],
    ['Brilliant Cut Halo Studs', 'Пусеты с бриллиантовым ореолом', 'Brilliant Cut Halo Studs'],
    ['Satin Tear Pearl Earrings', 'Каплевидные жемчужные серьги', 'Satin Tear Pearl Earrings'],
    ['Rose Quartz Gold Drops', 'Серьги с розовым кварцем', 'Rose Quartz Gold Drop Earrings'],
    ['Sapphire Leaf Chandeliers', 'Сапфировые серьги-люстры', 'Sapphire Leaf Chandeliers'],
    ['Minimalist White Gold Hoops', 'Минималистичные серьги-кольца', 'Minimalist White Gold Hoops'],
    ['Rose Diamond Trinity Studs', 'Серьги «Trinity» с бриллиантами', 'Rose Diamond Trinity Studs'],
    ['Heritage Bell Drop Earrings', 'Восточные золотые серьги', 'Heritage Bell Drop Earrings'],
    ['Everyday Chic Pearl Studs', 'Лаконичные жемчужные пусеты', 'Everyday Chic Pearl Studs'],
    ['Midnight Crystal Chandeliers', 'Кристальные вечерние серьги', 'Midnight Crystal Chandeliers'],
    ['Botanical Pearl Drop Pair', 'Жемчужные серьги с эмалью', 'Botanical Pearl Drop Earrings'],
    ['Gala Cascading Pearl Drops', 'Длинные жемчужные серьги', 'Gala Cascading Pearl Drops']
  ];

  const BRACELET_TITLES = [
    ['Carved 24K Gold Bangles', 'Резные золотые браслеты 24K', 'Carved 24K Gold Bangles'],
    ['Delicate Heart Chain Bracelet', 'Тонкий браслет с сердечком', 'Delicate Heart Chain Bracelet'],
    ['Royal Diamond Tennis Bracelet', 'Бриллиантовый теннисный браслет', 'Royal Diamond Tennis Bracelet'],
    ['Minimalist Wrist Sparkle', 'Минималистичный браслет-нить', 'Minimalist Wrist Sparkle Bracelet'],
    ['Byzantine Gold Link Suite', 'Плетёный золотой браслет', 'Byzantine Gold Link Bracelet'],
    ['Crimson Heritage Bangle Stack', 'Ансамбль золотых браслетов', 'Crimson Heritage Bangle Stack'],
    ['Velvet Box Pearl Bracelets', 'Жемчужный браслет в футляре', 'Velvet Box Pearl Bracelet'],
    ['Bohemian Stacked Gold Cuffs', 'Многослойные золотые кольца-браслеты', 'Stacked Gold Bangle Cuffs'],
    ['Sterling Carved Cuff Stack', 'Гравированные жёсткие браслеты', 'Sterling Carved Cuff Stack'],
    ['Charm Trio Fine Bracelet', 'Браслет с тремя подвесками', 'Charm Trio Fine Gold Bracelet'],
    ['Curb Link White Gold Chain', 'Браслет панцирного плетения', 'Curb Link White Gold Bracelet'],
    ['Beaded Sapphire Accent Chain', 'Тонкий браслет с сапфирами', 'Beaded Sapphire Accent Bracelet'],
    ['Signature Flat Link Gold', 'Золотой браслет плоского плетения', 'Signature Flat Link Bracelet'],
    ['Architectural Sculpted Cuff', 'Архитектурный жёсткий браслет', 'Architectural Sculpted Gold Cuff'],
    ['Crystal Halo Tennis Bracelet', 'Теннисный браслет с кристаллами', 'Crystal Halo Tennis Bracelet']
  ];

  const NECKLACE_TITLES = [
    ['Diamond Kite Silk Pendant', 'Кулон-ромб на тонкой цепи', 'Diamond Kite Silk Pendant'],
    ['Layered Medallion Gold Chain', 'Многослойное золотое колье', 'Layered Medallion Gold Chain'],
    ['Filigree Sun Disc Necklace', 'Ажурный кулон «Солнце»', 'Filigree Sun Disc Necklace'],
    ['Open Heart 18K Gold Pendant', 'Кулон «Сердце» из золота 750', 'Open Heart 18K Gold Pendant'],
    ['Atelier Herringbone Chains', 'Коллекция золотых цепей', 'Atelier Herringbone Gold Chain'],
    ['Ruby Floral Heritage Pendant', 'Восточный кулон с рубином', 'Ruby Floral Heritage Pendant'],
    ['Layered Pearl & Paperclip', 'Жемчуг и цепь «Paperclip»', 'Layered Pearl & Paperclip Necklace'],
    ['Double Akoya Pearl Strand', 'Двойная нить жемчуга Акойя', 'Double Akoya Pearl Strand'],
    ['Diamond Cluster Halo Pendant', 'Бриллиантовый кластер-кулон', 'Diamond Cluster Halo Pendant'],
    ['Concentric Gold Diamond Disc', 'Круглый кулон с бриллиантами', 'Concentric Gold Diamond Disc'],
    ['Minimalist Box Chain Trio', 'Минималистичная цепь-трио', 'Minimalist White Gold Chain'],
    ['Evil-Eye Layered Gold Choker', 'Многослойный золотой чокер', 'Layered Gold Choker & Charm'],
    ['Bridal Pearl Presentation Strand', 'Жемчужное колье в футляре', 'Bridal Pearl Strand Necklace'],
    ['Dainty Duo Collar & Pendant', 'Нежный дуэт колье и подвески', 'Dainty Duo Collar Necklace'],
    ['Coin Medallion Paperclip Set', 'Колье с медальоном-монетой', 'Coin Medallion Paperclip Necklace']
  ];

  const LIMITED_ITEMS = [
    {
      titles: ['Sovereign Collector’s Vault Set', 'Коллекционный сет «Sovereign»', 'Sovereign Collector’s Vault Set'],
      desc: {
        uz: 'Qo‘lda sayqallangan yarim qimmatbaho toshlar va 18K oltin uzuklar hamda sirg‘alar kolleksion to‘plami.',
        ru: 'Коллекционный ансамбль колец и серёг из золота 750 пробы с редкими самоцветами.',
        en: 'Curated collector vault ensemble of 18K solid gold rings and rare natural gemstones.'
      },
      material: { uz: '18K Oltin & Tabiiy Toshlar', ru: 'Золото 750 & Самоцветы', en: '18K Gold & Natural Gems' },
      size: 'Custom Atelier Box',
      edition: 'No. 01 / 03',
      price: 4850,
      oldPrice: 5400
    },
    {
      titles: ['Imperial Onyx Compass Pendant', 'Императорский кулон «Onyx Compass»', 'Imperial Onyx Compass Pendant'],
      desc: {
        uz: 'Qora oniks, brilliant halqa va 24K oltin hoshiyali yagona nusxadagi eksklyuziv marjon.',
        ru: 'Уникальный кулон с чёрным ониксом, бриллиантовым паве и золотом 999 пробы.',
        en: 'Black onyx centerpiece framed by full-cut diamond pavé in 24K-accented gold.'
      },
      material: { uz: '24K Oltin, Oniks & Brilliant', ru: 'Золото 999, Оникс & Бриллианты', en: '24K Gold, Onyx & Diamonds' },
      size: '50 cm Chain',
      edition: 'No. 02 / 05',
      price: 3900,
      oldPrice: null
    },
    {
      titles: ['Crimson Rose Diamond Solitaire', 'Кольцо «Crimson Rose Diamond»', 'Crimson Rose Diamond Solitaire'],
      desc: {
        uz: '1.8 karatli VVS1 tozalikdagi brilliant va platina-oltin asosli nodir nikoh uzugi.',
        ru: 'Редкое кольцо с бриллиантом 1.8 карата (VVS1) в оправе из платины и белого золота.',
        en: '1.80ct VVS1 clarity oval diamond set in double-halo platinum and 18K white gold.'
      },
      material: { uz: 'Platina 950 & 1.8ct Brilliant', ru: 'Платина 950 & Бриллиант 1.8ct', en: 'Platinum 950 & 1.8ct Diamond' },
      size: '16.5 – 18.0 mm',
      edition: 'No. 01 / 02',
      price: 7200,
      oldPrice: 7950
    },
    {
      titles: ['Empress Filigree Parure Suite', 'Гарнитур «Empress Parure»', 'Empress Filigree Parure Suite'],
      desc: {
        uz: 'Andijon zargarlik maktabining eng nozik gul naqshlari asosida yasalgan marjon va braslet juftligi.',
        ru: 'Роскошный парюр из колье и браслета, выполненный по канонам андижанского ювелирного искусства.',
        en: 'Bespoke matching necklace and bracelet parure sculpted with delicate heritage floral filigree.'
      },
      material: { uz: '22K Sof Oltin (916 proba)', ru: 'Чистое золото 916 пробы', en: '22K Solid Gold (916)' },
      size: '44 cm / 18 cm',
      edition: 'No. 03 / 04',
      price: 6400,
      oldPrice: null
    },
    {
      titles: ['Maharaja Emerald Kundan Bangles', 'Браслеты с изумрудами «Maharaja»', 'Maharaja Emerald Kundan Bangles'],
      desc: {
        uz: 'Zumrad toshlar va qo‘lda qadalgan olmoslar bilan bezatilgan ikki dona tantanavor bilakuzuk.',
        ru: 'Парные парадные браслеты с природными изумрудами и ручной закрепкой бриллиантов.',
        en: 'Twin ceremonial cuffs inlaid with cabochon emeralds and rose-cut diamonds in 22K gold.'
      },
      material: { uz: '22K Oltin, Zumrad & Olmos', ru: 'Золото 916, Изумруды & Алмазы', en: '22K Gold, Emerald & Diamond' },
      size: '62 mm Diameter',
      edition: 'No. 01 / 05',
      price: 5800,
      oldPrice: 6500
    }
  ];

  function buildProducts() {
    const list = [];
    let idCounter = 1;

    const addGroup = (cat, titles, images, basePrice, stepPrice, sizeList, materials) => {
      titles.forEach((t, i) => {
        const isSale = i % 4 === 1;
        const isNew = i % 3 === 0;
        const price = basePrice + ((i * 73 + stepPrice * i) % 1450);
        const oldPrice = isSale ? Math.round(price * 1.22) : null;
        const mat = materials[i % materials.length];
        const size = sizeList[i % sizeList.length];
        const rating = Number((4.7 + ((i % 4) * 0.08)).toFixed(1));
        const inStockCount = (i % 5) + 2;

        list.push({
          id: idCounter++,
          category: cat,
          image: images[i],
          name: { uz: t[0], ru: t[1], en: t[2] },
          description: {
            uz: `${t[0]} — ${mat.uz} dan yuqori aniqlikda ishlangan nafis zargarlik buyumi. Kundalik va tantanali obrazlar uchun ideal tanlov.`,
            ru: `${t[1]} — изысканное украшение из материала ${mat.ru.toLowerCase()}, созданное вручную для безупречного образа.`,
            en: `${t[2]} — finely proportioned from ${mat.en.toLowerCase()} with mirror-polished comfort fit and heirloom finish.`
          },
          material: mat,
          size,
          stock: {
            uz: `Mavjud (${inStockCount} dona)`,
            ru: `В наличии (${inStockCount} шт.)`,
            en: `In Stock (${inStockCount} available)`
          },
          price,
          oldPrice,
          rating: Math.min(5.0, rating),
          isNew,
          isSale,
          isLimited: false
        });
      });
    };

    const ringMats = [
      { uz: '18K Sariq Oltin (750) & Brilliant', ru: 'Жёлтое золото 750 & Бриллиант', en: '18K Yellow Gold & Diamond' },
      { uz: '18K Oq Oltin (750) & VVS Olmos', ru: 'Белое золото 750 & Бриллиант VVS', en: '18K White Gold & VVS Diamond' },
      { uz: '18K Pushti Oltin & Morganit', ru: 'Розовое золото 750 & Морганит', en: '18K Rose Gold & Morganite' },
      { uz: '585 Klassik Oltin', ru: 'Классическое золото 585', en: '14K Classic Solid Gold' }
    ];
    const earMats = [
      { uz: '18K Oltin (750) & Tabiiy Marvarid', ru: 'Золото 750 & Природный жемчуг', en: '18K Gold & Natural Pearl' },
      { uz: '18K Oltin & Pavé Brilliant', ru: 'Золото 750 & Паве из бриллиантов', en: '18K Gold & Pavé Diamonds' },
      { uz: '925 Kumush & Oq Oltin Qoplama', ru: 'Серебро 925 & Родий', en: '925 Sterling & White Gold Vermeil' },
      { uz: '18K Oltin & Sapfir', ru: 'Золото 750 & Сапфир', en: '18K Gold & Blue Sapphire' }
    ];
    const bracMats = [
      { uz: '18K Sariq Oltin (750)', ru: 'Жёлтое золото 750 пробы', en: '18K Solid Yellow Gold' },
      { uz: '18K Oq Oltin & Brilliant', ru: 'Белое золото 750 & Бриллианты', en: '18K White Gold & Diamonds' },
      { uz: '24K Zarcho‘pon Oltin Qotishmasi', ru: 'Золото высшей пробы 999', en: '24K Artisanal Gold Finish' }
    ];
    const neckMats = [
      { uz: '18K Oltin & Akoya Marvarid', ru: 'Золото 750 & Жемчуг Акойя', en: '18K Gold & Akoya Pearls' },
      { uz: '18K Oltin & Yakka Brilliant', ru: 'Золото 750 & Солитер бриллиант', en: '18K Gold & Solitaire Diamond' },
      { uz: '18K Pushti Oltin (750)', ru: 'Розовое золото 750 пробы', en: '18K Solid Rose Gold' }
    ];

    addGroup('rings', RING_TITLES, VERIFIED_IMAGES.rings, 420, 65, ['16 mm', '16.5 mm', '17 mm', '17.5 mm', '18 mm'], ringMats);
    addGroup('earrings', EARRING_TITLES, VERIFIED_IMAGES.earrings, 290, 48, ['14 mm', '22 mm', '35 mm', '42 mm'], earMats);
    addGroup('bracelets', BRACELET_TITLES, VERIFIED_IMAGES.bracelets, 380, 82, ['16 cm', '17.5 cm', '18.5 cm', '19.5 cm'], bracMats);
    addGroup('necklaces', NECKLACE_TITLES, VERIFIED_IMAGES.necklaces, 460, 74, ['40 cm', '45 cm', '50 cm'], neckMats);

    LIMITED_ITEMS.forEach((item, i) => {
      list.push({
        id: idCounter++,
        category: 'limited',
        image: VERIFIED_IMAGES.limited[i],
        name: { uz: item.titles[0], ru: item.titles[1], en: item.titles[2] },
        description: item.desc,
        material: item.material,
        size: item.size,
        edition: item.edition,
        stock: {
          uz: `Cheklangan (${item.edition})`,
          ru: `Лимит (${item.edition})`,
          en: `Limited (${item.edition})`
        },
        price: item.price,
        oldPrice: item.oldPrice,
        rating: 5.0,
        isNew: true,
        isSale: Boolean(item.oldPrice),
        isLimited: true
      });
    });

    return list;
  }

  const PRODUCTS = buildProducts();

  const FAQ_ITEMS = [
    {
      q: {
        uz: 'GOLD ANDIJAN mahsulotlari haqiqiy oltindan tayyorlanadimi?',
        ru: 'Изделия GOLD ANDIJAN выполнены из настоящего золота?',
        en: 'Are GOLD ANDIJAN pieces crafted from solid gold?'
      },
      a: {
        uz: 'Ha, barcha oltin buyumlarimiz 585 (14K), 750 (18K) yoki 916 (22K) davlat probasi va sifat sertifikati bilan taqdim etiladi.',
        ru: 'Да, все золотые украшения имеют государственную пробу 585, 750 или 916 и сопровождаются паспортом подлинности.',
        en: 'Yes. Every gold creation carries official 14K (585), 18K (750), or 22K (916) hallmarks and an authenticity certificate.'
      }
    },
    {
      q: {
        uz: 'Yetkazib berish qancha vaqt oladi va bepulmi?',
        ru: 'Сколько времени занимает доставка и сколько она стоит?',
        en: 'How fast is delivery and is it insured?'
      },
      a: {
        uz: 'Andijon shahri bo‘ylab bir kunda, Toshkent va boshqa viloyatlarga 24–48 soat ichida sug‘urtalangan kuryer orqali bepul yetkaziladi.',
        ru: 'По Андижану доставка осуществляется за 1 день, по Ташкенту и регионам — бесплатно за 24–48 часов с полной страховкой.',
        en: 'Same-day courier delivery in Andijan and complimentary insured 24–48 hour delivery nationwide.'
      }
    },
    {
      q: {
        uz: 'Uzuk o‘lchami to‘g‘ri kelmasa almashtirish mumkinmi?',
        ru: 'Можно ли обменять кольцо, если размер не подойдёт?',
        en: 'Can I exchange or resize a ring if the fit is not exact?'
      },
      a: {
        uz: 'Albatta. Xariddan so‘ng 14 kun ichida bepul o‘lcham moslashtirish yoki boshqa o‘lchamga almashtirish xizmati mavjud.',
        ru: 'Конечно. В течение 14 дней после покупки мы бесплатно скорректируем размер или заменим изделие.',
        en: 'Yes, complimentary ring resizing or size exchange is included within 14 days of delivery.'
      }
    },
    {
      q: {
        uz: 'Limited Collection buyumlari qanchalik noyob?',
        ru: 'Насколько редки изделия из Limited Collection?',
        en: 'How exclusive is the Limited Collection?'
      },
      a: {
        uz: 'Limited Collection bo‘limidagi 5 ta asar jami 2 tadan 5 tagacha nusxada chiqariladi va har biri shaxsiy raqamli sertifikatga ega.',
        ru: '5 шедевров Limited Collection выпускаются тиражом от 2 до 5 экземпляров с индивидуальным номерным сертификатом.',
        en: 'Each of the 5 Limited Collection pieces is crafted in an edition of 2 to 5 numbered pieces worldwide.'
      }
    }
  ];

  // --------------------------------------------------------------------------
  // 4. Application State
  // --------------------------------------------------------------------------
  const readJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'uz',
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
    cart: readJson(STORAGE_KEYS.cart, []),
    wishlist: readJson(STORAGE_KEYS.wishlist, []),
    category: 'all',
    search: '',
    priceRange: 'all',
    onlyNew: false,
    onlySale: false,
    sort: 'featured',
    page: 1,
    perPage: 12,
    showAll: false,
    heroIndex: 0,
    promoIndex: 0,
    modalProductId: null,
    modalQty: 1
  };

  // --------------------------------------------------------------------------
  // 5. Utilities & Helpers
  // --------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const t = (key) => I18N[state.lang]?.[key] || I18N.uz[key] || key;
  const formatPrice = (num) => '$' + Number(num).toLocaleString('en-US');

  const persist = () => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
    localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
  };

  const showToast = (message) => {
    const container = $('#toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  };

  const attachImgFallback = (img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = FALLBACK_SVG;
    });
  };

  // --------------------------------------------------------------------------
  // 6. Language & Theme Rendering
  // --------------------------------------------------------------------------
  const applyTheme = () => {
    document.documentElement.setAttribute('data-theme', state.theme);
  };

  const applyTranslations = () => {
    document.documentElement.lang = state.lang;
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val) el.textContent = val;
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      const val = t(key);
      if (val) el.placeholder = val;
    });
    $$('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });
    const toggleBtn = $('#toggle-show-all-btn');
    if (toggleBtn) {
      toggleBtn.textContent = state.showAll ? t('catalog.showPaged') : `${t('catalog.showAll')} (90)`;
    }
  };

  // --------------------------------------------------------------------------
  // 7. Hero & Promo Carousels
  // --------------------------------------------------------------------------
  let heroTimer = null;
  let promoTimer = null;

  const renderHeroCarousel = () => {
    const slidesEl = $('#hero-slides');
    const dotsEl = $('#hero-dots');
    slidesEl.innerHTML = HERO_SLIDES.map(
      (s, i) => `
      <div class="hero-slide ${i === state.heroIndex ? 'active' : ''}">
        <img src="${s.image}" alt="GOLD ANDIJAN Luxury Banner ${i + 1}" />
      </div>`
    ).join('');
    $$('img', slidesEl).forEach(attachImgFallback);

    dotsEl.innerHTML = HERO_SLIDES.map(
      (_, i) => `<button type="button" class="${i === state.heroIndex ? 'active' : ''}" aria-label="Slide ${i + 1}" data-slide="${i}"></button>`
    ).join('');
    updateHeroCopy();
  };

  const updateHeroCopy = () => {
    const slide = HERO_SLIDES[state.heroIndex];
    $('#hero-slide-eyebrow').textContent = slide.eyebrow[state.lang];
    $('#hero-slide-caption').textContent = slide.caption[state.lang];
    $$('#hero-slides .hero-slide').forEach((el, i) => el.classList.toggle('active', i === state.heroIndex));
    $$('#hero-dots button').forEach((el, i) => el.classList.toggle('active', i === state.heroIndex));
  };

  const goHero = (idx) => {
    state.heroIndex = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
    updateHeroCopy();
  };

  const startHeroAuto = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goHero(state.heroIndex + 1), 5200);
  };

  const renderPromoCarousel = () => {
    const track = $('#promo-track');
    const dots = $('#promo-dots');
    track.innerHTML = PROMO_SLIDES.map(
      (p) => `
      <div class="promo-slide">
        <div class="promo-slide-copy">
          <span class="gold-pill">${p.tag}</span>
          <h3>${p.title[state.lang]}</h3>
          <p>${p.desc[state.lang]}</p>
          <button type="button" class="btn btn-gold promo-cta-btn" data-promo-cat="${p.cat}">${p.cta[state.lang]}</button>
        </div>
        <div class="promo-slide-media">
          <img src="${p.image}" alt="${p.tag}" loading="lazy" />
        </div>
      </div>`
    ).join('');
    $$('img', track).forEach(attachImgFallback);

    dots.innerHTML = PROMO_SLIDES.map(
      (_, i) => `<button type="button" class="${i === state.promoIndex ? 'active' : ''}" aria-label="Campaign ${i + 1}" data-promo-dot="${i}"></button>`
    ).join('');
    updatePromoPosition();
  };

  const updatePromoPosition = () => {
    $('#promo-track').style.transform = `translateX(-${state.promoIndex * 100}%)`;
    $$('#promo-dots button').forEach((el, i) => el.classList.toggle('active', i === state.promoIndex));
  };

  const goPromo = (idx) => {
    state.promoIndex = (idx + PROMO_SLIDES.length) % PROMO_SLIDES.length;
    updatePromoPosition();
  };

  const startPromoAuto = () => {
    clearInterval(promoTimer);
    promoTimer = setInterval(() => goPromo(state.promoIndex + 1), 5800);
  };

  // --------------------------------------------------------------------------
  // 8. Product Card & Catalog Rendering
  // --------------------------------------------------------------------------
  const categoryLabel = (cat) => t(`cat.${cat}`);

  const createProductCardHTML = (p) => {
    const wished = state.wishlist.includes(p.id);
    const title = p.name[state.lang];
    const material = p.material[state.lang];
    const catName = categoryLabel(p.category);

    return `
      <article class="product-card ${p.isLimited ? 'is-limited' : ''}" data-id="${p.id}">
        <div class="card-media" data-quick-view="${p.id}">
          <img src="${p.image}" alt="${title}" loading="lazy" />
          <div class="card-badges">
            ${p.isLimited ? `<span class="badge-pill badge-limited">LIMITED EDITION</span>` : ''}
            ${!p.isLimited && p.isNew ? `<span class="badge-pill badge-new">NEW</span>` : ''}
            ${p.isSale ? `<span class="badge-pill badge-sale">SALE</span>` : ''}
          </div>
          <button type="button" class="wishlist-heart-btn ${wished ? 'active' : ''}" data-toggle-wish="${p.id}" aria-label="Toggle Wishlist">
            ${wished ? '♥' : '♡'}
          </button>
          <div class="card-hover-actions">
            <button type="button" class="card-action-btn primary" data-add-cart="${p.id}">${t('ui.addToCart')}</button>
            <button type="button" class="card-action-btn quick" data-quick-view="${p.id}">${t('ui.quickView')}</button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-top-row">
            <span class="card-cat">${catName}</span>
            <span class="card-rating">★ ${p.rating.toFixed(1)}</span>
          </div>
          <h3 class="card-title" data-quick-view="${p.id}">${title}</h3>
          <p class="card-meta">${material} · ${p.size}</p>
          ${p.edition ? `<p class="card-edition-note">${p.edition} · ${p.stock[state.lang]}</p>` : ''}
          <div class="card-price-row">
            <span class="card-price">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="card-price-old">${formatPrice(p.oldPrice)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  };

  const renderLimitedShowcase = () => {
    const grid = $('#limited-grid');
    const limitedProducts = PRODUCTS.filter((p) => p.isLimited);
    grid.innerHTML = limitedProducts.map(createProductCardHTML).join('');
    $$('img', grid).forEach(attachImgFallback);
  };

  const getFilteredProducts = () => {
    const q = state.search.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      if (state.category !== 'all' && p.category !== state.category) return false;
      if (state.onlyNew && !p.isNew) return false;
      if (state.onlySale && !p.isSale) return false;

      if (state.priceRange !== 'all') {
        const [min, max] = state.priceRange.split('-').map(Number);
        if (p.price < min || p.price > max) return false;
      }

      if (q) {
        const hay = [
          p.name.uz,
          p.name.ru,
          p.name.en,
          p.material.uz,
          p.material.ru,
          p.material.en,
          p.description[state.lang]
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (state.sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (state.sort === 'newest') sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
    else if (state.sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else if (state.sort === 'sale') sorted.sort((a, b) => Number(b.isSale) - Number(a.isSale));

    return sorted;
  };

  const renderCatalog = () => {
    const filtered = getFilteredProducts();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    const visible = state.showAll
      ? filtered
      : filtered.slice((state.page - 1) * state.perPage, state.page * state.perPage);

    const grid = $('#product-grid');
    const emptyEl = $('#catalog-empty');
    const countEl = $('#catalog-result-count');
    const pagEl = $('#catalog-pagination');

    if (total === 0) {
      grid.innerHTML = '';
      emptyEl.hidden = false;
      pagEl.innerHTML = '';
    } else {
      emptyEl.hidden = true;
      grid.innerHTML = visible.map(createProductCardHTML).join('');
      $$('img', grid).forEach(attachImgFallback);

      if (state.showAll || totalPages <= 1) {
        pagEl.innerHTML = '';
      } else {
        pagEl.innerHTML = Array.from({ length: totalPages }, (_, idx) => idx + 1)
          .map(
            (n) => `<button type="button" class="page-btn ${n === state.page ? 'active' : ''}" data-page="${n}">${n}</button>`
          )
          .join('');
      }
    }

    countEl.textContent = t('ui.showing')
      .replace('{shown}', String(visible.length))
      .replace('{total}', String(total));

    $$('#category-tabs .cat-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    $('#filter-new-btn').classList.toggle('active', state.onlyNew);
    $('#filter-sale-btn').classList.toggle('active', state.onlySale);
  };

  // --------------------------------------------------------------------------
  // 9. Cart & Wishlist Logic
  // --------------------------------------------------------------------------
  const updateBadges = () => {
    const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    $('#cart-badge').textContent = cartCount;
    $('#cart-drawer-count').textContent = cartCount;
    $('#wishlist-badge').textContent = state.wishlist.length;
    $('#wishlist-drawer-count').textContent = state.wishlist.length;
  };

  const renderCart = () => {
    const wrap = $('#cart-items-wrap');
    const emptyEl = $('#cart-empty');
    const footerEl = $('#cart-footer');

    if (state.cart.length === 0) {
      wrap.innerHTML = '';
      wrap.hidden = true;
      emptyEl.hidden = false;
      footerEl.hidden = true;
      $('#checkout-demo-form').hidden = true;
      updateBadges();
      return;
    }

    wrap.hidden = false;
    emptyEl.hidden = true;
    footerEl.hidden = false;

    let total = 0;
    wrap.innerHTML = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.id);
        if (!prod) return '';
        total += prod.price * item.qty;
        return `
          <div class="drawer-item">
            <img src="${prod.image}" alt="${prod.name[state.lang]}" />
            <div class="drawer-item-info">
              <h4>${prod.name[state.lang]}</h4>
              <span class="item-price">${formatPrice(prod.price)} × ${item.qty} = ${formatPrice(prod.price * item.qty)}</span>
              <div class="drawer-item-actions">
                <div class="qty-controls">
                  <button type="button" data-cart-dec="${prod.id}" aria-label="Decrease">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${prod.id}" aria-label="Increase">+</button>
                </div>
                <button type="button" class="text-btn" data-cart-del="${prod.id}">${t('ui.remove')}</button>
              </div>
            </div>
          </div>`;
      })
      .join('');
    $$('img', wrap).forEach(attachImgFallback);

    $('#cart-subtotal').textContent = formatPrice(total);
    $('#cart-total').textContent = formatPrice(total);
    updateBadges();
  };

  const renderWishlist = () => {
    const wrap = $('#wishlist-items-wrap');
    const emptyEl = $('#wishlist-empty');
    const footerEl = $('#wishlist-footer');

    if (state.wishlist.length === 0) {
      wrap.innerHTML = '';
      wrap.hidden = true;
      emptyEl.hidden = false;
      footerEl.hidden = true;
      updateBadges();
      return;
    }

    wrap.hidden = false;
    emptyEl.hidden = true;
    footerEl.hidden = false;

    wrap.innerHTML = state.wishlist
      .map((id) => {
        const prod = PRODUCTS.find((p) => p.id === id);
        if (!prod) return '';
        return `
          <div class="drawer-item">
            <img src="${prod.image}" alt="${prod.name[state.lang]}" />
            <div class="drawer-item-info">
              <h4>${prod.name[state.lang]}</h4>
              <span class="item-price">${formatPrice(prod.price)}</span>
              <div class="drawer-item-actions">
                <button type="button" class="btn btn-gold btn-sm" data-wish-to-cart="${prod.id}">${t('ui.moveToCart')}</button>
                <button type="button" class="text-btn" data-toggle-wish="${prod.id}">${t('ui.remove')}</button>
              </div>
            </div>
          </div>`;
      })
      .join('');
    $$('img', wrap).forEach(attachImgFallback);
    updateBadges();
  };

  const addToCart = (id, qty = 1) => {
    const existing = state.cart.find((c) => c.id === id);
    if (existing) existing.qty += qty;
    else state.cart.push({ id, qty });
    persist();
    renderCart();
    showToast(t('toast.addedCart'));
  };

  const toggleWishlist = (id) => {
    const idx = state.wishlist.indexOf(id);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast(t('toast.removedWish'));
    } else {
      state.wishlist.push(id);
      showToast(t('toast.addedWish'));
    }
    persist();
    renderWishlist();
    renderLimitedShowcase();
    renderCatalog();
    if (state.modalProductId === id) openProductModal(id);
  };

  // --------------------------------------------------------------------------
  // 10. Drawers & Quick View Modal
  // --------------------------------------------------------------------------
  const closeAllOverlays = () => {
    $('#cart-drawer').classList.remove('open');
    $('#cart-backdrop').hidden = true;
    $('#wishlist-drawer').classList.remove('open');
    $('#wishlist-backdrop').hidden = true;
    $('#mobile-nav-drawer').classList.remove('open');
    $('#mobile-nav-backdrop').hidden = true;
    $('#hamburger-btn').setAttribute('aria-expanded', 'false');
    $('#product-modal-backdrop').hidden = true;
    state.modalProductId = null;
  };

  const openDrawer = (type) => {
    closeAllOverlays();
    if (type === 'cart') {
      $('#cart-backdrop').hidden = false;
      $('#cart-drawer').classList.add('open');
    } else if (type === 'wishlist') {
      $('#wishlist-backdrop').hidden = false;
      $('#wishlist-drawer').classList.add('open');
    } else if (type === 'mobile') {
      $('#mobile-nav-backdrop').hidden = false;
      $('#mobile-nav-drawer').classList.add('open');
      $('#hamburger-btn').setAttribute('aria-expanded', 'true');
    }
  };

  const openProductModal = (id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    state.modalProductId = id;
    state.modalQty = 1;
    const wished = state.wishlist.includes(id);
    const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

    const content = $('#product-modal-content');
    content.innerHTML = `
      <div class="modal-detail-grid">
        <div class="modal-detail-img">
          <img src="${p.image}" alt="${p.name[state.lang]}" />
        </div>
        <div class="modal-detail-info">
          <span class="gold-pill">${categoryLabel(p.category)} ${p.isLimited ? '· LIMITED' : ''}</span>
          <h2 id="modal-product-title">${p.name[state.lang]}</h2>
          <div class="card-price-row">
            <span class="card-price" style="font-size:1.5rem">${formatPrice(p.price)}</span>
            ${p.oldPrice ? `<span class="card-price-old">${formatPrice(p.oldPrice)}</span>` : ''}
            <span class="card-rating" style="margin-left:auto">★ ${p.rating.toFixed(1)}</span>
          </div>
          <p class="modal-detail-desc">${p.description[state.lang]}</p>

          <div class="modal-specs">
            <div class="modal-spec-row"><span>${t('ui.material')}:</span><strong>${p.material[state.lang]}</strong></div>
            <div class="modal-spec-row"><span>${t('ui.size')}:</span><strong>${p.size}</strong></div>
            <div class="modal-spec-row"><span>${t('ui.availability')}:</span><strong>${p.stock[state.lang]}</strong></div>
            ${p.edition ? `<div class="modal-spec-row"><span>${t('ui.edition')}:</span><strong>${p.edition}</strong></div>` : ''}
          </div>

          <div class="modal-buy-row">
            <div class="modal-qty-box">
              <button type="button" id="modal-qty-dec">−</button>
              <span id="modal-qty-val">1</span>
              <button type="button" id="modal-qty-inc">+</button>
            </div>
            <button type="button" class="btn btn-gold" id="modal-add-cart">${t('ui.addToCart')}</button>
            <button type="button" class="btn-outline-dark" data-toggle-wish="${p.id}">
              ${wished ? '♥' : '♡'} ${t('wishlist.title')}
            </button>
          </div>
        </div>
      </div>

      <div class="related-section">
        <h4>${t('ui.related')}</h4>
        <div class="related-grid">
          ${related
            .map(
              (r) => `
              <button type="button" class="related-mini-card" data-quick-view="${r.id}">
                <img src="${r.image}" alt="${r.name[state.lang]}" />
                <div><strong>${r.name[state.lang]}</strong><br/><span class="gold-text">${formatPrice(r.price)}</span></div>
              </button>`
            )
            .join('')}
        </div>
      </div>
    `;
    $$('img', content).forEach(attachImgFallback);
    $('#product-modal-backdrop').hidden = false;
  };

  // --------------------------------------------------------------------------
  // 11. FAQ, Countdown & 404 Router
  // --------------------------------------------------------------------------
  const renderFAQ = () => {
    $('#faq-list').innerHTML = FAQ_ITEMS.map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="faq-question">
          <span>${item.q[state.lang]}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-answer">${item.a[state.lang]}</div>
      </div>`
    ).join('');
  };

  const initCountdown = () => {
    const targetTime = Date.now() + (4 * 86400 + 18 * 3600 + 45 * 60 + 30) * 1000;
    const tick = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      $('#cd-days').textContent = String(d).padStart(2, '0');
      $('#cd-hours').textContent = String(h).padStart(2, '0');
      $('#cd-mins').textContent = String(m).padStart(2, '0');
      $('#cd-secs').textContent = String(s).padStart(2, '0');
    };
    tick();
    setInterval(tick, 1000);
  };

  const setRouteView = (is404) => {
    $('#storefront-main').hidden = is404;
    $('#not-found-view').hidden = !is404;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --------------------------------------------------------------------------
  // 12. Event Wiring
  // --------------------------------------------------------------------------
  const selectCategoryAndScroll = (cat, targetSelector = '#catalog') => {
    setRouteView(false);
    if (cat === 'sale') {
      state.category = 'all';
      state.onlySale = true;
    } else {
      state.category = cat;
      state.onlySale = false;
    }
    state.page = 1;
    renderCatalog();
    const target = $(targetSelector);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const bindEvents = () => {
    // Global click delegation
    document.addEventListener('click', (e) => {
      const target = e.target;

      const langBtn = target.closest('.lang-btn');
      if (langBtn) {
        state.lang = langBtn.dataset.lang;
        persist();
        applyTranslations();
        renderHeroCarousel();
        renderPromoCarousel();
        renderLimitedShowcase();
        renderCatalog();
        renderCart();
        renderWishlist();
        renderFAQ();
        if (state.modalProductId) openProductModal(state.modalProductId);
        showToast(t('toast.langChanged'));
        return;
      }

      const catLink = target.closest('[data-cat-link]');
      if (catLink) {
        e.preventDefault();
        closeAllOverlays();
        const cat = catLink.dataset.catLink;
        selectCategoryAndScroll(cat, cat === 'limited' ? '#limited-section' : '#catalog');
        return;
      }

      const scrollTrigger = target.closest('[data-scroll-to]');
      if (scrollTrigger) {
        setRouteView(false);
        $(scrollTrigger.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const catTab = target.closest('#category-tabs .cat-tab');
      if (catTab) {
        state.category = catTab.dataset.cat;
        state.page = 1;
        renderCatalog();
        return;
      }

      const promoCta = target.closest('.promo-cta-btn');
      if (promoCta) {
        selectCategoryAndScroll(promoCta.dataset.promoCat, '#catalog');
        return;
      }

      const heroDot = target.closest('#hero-dots button');
      if (heroDot) {
        goHero(Number(heroDot.dataset.slide));
        startHeroAuto();
        return;
      }

      const promoDot = target.closest('#promo-dots button');
      if (promoDot) {
        goPromo(Number(promoDot.dataset.promoDot));
        startPromoAuto();
        return;
      }

      const addCartBtn = target.closest('[data-add-cart]');
      if (addCartBtn) {
        addToCart(Number(addCartBtn.dataset.addCart), 1);
        return;
      }

      const wishBtn = target.closest('[data-toggle-wish]');
      if (wishBtn) {
        toggleWishlist(Number(wishBtn.dataset.toggleWish));
        return;
      }

      const quickViewTrigger = target.closest('[data-quick-view]');
      if (quickViewTrigger) {
        openProductModal(Number(quickViewTrigger.dataset.quickView));
        return;
      }

      const pageBtn = target.closest('[data-page]');
      if (pageBtn) {
        state.page = Number(pageBtn.dataset.page);
        renderCatalog();
        $('#catalog').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      const inc = target.closest('[data-cart-inc]');
      if (inc) {
        const item = state.cart.find((c) => c.id === Number(inc.dataset.cartInc));
        if (item) {
          item.qty += 1;
          persist();
          renderCart();
        }
        return;
      }

      const dec = target.closest('[data-cart-dec]');
      if (dec) {
        const id = Number(dec.dataset.cartDec);
        const idx = state.cart.findIndex((c) => c.id === id);
        if (idx > -1) {
          state.cart[idx].qty -= 1;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
          persist();
          renderCart();
        }
        return;
      }

      const del = target.closest('[data-cart-del]');
      if (del) {
        state.cart = state.cart.filter((c) => c.id !== Number(del.dataset.cartDel));
        persist();
        renderCart();
        showToast(t('toast.removedCart'));
        return;
      }

      const moveBtn = target.closest('[data-wish-to-cart]');
      if (moveBtn) {
        const id = Number(moveBtn.dataset.wishToCart);
        addToCart(id, 1);
        return;
      }

      const faqQ = target.closest('.faq-question');
      if (faqQ) {
        faqQ.closest('.faq-item').classList.toggle('open');
        return;
      }

      if (target.id === 'modal-qty-inc') {
        state.modalQty += 1;
        $('#modal-qty-val').textContent = state.modalQty;
      } else if (target.id === 'modal-qty-dec') {
        state.modalQty = Math.max(1, state.modalQty - 1);
        $('#modal-qty-val').textContent = state.modalQty;
      } else if (target.id === 'modal-add-cart' && state.modalProductId) {
        addToCart(state.modalProductId, state.modalQty);
      }
    });

    // Header & Drawer Controls
    $('#hero-prev').addEventListener('click', () => { goHero(state.heroIndex - 1); startHeroAuto(); });
    $('#hero-next').addEventListener('click', () => { goHero(state.heroIndex + 1); startHeroAuto(); });
    $('#promo-prev').addEventListener('click', () => { goPromo(state.promoIndex - 1); startPromoAuto(); });
    $('#promo-next').addEventListener('click', () => { goPromo(state.promoIndex + 1); startPromoAuto(); });

    // Touch swipe on Hero Carousel
    let touchStartX = 0;
    $('#hero-carousel').addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    $('#hero-carousel').addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) {
        goHero(dx < 0 ? state.heroIndex + 1 : state.heroIndex - 1);
        startHeroAuto();
      }
    }, { passive: true });

    $('#theme-toggle-btn').addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      applyTheme();
      persist();
    });

    $('#search-toggle-btn').addEventListener('click', () => {
      const bar = $('#header-search-bar');
      bar.hidden = !bar.hidden;
      if (!bar.hidden) $('#header-search-input').focus();
    });
    $('#header-search-close').addEventListener('click', () => { $('#header-search-bar').hidden = true; });

    const syncSearch = (val) => {
      state.search = val;
      $('#catalog-search').value = val;
      $('#header-search-input').value = val;
      state.page = 1;
      renderCatalog();
    };
    $('#catalog-search').addEventListener('input', (e) => syncSearch(e.target.value));
    $('#header-search-input').addEventListener('input', (e) => {
      syncSearch(e.target.value);
      setRouteView(false);
    });
    $('#header-search-clear').addEventListener('click', () => syncSearch(''));

    $('#filter-new-btn').addEventListener('click', () => { state.onlyNew = !state.onlyNew; state.page = 1; renderCatalog(); });
    $('#filter-sale-btn').addEventListener('click', () => { state.onlySale = !state.onlySale; state.page = 1; renderCatalog(); });
    $('#catalog-sort').addEventListener('change', (e) => { state.sort = e.target.value; state.page = 1; renderCatalog(); });
    $('#price-range-select').addEventListener('change', (e) => { state.priceRange = e.target.value; state.page = 1; renderCatalog(); });

    const resetFilters = () => {
      state.category = 'all';
      state.search = '';
      state.priceRange = 'all';
      state.onlyNew = false;
      state.onlySale = false;
      state.sort = 'featured';
      state.page = 1;
      $('#catalog-search').value = '';
      $('#header-search-input').value = '';
      $('#catalog-sort').value = 'featured';
      $('#price-range-select').value = 'all';
      renderCatalog();
    };
    $('#reset-filters-btn').addEventListener('click', resetFilters);
    $('#empty-reset-btn').addEventListener('click', resetFilters);

    $('#toggle-show-all-btn').addEventListener('click', () => {
      state.showAll = !state.showAll;
      state.page = 1;
      applyTranslations();
      renderCatalog();
    });

    $('#countdown-shop-btn').addEventListener('click', () => selectCategoryAndScroll('sale', '#catalog'));

    // Drawers & Modals
    $('#cart-open-btn').addEventListener('click', () => openDrawer('cart'));
    $('#wishlist-open-btn').addEventListener('click', () => openDrawer('wishlist'));
    $('#hamburger-btn').addEventListener('click', () => openDrawer('mobile'));
    $('#cart-close-btn').addEventListener('click', closeAllOverlays);
    $('#wishlist-close-btn').addEventListener('click', closeAllOverlays);
    $('#mobile-nav-close').addEventListener('click', closeAllOverlays);
    $('#cart-backdrop').addEventListener('click', closeAllOverlays);
    $('#wishlist-backdrop').addEventListener('click', closeAllOverlays);
    $('#mobile-nav-backdrop').addEventListener('click', closeAllOverlays);
    $('#modal-close-btn').addEventListener('click', closeAllOverlays);
    $('#product-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'product-modal-backdrop') closeAllOverlays();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    $('#cart-empty-shop-btn').addEventListener('click', () => {
      closeAllOverlays();
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    });

    $('#cart-clear-btn').addEventListener('click', () => {
      state.cart = [];
      persist();
      renderCart();
      showToast(t('toast.clearedCart'));
    });

    $('#wishlist-clear-btn').addEventListener('click', () => {
      state.wishlist = [];
      persist();
      renderWishlist();
      renderLimitedShowcase();
      renderCatalog();
      showToast(t('toast.clearedWish'));
    });

    $('#cart-checkout-btn').addEventListener('click', () => {
      const form = $('#checkout-demo-form');
      form.hidden = !form.hidden;
    });

    $('#checkout-demo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!$('#checkout-name').value.trim() || !$('#checkout-phone').value.trim()) {
        showToast(t('toast.invalidForm'));
        return;
      }
      state.cart = [];
      persist();
      renderCart();
      e.target.reset();
      e.target.hidden = true;
      closeAllOverlays();
      showToast(t('toast.demoOrder'));
    });

    // Contact & Newsletter Demo Forms
    $('#contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!e.target.checkValidity()) {
        showToast(t('toast.invalidForm'));
        return;
      }
      e.target.reset();
      showToast(t('toast.contactSent'));
    });

    $('#newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#newsletter-email');
      if (!email.checkValidity() || !email.value.trim()) {
        showToast(t('toast.invalidForm'));
        return;
      }
      e.target.reset();
      showToast(t('toast.subscribed'));
    });

    // Mobile Nav Links & 404 Route
    $$('.mobile-link[data-nav], .nav-link[data-nav]').forEach((link) => {
      link.addEventListener('click', () => {
        setRouteView(false);
        closeAllOverlays();
      });
    });

    $('#logo-home-link').addEventListener('click', () => setRouteView(false));
    $('#demo-404-link').addEventListener('click', (e) => {
      e.preventDefault();
      window.location.hash = '#404';
      setRouteView(true);
    });
    $('#not-found-home-btn').addEventListener('click', () => {
      window.location.hash = '#home';
      setRouteView(false);
    });
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#404') setRouteView(true);
    });

    // Scroll Header & Back-to-Top
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      $('#site-header').classList.toggle('scrolled', y > 24);
      $('#back-to-top').classList.toggle('visible', y > 420);
    }, { passive: true });

    $('#back-to-top').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  // --------------------------------------------------------------------------
  // 13. Scroll Reveal & Boot
  // --------------------------------------------------------------------------
  const initScrollReveal = () => {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
  };

  const init = () => {
    applyTheme();
    applyTranslations();
    renderHeroCarousel();
    renderPromoCarousel();
    renderLimitedShowcase();
    renderCatalog();
    renderCart();
    renderWishlist();
    renderFAQ();
    initCountdown();
    bindEvents();
    startHeroAuto();
    startPromoAuto();
    initScrollReveal();

    if (window.location.hash === '#404') setRouteView(true);

    const loader = $('#page-loader');
    setTimeout(() => loader.classList.add('hidden'), 320);
  };

  document.addEventListener('DOMContentLoaded', init);
})();
