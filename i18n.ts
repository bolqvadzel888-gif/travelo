export type LangCode = 'en' | 'ka' | 'ru' | 'ar' | 'tr' | 'de';

export const LANGUAGES: { code: LangCode; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'ka', label: 'ქართული', dir: 'ltr' },
  { code: 'ru', label: 'Русский', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'tr', label: 'Türkçe', dir: 'ltr' },
  { code: 'de', label: 'Deutsch', dir: 'ltr' },
];

type Dict = Record<string, Record<LangCode, string>>;

const dict: Dict = {
  nav_home: { en: 'Home', ka: 'მთავარი', ru: 'Главная', ar: 'الرئيسية', tr: 'Ana Sayfa', de: 'Startseite' },
  nav_fleet: { en: 'Our Fleet', ka: 'ავტოპარკი', ru: 'Автопарк', ar: 'أسطولنا', tr: 'Araç Filomuz', de: 'Fuhrpark' },
  nav_transfers: { en: 'Transfers', ka: 'ტრანსფერები', ru: 'Трансферы', ar: 'النقل', tr: 'Transferler', de: 'Transfers' },
  nav_experiences: { en: 'Experiences', ka: 'გამოცდილებები', ru: 'Впечатления', ar: 'التجارب', tr: 'Deneyimler', de: 'Erlebnisse' },
  nav_contact: { en: 'Contact', ka: 'კონტაქტი', ru: 'Контакты', ar: 'اتصل بنا', tr: 'İletişim', de: 'Kontakt' },
  nav_signin: { en: 'Sign In', ka: 'შესვლა', ru: 'Войти', ar: 'تسجيل الدخول', tr: 'Giriş', de: 'Anmelden' },
  nav_dashboard: { en: 'Dashboard', ka: 'პანელი', ru: 'Панель', ar: 'لوحة التحكم', tr: 'Panel', de: 'Dashboard' },

  hero_tagline: { en: 'Your Journey Starts Here', ka: 'თქვენი მოგზაურობა იწყება აქ', ru: 'Ваше путешествие начинается здесь', ar: 'رحلتك تبدأ من هنا', tr: 'Yolculuğunuz Burada Başlıyor', de: 'Ihre Reise beginnt hier' },
  hero_title_1: { en: 'Premium Car Rental', ka: 'პრემიუმ ავტოგაქირავება', ru: 'Премиум аренда авто', ar: 'تأجير سيارات فاخرة', tr: 'Premium Araç Kiralama', de: 'Premium Mietwagen' },
  hero_title_2: { en: 'in Georgia', ka: 'საქართველოში', ru: 'в Грузии', ar: 'في جورجيا', tr: 'Gürcistan’da', de: 'in Georgien' },
  hero_subtitle: { en: 'Cars, airport transfers and unforgettable experiences — one trusted partner for your entire journey.', ka: 'ავტომობილები, აეროპორტის ტრანსფერები და დაუვიწყგარი გამოცდილებები — ერთი სანდო პარტნიორი თქვენი მოგზაურობისთვის.', ru: 'Автомобили, трансферы в аэропорт и незабываемые впечатления — один надёжный партнёр для всего вашего путешествия.', ar: 'سيارات، خدمات نقل المطار وتجارب لا تُنسى — شريك موثوق لكل رحلة.', tr: 'Araçlar, havalimanı transferleri ve unutulmaz deneyimler — yolculuğunuz için tek güvenilir partner.', de: 'Autos, Flughafentransfers und unvergessliche Erlebnisse — ein verlässlicher Partner für Ihre gesamte Reise.' },
  hero_cta: { en: 'Browse Our Fleet', ka: 'ნახეთ ავტოპარკი', ru: 'Смотреть автопарк', ar: 'تصفح أسطولنا', tr: 'Filomuzu İnceleyin', de: 'Fuhrpark ansehen' },
  hero_cta_2: { en: 'Airport Transfer', ka: 'აეროპორტის ტრანსფერი', ru: 'Трансфер из аэропорта', ar: 'نقل المطار', tr: 'Havalimanı Transferi', de: 'Flughafentransfer' },

  services_title: { en: 'Our Services', ka: 'ჩვენი სერვისები', ru: 'Наши услуги', ar: 'خدماتنا', tr: 'Hizmetlerimiz', de: 'Unsere Leistungen' },
  services_cars: { en: 'Cars', ka: 'ავტომობილები', ru: 'Автомобили', ar: 'سيارات', tr: 'Araçlar', de: 'Autos' },
  services_cars_desc: { en: 'A curated fleet of economy, SUV and premium vehicles, fully insured and delivered anywhere in Georgia.', ka: 'სრული ავტოპარკი: ეკონომი, SUV და პრემიუმ ავტომობილები, დაზღვეული და მიყვანილი საქართველოს ნებისმიერ წერტილამდე.', ru: 'Подобранный автопарк: эконом, внедорожники и премиум-класс, полностью застрахованы и доставка по всей Грузии.', ar: 'أسطول مختار بعناية: سيارات اقتصادية ودفع رباعي وفاخرة، مؤمنة بالكامل وتُسلَّم في أي مكان في جورجيا.', tr: 'Özenle seçilmiş filo: ekonomik, SUV ve premium araçlar, tam sigortalı ve Gürcistan’ın her yerine teslim.', de: 'Kuratierte Flotte: Economy, SUV und Premiumfahrzeuge, voll versichert und überall in Georgien geliefert.' },
  services_transfers: { en: 'Transfers', ka: 'ტრანსფერები', ru: 'Трансферы', ar: 'خدمات النقل', tr: 'Transferler', de: 'Transfers' },
  services_transfers_desc: { en: 'Reliable airport pickups and intercity transfers with professional drivers, fixed prices and flight tracking.', ka: 'საიმედო აეროპორტის მიღება-მისასვლელები და ქალაქთაშორისი ტრანსფერები პროფესიონალი მძღოლებით.', ru: 'Надежные встречи в аэропорту и междугородние трансферы с профессиональными водителями и фиксированными ценами.', ar: 'استقبال موثوق من المطار ورحلات بين المدن مع سائقين محترفين وأسعار ثابتة ومتابعة الرحلات.', tr: 'Güvenilir havalimanı karşılamalar ve şehirler arası transferler, profesyonel şoförler ve sabit fiyatlarla.', de: 'Zuverlässige Flughafenabholungen und Ferntransfers mit professionellen Fahrern und Festpreisen.' },
  services_experiences: { en: 'Experiences', ka: 'გამოცდილებები', ru: 'Впечатления', ar: 'التجارب', tr: 'Deneyimler', de: 'Erlebnisse' },
  services_experiences_desc: { en: 'Private driver tours through the Caucasus, wine country day trips and custom travel itineraries.', ka: 'პირადი მძღოლით ტურები კავკასიონზე, ღვინის რეგიონის დღის ტურები და ინდივიდუალური მარშრუტები.', ru: 'Туры с личным водителем по Кавказу, однодневные поездки в винодельческие регионы и индивидуальные маршруты.', ar: 'جولات بسائق خاص عبر القوقاز ورحلات يومية إلى مناطق النبيذ وبرامج سفر مخصصة.', tr: 'Kafkasya’da özel şoförlü turlar, şarap bölgesi günübirlik geziler ve özel seyahat programları.', de: 'Private Fahrer-Touren durch den Kaukasus, Tagesausflüge ins Weinland und individuelle Reiserouten.' },

  search_title: { en: 'Find Your Car', ka: 'იპოვეთ თქვენი ავტომობილი', ru: 'Найдите свой автомобиль', ar: 'ابحث عن سيارتك', tr: 'Aracınızı Bulun', de: 'Finden Sie Ihr Auto' },
  search_city: { en: 'Pickup city', ka: 'ავტომობილის აღების ქალაქი', ru: 'Город получения', ar: 'مدينة الاستلام', tr: 'Alış şehri', de: 'Abholstadt' },
  search_type: { en: 'Vehicle type', ka: 'ავტომობილის ტიპი', ru: 'Тип автомобиля', ar: 'نوع السيارة', tr: 'Araç tipi', de: 'Fahrzeugtyp' },
  search_from: { en: 'Pickup date', ka: 'აღების თარიღი', ru: 'Дата получения', ar: 'تاريخ الاستلام', tr: 'Alış tarihi', de: 'Übernahmedatum' },
  search_to: { en: 'Return date', ka: 'დაბრუნების თარიღი', ru: 'Дата возврата', ar: 'تاريخ الإرجاع', tr: 'İade tarihi', de: 'Rückgabedatum' },
  search_button: { en: 'Search Cars', ka: 'ძებნა', ru: 'Найти', ar: 'ابحث', tr: 'Ara', de: 'Suchen' },
  type_any: { en: 'Any type', ka: 'ნებისმიერი', ru: 'Любой тип', ar: 'أي نوع', tr: 'Tümü', de: 'Beliebig' },
  type_sedan: { en: 'Sedan', ka: 'სედანი', ru: 'Седан', ar: 'سيدان', tr: 'Sedan', de: 'Limousine' },
  type_suv: { en: 'SUV', ka: 'ჯიპი', ru: 'Внедорожник', ar: 'دفع رباعي', tr: 'SUV', de: 'SUV' },
  type_van: { en: 'Minivan', ka: 'მინივენი', ru: 'Минивэн', ar: 'حافلة صغيرة', tr: 'Minivan', de: 'Van' },
  type_luxury: { en: 'Luxury', ka: 'პრემიუმი', ru: 'Премиум', ar: 'فاخرة', tr: 'Lüks', de: 'Luxus' },

  fleet_title: { en: 'Our Fleet', ka: 'ავტოპარკი', ru: 'Наш автопарк', ar: 'أسطولنا', tr: 'Filomuz', de: 'Unsere Flotte' },
  fleet_empty: { en: 'No cars match your search. Try different filters.', ka: 'ვერ მოიძებნა შედეგი. სცადეთ სხვა პარამეტრები.', ru: 'Ничего не найдено. Попробуйте другие фильтры.', ar: 'لا توجد نتائج مطابقة. جرّب فلاتر مختلفة.', tr: 'Aramanıza uygun araç bulunamadı. Filtreleri değiştirin.', de: 'Keine Fahrzeuge gefunden. Andere Filter versuchen.' },
  per_day: { en: '/ day', ka: '/ დღე', ru: '/ день', ar: '/ يوم', tr: '/ gün', de: '/ Tag' },
  book_now: { en: 'Book Now', ka: 'დაჯავშნა', ru: 'Забронировать', ar: 'احجز الآن', tr: 'Rezervasyon', de: 'Jetzt buchen' },
  view_details: { en: 'Details', ka: 'დეტალები', ru: 'Подробнее', ar: 'التفاصيل', tr: 'Detaylar', de: 'Details' },

  book_title: { en: 'Booking Request', ka: 'დაჯავშნის მოთხოვნა', ru: 'Заявка на бронирование', ar: 'طلب حجز', tr: 'Rezervasyon Talebi', de: 'Buchungsanfrage' },
  book_name: { en: 'Full name', ka: 'სრული სახელი', ru: 'Ваше имя', ar: 'الاسم الكامل', tr: 'Ad Soyad', de: 'Vollständiger Name' },
  book_email: { en: 'Email', ka: 'ელ. ფოსტა', ru: 'Эл. почта', ar: 'البريد الإلكتروني', tr: 'E-posta', de: 'E-Mail' },
  book_phone: { en: 'Phone / WhatsApp', ka: 'ტელეფონი / WhatsApp', ru: 'Телефон / WhatsApp', ar: 'الهاتف / واتساب', tr: 'Telefon / WhatsApp', de: 'Telefon / WhatsApp' },
  book_service: { en: 'Service type', ka: 'სერვისის ტიპი', ru: 'Тип услуги', ar: 'نوع الخدمة', tr: 'Hizmet türü', de: 'Leistungsart' },
  book_city: { en: 'City', ka: 'ქალაქი', ru: 'Город', ar: 'المدينة', tr: 'Şehir', de: 'Stadt' },
  book_pickup_loc: { en: 'Pickup location', ka: 'აღების ადგილი', ru: 'Место получения', ar: 'مكان الاستلام', tr: 'Alış yeri', de: 'Abholort' },
  book_dropoff_loc: { en: 'Drop-off location', ka: 'დაბრუნების ადგილი', ru: 'Место возврата', ar: 'مكان الإرجاع', tr: 'İade yeri', de: 'Rückgabeort' },
  book_message: { en: 'Message', ka: 'შეტყობინება', ru: 'Сообщение', ar: 'رسالة', tr: 'Mesaj', de: 'Nachricht' },
  book_submit: { en: 'Send Request', ka: 'მოთხოვნის გაგზავნა', ru: 'Отправить заявку', ar: 'إرسال الطلب', tr: 'Talebi Gönder', de: 'Anfrage senden' },
  book_success: { en: 'Your request has been sent. Our team will contact you shortly.', ka: 'თქვენი მოთხოვნა გაგზავნილია. ჩვენი გუნდი მალე დაგიკავშირდებათ.', ru: 'Ваша заявка отправлена. Мы скоро свяжемся с вами.', ar: 'تم إرسال طلبك. سنتواصل معك قريباً.', tr: 'Talebiniz gönderildi. Ekibimiz kısa süre içinde sizinle iletişime geçecek.', de: 'Ihre Anfrage wurde gesendet. Unser Team meldet sich in Kürze.' },
  book_error: { en: 'Something went wrong. Please try again.', ka: 'რაღაც შეცდა. გთხოვთ სცადოთ ხელახლა.', ru: 'Что-то пошло не так. Попробуйте ещё раз.', ar: 'حدث خطأ. حاول مرة أخرى.', tr: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.', de: 'Etwas ist schiefgelaufen. Bitte erneut versuchen.' },
  service_car_rental: { en: 'Car rental', ka: 'ავტოგაქირავება', ru: 'Аренда авто', ar: 'تأجير سيارات', tr: 'Araç kiralama', de: 'Mietwagen' },
  service_transfer: { en: 'Airport transfer / Private driver', ka: 'აეროპორტის ტრანსფერი / პირადი მძღოლი', ru: 'Трансфер / Личный водитель', ar: 'نقل المطار / سائق خاص', tr: 'Havalimanı transferi / Özel şoför', de: 'Flughafentransfer / Privater Fahrer' },
  service_experience: { en: 'Experience / Tour', ka: 'გამოცდილება / ტური', ru: 'Впечатления / Тур', ar: 'تجربة / جولة', tr: 'Deneyim / Tur', de: 'Erlebnis / Tour' },

  transfers_title: { en: 'Airport Transfers & Private Driver', ka: 'აეროპორტის ტრანსფერები და პირადი მძღოლი', ru: 'Трансферы и личный водитель', ar: 'نقل المطار والسائق الخاص', tr: 'Havalimanı Transferi ve Özel Şoför', de: 'Flughafentransfer & Privater Fahrer' },
  transfers_subtitle: { en: 'Meet your driver at arrivals, sit back and enjoy the ride. Fixed prices, no hidden fees — anywhere in Georgia.', ka: 'შეხვდით თქვენს მძღოლს აეროპორტში და დატკბით მოგზაურობით. ფიქსირებული ფასები, დამალული გადასახადების გარეშე.', ru: 'Встретьте своего водителя в зале прилёта и наслаждайтесь поездкой. Фиксированные цены без скрытых платежей.', ar: 'التقِ سائقك في صالة الوصول واستمتع بالرحلة. أسعار ثابتة بلا رسوم خفية — في أي مكان في جورجيا.', tr: 'Şoförünüzle varış salonunda buluşun, arkanıza yaslanın. Sabit fiyat, gizli ücret yok.', de: 'Treffen Sie Ihren Fahrer in der Ankunftshalle und lehnen Sie sich zurück. Festpreise ohne versteckte Gebühren.' },
  transfers_route_1: { en: 'Tbilisi Airport → City Center', ka: 'თბილისის აეროპორტი → ცენტრი', ru: 'Аэропорт Тбилиси → Центр', ar: 'مطار تبليسي → وسط المدينة', tr: 'Tiflis Havalimanı → Merkez', de: 'Flughafen Tiflis → Zentrum' },
  transfers_route_2: { en: 'Kutaisi Airport → Tbilisi', ka: 'ქუთაისის აეროპორტი → თბილისი', ru: 'Аэропорт Кутаиси → Тбилиси', ar: 'مطار كوتايسي → تبليسي', tr: 'Kutaisi Havalimanı → Tiflis', de: 'Flughafen Kutaissi → Tiflis' },
  transfers_route_3: { en: 'Tbilisi → Batumi', ka: 'თბილისი → ბათუმი', ru: 'Тбилиси → Батуми', ar: 'تبليسي → باتومي', tr: 'Tiflis → Batum', de: 'Tiflis → Batumi' },
  transfers_route_4: { en: 'Tbilisi → Gudauri (Ski Resort)', ka: 'თბილისი → გუდაური', ru: 'Тбилиси → Гудаури', ar: 'تبليسي → غوداوري', tr: 'Tiflis → Gudauri', de: 'Tiflis → Gudauri' },
  transfers_price_label: { en: 'from', ka: 'დან', ru: 'от', ar: 'من', tr: 'başlangıç', de: 'ab' },
  transfers_book: { en: 'Book This Transfer', ka: 'ტრანსფერის დაჯავშნა', ru: 'Забронировать трансфер', ar: 'احجز هذا النقل', tr: 'Transferi Ayırt', de: 'Transfer buchen' },
  transfers_features: { en: 'Flight tracking', ka: 'რეისის მონიტორინგი', ru: 'Отслеживание рейса', ar: 'متابعة الرحلة', tr: 'Uçuş takibi', de: 'Flugüberwachung' },
  transfers_features_2: { en: 'English-speaking drivers', ka: 'ინგლისურენოვანი მძღოლები', ru: 'Водители говорят по-английски', ar: 'سائقون يتحدثون الإنجليزية', tr: 'İngilizce konuşan şoförler', de: 'Englischsprachige Fahrer' },
  transfers_features_3: { en: 'Free waiting time (60 min)', ka: 'უფასო მოლოდინი (60 წთ)', ru: 'Бесплатное ожидание (60 мин)', ar: 'انتظار مجاني (60 دقيقة)', tr: 'Ücretsiz bekleme (60 dk)', de: 'Kostenlose Wartezeit (60 Min)' },

  exp_title: { en: 'Experiences & Private Tours', ka: 'გამოცდილებები და პირადი ტურები', ru: 'Впечатления и частные туры', ar: 'التجارب والجولات الخاصة', tr: 'Deneyimler ve Özel Turlar', de: 'Erlebnisse & Private Touren' },
  exp_subtitle: { en: 'Explore Georgia with a private driver: mountains, wine regions, ancient towns and hidden gems.', ka: 'აღმოაჩინეთ საქართველო პირადი მძღოლით: მთები, ღვინის რეგიონები, უძველესი ქალაქები.', ru: 'Откройте Грузию с личным водителем: горы, винодельческие регионы, древние города.', ar: 'اكتشف جورجيا مع سائق خاص: الجبال ومناطق النبيذ والمدن القديمة.', tr: 'Gürcistan’ı özel şoförle keşfedin: dağlar, şarap bölgeleri, antik kasabalar.', de: 'Entdecken Sie Georgien mit privatem Fahrer: Berge, Weinregionen, alte Städte.' },
  exp_tour_1: { en: 'Kazbegi & Georgian Military Road', ka: 'ყაზბეგი და სამხედრო გზა', ru: 'Казбеги и Военно-Грузинская дорога', ar: 'كازبيغي وطريق جورجيا العسكري', tr: 'Kazbegi ve Gürcistan Askeri Yolu', de: 'Kasbegi & Georgische Heerstraße' },
  exp_tour_2: { en: 'Kakheti Wine Region Day Trip', ka: 'კახეთის ღვინის რეგიონი', ru: 'Кахетия — день в винодельческом крае', ar: 'رحلة يومية إلى منطقة كاخيتي للنبيذ', tr: 'Kaheti Şarap Bölgesi Günü', de: 'Tagesausflug Weinregion Kachetien' },
  exp_tour_3: { en: 'Mtskheta, Jvari & Uplistsikhe', ka: 'მცხეთა, ჯვარი და უფლისციხე', ru: 'Мцхета, Джвари и Уплисцихе', ar: 'متسخيتا وجفاري وأوبليستسيخي', tr: 'Msheta, Cvari ve Uplistsihe', de: 'Mzcheta, Dschwari & Uplisziche' },
  exp_duration: { en: 'Full day', ka: 'მთელი დღე', ru: 'Полный день', ar: 'يوم كامل', tr: 'Tam gün', de: 'Ganztägig' },

  contact_title: { en: 'Contact Us', ka: 'დაგვიკავშირდით', ru: 'Свяжитесь с нами', ar: 'اتصل بنا', tr: 'Bize Ulaşın', de: 'Kontakt' },
  contact_subtitle: { en: 'Our team is available 24/7 to plan your perfect trip through Georgia.', ka: 'ჩვენი გუნდი 24/7 გიმზადებთ თქვენი საუკეთესო მოგზაურობისთვის.', ru: 'Наша команда доступна 24/7, чтобы спланировать ваше идеальное путешествие по Грузии.', ar: 'فريقنا متاح على مدار الساعة لتخطيط رحلتك المثالية في جورجيا.', tr: 'Ekibimiz 7/24, Gürcistan’daki mükemmel seyahatinizi planlamaya hazır.', de: 'Unser Team ist rund um die Uhr für Ihre perfekte Reise durch Georgien da.' },

  footer_rights: { en: 'All rights reserved.', ka: 'ყველა უფლება დაცულია.', ru: 'Все права защищены.', ar: 'جميع الحقوق محفوظة.', tr: 'Tüm hakları saklıdır.', de: 'Alle Rechte vorbehalten.' },
  footer_admin: { en: 'Staff Login', ka: 'თანამშრომლის შესვლა', ru: 'Вход для сотрудников', ar: 'دخول الموظفين', tr: 'Personel Girişi', de: 'Mitarbeiter-Login' },
  city_tbilisi: { en: 'Tbilisi', ka: 'თბილისი', ru: 'Тбилиси', ar: 'تبليسي', tr: 'Tiflis', de: 'Tiflis' },
  city_batumi: { en: 'Batumi', ka: 'ბათუმი', ru: 'Батуми', ar: 'باتومي', tr: 'Batum', de: 'Batumi' },
  city_kutaisi: { en: 'Kutaisi', ka: 'ქუთაისი', ru: 'Кутаиси', ar: 'كوتايسي', tr: 'Kutaisi', de: 'Kutaissi' },
  city_mestia: { en: 'Mestia', ka: 'მესტია', ru: 'Местия', ar: 'مستيا', tr: 'Mestia', de: 'Mestia' },
  seats_label: { en: 'seats', ka: 'ადგილი', ru: 'мест', ar: 'مقاعد', tr: 'kişi', de: 'Sitze' },
};

const dict2: Dict = {
  // ---- shared dashboard / actions ----
  dash_title: { en: 'Admin Dashboard', ka: 'ადმინის პანელი', ru: 'Панель администратора', ar: 'لوحة تحكم الأدمن', tr: 'Yönetici Paneli', de: 'Admin-Dashboard' },
  tab_bookings: { en: 'Booking Requests', ka: 'დაჯავშნის მოთხოვნები', ru: 'Заявки на бронирование', ar: 'طلبات الحجز', tr: 'Rezervasyon Talepleri', de: 'Buchungsanfragen' },
  tab_cars: { en: 'Cars', ka: 'ავტომობილები', ru: 'Автомобили', ar: 'السيارات', tr: 'Araçlar', de: 'Fahrzeuge' },
  tab_owners: { en: 'Owner Accounts', ka: 'მფლობელის ანგარიშები', ru: 'Аккаунты владельцев', ar: 'حسابات المالك', tr: 'Sahip Hesapları', de: 'Besitzer-Konten' },
  tab_settings: { en: 'Site Contact', ka: 'საიტის კონტაქტი', ru: 'Контакты сайта', ar: 'بيانات التواصل', tr: 'Site İletişimi', de: 'Website-Kontakt' },
  approve: { en: 'Approve', ka: 'დადასტურება', ru: 'Одобрить', ar: 'موافقة', tr: 'Onayla', de: 'Genehmigen' },
  reject: { en: 'Reject', ka: 'უარყოფა', ru: 'Отклонить', ar: 'رفض', tr: 'Reddet', de: 'Ablehnen' },
  edit: { en: 'Edit', ka: 'რედაქტირება', ru: 'Изменить', ar: 'تعديل', tr: 'Düzenle', de: 'Bearbeiten' },
  delete: { en: 'Delete', ka: 'წაშლა', ru: 'Удалить', ar: 'حذف', tr: 'Sil', de: 'Löschen' },
  save: { en: 'Save', ka: 'შენახვა', ru: 'Сохранить', ar: 'حفظ', tr: 'Kaydet', de: 'Speichern' },
  cancel: { en: 'Cancel', ka: 'გაუქმება', ru: 'Отмена', ar: 'إلغاء', tr: 'İptal', de: 'Abbrechen' },
  password_label: { en: 'Password', ka: 'პაროლი', ru: 'Пароль', ar: 'كلمة المرور', tr: 'Şifre', de: 'Passwort' },
  saved_msg: { en: 'Contact details saved.', ka: 'საკონტაქტო ინფორმაცია შენახულია.', ru: 'Контактные данные сохранены.', ar: 'تم حفظ بيانات التواصل.', tr: 'İletişim bilgileri kaydedildi.', de: 'Kontaktdaten gespeichert.' },

  // ---- car editor ----
  add_car: { en: 'Add New Car', ka: 'ახალი ავტომობილი', ru: 'Добавить автомобиль', ar: 'إضافة سيارة جديدة', tr: 'Yeni Araç Ekle', de: 'Neues Fahrzeug' },
  edit_car: { en: 'Edit Car', ka: 'ავტომობილის რედაქტირება', ru: 'Изменить автомобиль', ar: 'تعديل السيارة', tr: 'Aracı Düzenle', de: 'Fahrzeug bearbeiten' },
  photos_label: { en: 'Photos', ka: 'ფოტოები', ru: 'Фотографии', ar: 'الصور', tr: 'Fotoğraflar', de: 'Fotos' },
  upload_photos: { en: 'Click to upload photos', ka: 'დააჭირეთ ფოტოების ასარჩევად', ru: 'Нажмите, чтобы загрузить фото', ar: 'اضغط لتحميل الصور', tr: 'Fotoğraf yüklemek için tıklayın', de: 'Klicken, um Fotos hochzuladen' },
  uploading: { en: 'Uploading...', ka: 'ატვირთვა...', ru: 'Загрузка...', ar: 'جارٍ التحميل...', tr: 'Yükleniyor...', de: 'Wird hochgeladen...' },
  transmission_label: { en: 'Transmission', ka: 'ტრანსმისია', ru: 'Коробка передач', ar: 'ناقل الحركة', tr: 'Şanzıman', de: 'Getriebe' },
  price_per_day_label: { en: 'Price per day (USD)', ka: 'ფასი დღეში (აშშ დოლარი)', ru: 'Цена за день (USD)', ar: 'السعر اليومي (دولار)', tr: 'Günlük fiyat (USD)', de: 'Preis pro Tag (USD)' },

  // ---- admin specifics ----
  no_bookings: { en: 'No booking requests yet.', ka: 'ჯერ არ არის მოთხოვნები.', ru: 'Заявок пока нет.', ar: 'لا توجد طلبات بعد.', tr: 'Henüz talep yok.', de: 'Noch keine Buchungsanfragen.' },
  create_owner: { en: 'Create Owner Account', ka: 'მფლობელის ანგარიშის შექმნა', ru: 'Создать аккаунт владельца', ar: 'إنشاء حساب مالك', tr: 'Sahip Hesabı Oluştur', de: 'Besitzer-Konto erstellen' },
  create_owner_note: { en: 'Owner accounts are created here only — there is no public registration.', ka: 'მფლობელის ანგარიშები იქმნება მხოლოდ აქ — საჯარო რეგისტრაცია არ არსებობს.', ru: 'Аккаунты владельцев создаются только здесь — публичной регистрации нет.', ar: 'تُنشأ حسابات المالك هنا فقط — لا يوجد تسجيل عام.', tr: 'Sahip hesapları yalnızca burada oluşturulur — herkese açık kayıt yoktur.', de: 'Besitzer-Konten werden nur hier erstellt — keine öffentliche Registrierung.' },
  staff_accounts: { en: 'Existing Staff Accounts', ka: 'არსებული ანგარიშები', ru: 'Существующие аккаунты', ar: 'الحسابات الحالية', tr: 'Mevcut Hesaplar', de: 'Vorhandene Konten' },
  no_owners: { en: 'No owner accounts yet.', ka: 'ჯერ არ არის ანგარიშები.', ru: 'Пока нет аккаунтов.', ar: 'لا توجد حسابات بعد.', tr: 'Henüz hesap yok.', de: 'Noch keine Besitzer-Konten.' },
  owner_created: { en: 'Owner account created.', ka: 'მფლობელის ანგარიში შეიქმნა.', ru: 'Аккаунт владельца создан.', ar: 'تم إنشاء حساب المالك.', tr: 'Sahip hesabı oluşturuldu.', de: 'Besitzer-Konto erstellt.' },
  contact_admin_title: { en: 'Contact Details Shown on the Site', ka: 'საიტზე ნაჩვენები საკონტაქტო ინფორმაცია', ru: 'Контактные данные на сайте', ar: 'بيانات التواصل المعروضة على الموقع', tr: 'Sitede görünen iletişim bilgileri', de: 'Kontaktdaten auf der Website' },

  // ---- owner ----
  my_cars: { en: 'My Cars', ka: 'ჩემი ავტომობილები', ru: 'Мои автомобили', ar: 'سياراتي', tr: 'Araçlarım', de: 'Meine Fahrzeuge' },
  no_cars_owner: { en: 'You have no cars yet. Add your first car to get started.', ka: 'ჯერ ავტომობილი არ გაქვთ. დაამატეთ პირველი ავტომობილი.', ru: 'У вас пока нет автомобилей. Добавьте первый.', ar: 'ليس لديك سيارات بعد. أضف سيارتك الأولى.', tr: 'Henüz aracınız yok. İlk aracınızı ekleyin.', de: 'Sie haben noch keine Fahrzeuge. Fügen Sie das erste hinzu.' },
  approval_note: { en: 'New and edited cars are shown publicly after admin approval.', ka: 'ახალი და რედაქტირებული ავტომობილები ქვეყნდება ადმინის დადასტურების შემდეგ.', ru: 'Новые и изменённые автомобили публикуются после одобрения администратором.', ar: 'تُعرض السيارات الجديدة والمعدَّلة بعد موافقة الأدمن.', tr: 'Yeni ve düzenlenen araçlar yönetici onayından sonra yayınlanır.', de: 'Neue und bearbeitete Fahrzeuge werden nach Freigabe veröffentlicht.' },

  // ---- customer ----
  my_bookings: { en: 'My Bookings', ka: 'ჩემი დაჯავშნები', ru: 'Мои бронирования', ar: 'حجوزاتي', tr: 'Rezervasyonlarım', de: 'Meine Buchungen' },
  no_my_bookings: { en: 'You have no booking requests yet.', ka: 'ჯერ არ გაქვთ დაჯავშნის მოთხოვნები.', ru: 'У вас пока нет заявок.', ar: 'ليس لديك طلبات حجز بعد.', tr: 'Henüz rezervasyon talebiniz yok.', de: 'Sie haben noch keine Buchungsanfragen.' },

  // ---- sign in ----
  register: { en: 'Register', ka: 'რეგისტრაცია', ru: 'Регистрация', ar: 'تسجيل', tr: 'Kayıt', de: 'Registrieren' },
  create_account: { en: 'Create Account', ka: 'ანგარიშის შექმნა', ru: 'Создать аккаунт', ar: 'إنشاء حساب', tr: 'Hesap Oluştur', de: 'Konto erstellen' },
  customer_register_title: { en: 'Create Customer Account', ka: 'მომხმარებლის ანგარიშის შექმნა', ru: 'Создать аккаунт клиента', ar: 'إنشاء حساب عميل', tr: 'Müşteri Hesabı Oluştur', de: 'Kundenkonto erstellen' },
  account_created: { en: 'Account created. You can sign in now.', ka: 'ანგარიში შეიქმნა. ახლა შეგიძლიათ შესვლა.', ru: 'Аккаунт создан. Теперь войдите.', ar: 'تم إنشاء الحساب. يمكنك تسجيل الدخول الآن.', tr: 'Hesap oluşturuldu. Şimdi giriş yapabilirsiniz.', de: 'Konto erstellt. Sie können sich jetzt anmelden.' },
  owner_note: { en: 'Owner accounts are created by the TRAVELO administrator only.', ka: 'მფლობელის ანგარიშებს ქმნის მხოლოდ TRAVELO-ს ადმინისტრატორი.', ru: 'Аккаунты владельцев создаёт только администратор TRAVELO.', ar: 'حسابات المالك ينشئها مسؤول TRAVELO فقط.', tr: 'Sahip hesaplarını yalnızca TRAVELO yöneticisi oluşturur.', de: 'Besitzer-Konten werden nur vom TRAVELO-Administrator erstellt.' },

  // ---- car detail ----
  back_to_fleet: { en: 'Back to Fleet', ka: 'ავტოპარკთან დაბრუნება', ru: 'Назад к автопарку', ar: 'العودة إلى الأسطول', tr: 'Filoya Dön', de: 'Zurück zum Fuhrpark' },
  specs: { en: 'Specifications', ka: 'მახასიათებლები', ru: 'Характеристики', ar: 'المواصفات', tr: 'Özellikler', de: 'Technische Daten' },
  car_not_found: { en: 'Car not found.', ka: 'ავტომობილი ვერ მოიძებნა.', ru: 'Автомобиль не найден.', ar: 'السيارة غير موجودة.', tr: 'Araç bulunamadı.', de: 'Fahrzeug nicht gefunden.' },
  make_label: { en: 'Make', ka: 'მარკა', ru: 'Марка', ar: 'الماركة', tr: 'Marka', de: 'Marke' },
  model_label: { en: 'Model', ka: 'მოდელი', ru: 'Модель', ar: 'الطراز', tr: 'Model', de: 'Modell' },
  year_label: { en: 'Year', ka: 'წელი', ru: 'Год', ar: 'السنة', tr: 'Yıl', de: 'Jahr' },
  seats_full: { en: 'Seats', ka: 'ადგილები', ru: 'Мест', ar: 'المقاعد', tr: 'Koltuk', de: 'Sitze' },

  // ---- transfers / experiences / contact ----
  exp_book: { en: 'Book This Tour', ka: 'ტურის დაჯავშნა', ru: 'Забронировать тур', ar: 'احجز هذه الجولة', tr: 'Turu Ayırt', de: 'Tour buchen' },
  contact_call: { en: 'Call us', ka: 'დაგვირეკეთ', ru: 'Позвоните нам', ar: 'اتصل بنا', tr: 'Bizi arayın', de: 'Rufen Sie uns an' },
  contact_hours: { en: 'Available 24/7', ka: '24/7 ხელმისაწვდომი', ru: 'Доступны 24/7', ar: 'متاحون 24/7', tr: '7/24 müsait', de: 'Rund um die Uhr erreichbar' },
  contact_form_title: { en: 'Send a Request', ka: 'მოთხოვნის გაგზავნა', ru: 'Отправить заявку', ar: 'أرسل طلباً', tr: 'Talep Gönder', de: 'Anfrage senden' },
  transfer_with_driver: { en: 'Private car with professional driver', ka: 'პირადი ავტომობილი პროფესიონალ მძღოლთან', ru: 'Автомобиль с профессиональным водителем', ar: 'سيارة خاصة مع سائق محترف', tr: 'Profesyonel şoförlü özel araç', de: 'Privates Auto mit Profi-Fahrer' },
};

export function createT(lang: LangCode) {
  return (key: string): string => {
    const entry = dict[key] ?? dict2[key];
    if (!entry) return key;
    return entry[lang] ?? entry.en;
  };
}

export type TFunc = ReturnType<typeof createT>;
