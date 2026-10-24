/*
  PORTFOLIO MA'LUMOTLARI — saytdagi va CV'dagi barcha matnlar shu faylda.
  Har bir matn uch tilda: { uz: "...", ru: "...", en: "..." }.
  O'zbekcha matnlar yangi lotin alifbosida (ö, ğ, ş, ç) yozilgan.
  Faqat bitta tilda yozilgan oddiy matn hamma tilda bir xil ko'rinadi.

  Loyiha rasmlari: assets/p/ (muqova — kartochkada, rasmlar — bosganda ochiladigan galereyada).
  CV o'zgarsa:  python3 tools/build_cv.py  (PDF'lar assets/cv/ ga yoziladi)
*/
window.PORTFOLIO = {
  "lead": {
    "uz": "Veb-saytlar, mobil ilovalar, Telegram botlar va biznes uçun boşqaruv tizimlarini boşidan oxirigaça yarataman: dizayn, backend, server va qöllab-quvvatlaş.",
    "ru": "Создаю сайты, мобильные приложения, Telegram-боты и системы управления для бизнеса под ключ: дизайн, backend, сервер и поддержка.",
    "en": "I build websites, mobile apps, Telegram bots and business management systems end to end: design, backend, servers and support."
  },
  "rotator": {
    "uz": [
      "veb-saytlar",
      "mobil ilovalar",
      "Telegram botlar",
      "biznes tizimlari"
    ],
    "ru": [
      "сайты",
      "мобильные приложения",
      "Telegram-боты",
      "бизнес-системы"
    ],
    "en": [
      "websites",
      "mobile apps",
      "Telegram bots",
      "business systems"
    ]
  },
  "stats": [
    {
      "value": "Full-stack",
      "label": {
        "uz": "dizayndan servergaça",
        "ru": "от дизайна до сервера",
        "en": "from design to servers"
      }
    },
    {
      "value": {
        "uz": "Veb · Mobil · Bot",
        "ru": "Веб · Мобайл · Бот",
        "en": "Web · Mobile · Bot"
      },
      "label": {
        "uz": "platformalar",
        "ru": "платформы",
        "en": "platforms"
      }
    },
    {
      "value": "24/7",
      "label": {
        "uz": "işlaydigan serverlar",
        "ru": "работающие серверы",
        "en": "servers that never sleep"
      }
    }
  ],
  "about": [
    {
      "uz": "Men Sanjarbek Rahmatov — full-stack dasturçiman. Mijozning ğoyasini olib, uni işlaydigan, foydalaniş qulay va işonçli mahsulotga aylantiraman.",
      "ru": "Я Санжарбек Рахматов — full-stack разработчик. Беру идею клиента и превращаю её в работающий, удобный и надёжный продукт.",
      "en": "I’m Sanjarbek Rahmatov, a full-stack developer. I take a client’s idea and turn it into a working, easy-to-use and reliable product."
    },
    {
      "uz": "Backend’da Python va Django, frontend’da React va TypeScript, mobil ilovalarda Flutter bilan işlayman. Loyihani serverga çiqariş, domen, SSL, zaxira nusxa va Telegram integratsiyalarini ham özim sozlayman.",
      "ru": "В backend работаю с Python и Django, во frontend — с React и TypeScript, мобильные приложения пишу на Flutter. Сам выкладываю проект на сервер, настраиваю домен, SSL, резервные копии и интеграции с Telegram.",
      "en": "On the backend I use Python and Django, on the frontend React and TypeScript, and Flutter for mobile apps. I also deploy projects myself: servers, domains, SSL, backups and Telegram integrations."
    },
    {
      "uz": "Maktabda öqituvçi va direktor örinbosari sifatida işlaganim uçun ta’lim sohasining ehtiyojlarini içidan bilaman — şu tajriba BLOK TEST va FastDrive kabi loyihalarda asqotdi.",
      "ru": "Я работал учителем и заместителем директора в школе, поэтому знаю потребности сферы образования изнутри — этот опыт пригодился в таких проектах, как BLOK TEST и FastDrive.",
      "en": "Having worked as a teacher and deputy principal, I know the needs of education from the inside — experience that shaped projects like BLOK TEST and FastDrive."
    }
  ],
  "skills": [
    {
      "group": "Backend",
      "items": [
        "Python",
        "Django",
        "Django REST Framework",
        "FastAPI",
        "aiogram",
        "PostgreSQL",
        "REST API",
        "Celery",
        "Redis"
      ]
    },
    {
      "group": "Frontend",
      "items": [
        "React",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Vite"
      ]
    },
    {
      "group": {
        "uz": "Mobil",
        "ru": "Мобильная разработка",
        "en": "Mobile"
      },
      "items": [
        "Flutter",
        "Dart",
        "Android",
        "iOS",
        "Telegram Mini App"
      ]
    },
    {
      "group": {
        "uz": "Server va DevOps",
        "ru": "Сервер и DevOps",
        "en": "Servers & DevOps"
      },
      "items": [
        "Docker",
        "Linux",
        "Nginx / Caddy",
        "Cloudflare",
        "Git",
        "GitHub",
        "CI/CD"
      ]
    },
    {
      "group": {
        "uz": "Boşqa",
        "ru": "Другое",
        "en": "Other"
      },
      "items": [
        "Telegram Bot API",
        "OpenCV",
        "PDF / Excel",
        "Playwright",
        "Figma"
      ]
    }
  ],
  "projects": [
    {
      "nom": "BLOK TEST",
      "tur": "tizim",
      "tavsif": {
        "uz": "Maktab va öquv markazlari uçun DTM uslubidagi test platformasi. Har bir öquvçiga şaxsiy test kitobçasi, telefon kamerasi bilan javob varaqasini skanerlaş, avtomatik natija va tahlil, ota-onalarga Telegram bot orqali natija.",
        "ru": "Платформа тестирования в формате ДТМ для школ и учебных центров: персональная тестовая книжка для каждого ученика, сканирование бланков камерой телефона, автоматические результаты и аналитика, результаты родителям через Telegram-бот.",
        "en": "A national-exam-style testing platform for schools and learning centres: a personal test booklet for every student, answer sheets scanned with a phone camera, automatic scoring and analytics, and results sent to parents via a Telegram bot."
      },
      "teglar": {
        "uz": [
          "Test platformasi",
          "Skaner",
          "Tahlil",
          "Telegram bot"
        ],
        "ru": [
          "Тестирование",
          "Сканер",
          "Аналитика",
          "Telegram-бот"
        ],
        "en": [
          "Testing",
          "Scanner",
          "Analytics",
          "Telegram bot"
        ]
      },
      "havolalar": [
        {
          "nom": {
            "uz": "Saytni oçiş",
            "ru": "Открыть сайт",
            "en": "Visit site"
          },
          "url": "https://bloktest.sanjarbekr.uz"
        }
      ],
      "muqova": "assets/p/bloktest-cover.webp",
      "rasmlar": [
        "assets/p/bloktest-1.webp",
        "assets/p/bloktest-2.webp",
        "assets/p/bloktest-3.webp",
        "assets/p/bloktest-4.webp",
        "assets/p/bloktest-5.webp"
      ],
      "rang": "#1b2b66"
    },
    {
      "nom": "FastDrive",
      "tur": "veb",
      "tavsif": {
        "uz": "Avtomaktablar uçun onlayn ta’lim tizimi: öquvçilar imtihon testlarini işlaydi va öquv materiallarini öqiydi. Admin va foydalanuvçi panellari, har bir öquvçining natijasi va faolligi ustidan töliq nazorat.",
        "ru": "Онлайн-система обучения для автошкол: ученики решают экзаменационные тесты и изучают материалы. Панели администратора и ученика, полный контроль результатов и активности каждого ученика.",
        "en": "An online learning system for driving schools: students take exam-style tests and study materials. Admin and student panels with full control over every student’s results and activity."
      },
      "teglar": {
        "uz": [
          "Testlar",
          "Öquv materiallari",
          "Admin panel",
          "3 til"
        ],
        "ru": [
          "Тесты",
          "Учебные материалы",
          "Админ-панель",
          "3 языка"
        ],
        "en": [
          "Tests",
          "Learning materials",
          "Admin panel",
          "3 languages"
        ]
      },
      "havolalar": [
        {
          "nom": {
            "uz": "Saytni oçiş",
            "ru": "Открыть сайт",
            "en": "Visit site"
          },
          "url": "https://avtostar-status.uz/"
        }
      ],
      "muqova": "assets/p/fastdrive-cover.webp",
      "rasmlar": [
        "assets/p/fastdrive-1.webp",
        "assets/p/fastdrive-2.webp"
      ],
      "rang": "#3a2f8f"
    },
    {
      "nom": "UTS Logistic",
      "tur": "mobil",
      "tavsif": {
        "uz": "Xitoydan yuk taşiş xizmati uçun mobil ilova va boşqaruv tizimi. Mijozlar yukini kuzatadi va tölovni ilovada qiladi; kuratorlar uçun alohida bölim bor. Adminlar yuklarni qabul qiladi, kassa va hisobotlarni yuritadi, yuklarni poçta yoki yetkazib beriş xizmati orqali jönatadi.",
        "ru": "Мобильное приложение и система управления для карго-доставки из Китая. Клиенты отслеживают груз и оплачивают в приложении, для кураторов есть отдельный раздел. Администраторы принимают грузы, ведут кассу и отчёты, отправляют посылки почтой или курьерской службой.",
        "en": "A mobile app and management system for cargo delivery from China. Customers track parcels and pay in the app, with a separate section for curators. Admins receive cargo, run the cash desk and reports, and dispatch parcels by post or courier."
      },
      "teglar": {
        "uz": [
          "Android",
          "iOS",
          "Yuk kuzatuvi",
          "Tölovlar",
          "Hisobotlar"
        ],
        "ru": [
          "Android",
          "iOS",
          "Трекинг",
          "Оплата",
          "Отчёты"
        ],
        "en": [
          "Android",
          "iOS",
          "Tracking",
          "Payments",
          "Reports"
        ]
      },
      "havolalar": [
        {
          "nom": {
            "uz": "Sayt",
            "ru": "Сайт",
            "en": "Website"
          },
          "url": "https://utsgroup.uz/"
        },
        {
          "nom": "Google Play",
          "url": "https://play.google.com/store/apps/details?id=uts.cargo.uz"
        },
        {
          "nom": "App Store",
          "url": "https://apps.apple.com/uz/app/uts-logistic/id6780953716"
        }
      ],
      "muqova": "assets/p/uts-cover.webp",
      "rasmlar": [
        "assets/p/uts-1.webp",
        "assets/p/uts-2.webp",
        "assets/p/uts-3.webp",
        "assets/p/uts-4.webp",
        "assets/p/uts-5.webp"
      ],
      "rang": "#0b5a43"
    },
    {
      "nom": "Alpower Market",
      "tur": "bot",
      "tavsif": {
        "uz": "Alyuminiy eşik va oyna materiallari dökoni Telegram içida (Mini App). Mijoz katalogni köradi, rang va ölçamni tanlaydi, savatga soladi va buyurtma beradi. Dökon egasi mahsulot, buyurtma, qarz va foydani admin paneldan boşqaradi.",
        "ru": "Магазин алюминиевых профилей и фурнитуры внутри Telegram (Mini App). Клиент смотрит каталог, выбирает цвет и размер, кладёт в корзину и оформляет заказ. Владелец управляет товарами, заказами, долгами и прибылью в админ-панели.",
        "en": "An aluminium door and window materials store inside Telegram (Mini App). Customers browse the catalogue, pick colour and size, add to cart and order. The owner manages products, orders, debts and profit from an admin panel."
      },
      "teglar": {
        "uz": [
          "Mini App",
          "Katalog",
          "Savat",
          "3 til",
          "Tungi rejim"
        ],
        "ru": [
          "Mini App",
          "Каталог",
          "Корзина",
          "3 языка",
          "Тёмная тема"
        ],
        "en": [
          "Mini App",
          "Catalogue",
          "Cart",
          "3 languages",
          "Dark mode"
        ]
      },
      "havolalar": [
        {
          "nom": "@alpower_profil_bot",
          "url": "https://t.me/alpower_profil_bot"
        }
      ],
      "muqova": "assets/p/market-cover.webp",
      "rasmlar": [
        "assets/p/market-1.webp",
        "assets/p/market-2.webp",
        "assets/p/market-3.webp",
        "assets/p/market-4.webp"
      ],
      "rang": "#1a2350"
    }
  ],
  "services": [
    {
      "belgi": "web",
      "nom": {
        "uz": "Veb-saytlar",
        "ru": "Сайты",
        "en": "Websites"
      },
      "matn": {
        "uz": "Korporativ sayt, landing, onlayn dökon va şaxsiy kabinetlar — telefonda ham çiroyli.",
        "ru": "Корпоративные сайты, лендинги, интернет-магазины и личные кабинеты — красиво и на телефоне.",
        "en": "Company sites, landing pages, online stores and user dashboards — beautiful on phones too."
      }
    },
    {
      "belgi": "mobile",
      "nom": {
        "uz": "Mobil ilovalar",
        "ru": "Мобильные приложения",
        "en": "Mobile apps"
      },
      "matn": {
        "uz": "Android va iOS uçun bitta kod bazasida Flutter ilovalar.",
        "ru": "Приложения на Flutter для Android и iOS из одной кодовой базы.",
        "en": "Flutter apps for Android and iOS from a single codebase."
      }
    },
    {
      "belgi": "bot",
      "nom": {
        "uz": "Telegram botlar",
        "ru": "Telegram-боты",
        "en": "Telegram bots"
      },
      "matn": {
        "uz": "Buyurtma, tölov, xabarnoma va Mini App — mijozlar bilan işlaş uçun botlar.",
        "ru": "Заказы, оплата, уведомления и Mini App — боты для работы с клиентами.",
        "en": "Orders, payments, notifications and Mini Apps — bots that work with your customers."
      }
    },
    {
      "belgi": "system",
      "nom": {
        "uz": "Biznes tizimlari",
        "ru": "Бизнес-системы",
        "en": "Business systems"
      },
      "matn": {
        "uz": "CRM, ombor, logistika, öquv markazi va maktab boşqaruvi tizimlari.",
        "ru": "CRM, склад, логистика, системы для учебных центров и школ.",
        "en": "CRM, inventory, logistics, and management systems for schools and learning centres."
      }
    },
    {
      "belgi": "server",
      "nom": {
        "uz": "Server va domen",
        "ru": "Сервер и домен",
        "en": "Servers & domains"
      },
      "matn": {
        "uz": "Saytni serverga çiqariş, domen, SSL, zaxira nusxa va monitoring.",
        "ru": "Публикация на сервере, домен, SSL, резервные копии и мониторинг.",
        "en": "Deployment, domains, SSL, backups and monitoring."
      }
    },
    {
      "belgi": "support",
      "nom": {
        "uz": "Qöllab-quvvatlaş",
        "ru": "Поддержка",
        "en": "Support"
      },
      "matn": {
        "uz": "Mavjud loyihani yangilaş, xatolarni tuzatiş va tezlaştiriş.",
        "ru": "Доработка существующих проектов, исправление ошибок и ускорение.",
        "en": "Updating existing projects, fixing bugs and making them faster."
      }
    }
  ],
  "ish": [
    {
      "yil": {
        "uz": "2026 — hozir",
        "ru": "2026 — н.в.",
        "en": "2026 — now"
      },
      "nom": "Sodiq School",
      "joy": {
        "uz": "Öquv işlari böyiça direktor örinbosari",
        "ru": "Заместитель директора по учебной работе",
        "en": "Deputy Principal for Academic Affairs"
      },
      "matn": {
        "uz": "Öquv jarayonini rejalaştiriş, nazorat qiliş va raqamli vositalar bilan boşqariş.",
        "ru": "Планирование и контроль учебного процесса, внедрение цифровых инструментов.",
        "en": "Planning and overseeing the learning process and running it with digital tools."
      }
    },
    {
      "yil": {
        "uz": "2026 — hozir",
        "ru": "2026 — н.в.",
        "en": "2026 — now"
      },
      "nom": "BLOK TEST",
      "joy": {
        "uz": "Asosçi va dasturçi",
        "ru": "Основатель и разработчик",
        "en": "Founder & developer"
      },
      "matn": {
        "uz": "Maktab va öquv markazlari uçun test platformasini yaratiş, rivojlantiriş va sotiş.",
        "ru": "Создание, развитие и продажа платформы тестирования для школ и учебных центров.",
        "en": "Building, growing and selling a testing platform for schools and learning centres."
      }
    },
    {
      "yil": "2024 — 2026",
      "nom": "Odil School",
      "joy": {
        "uz": "Informatika fani öqituvçisi",
        "ru": "Учитель информатики",
        "en": "Computer Science teacher"
      },
      "matn": {
        "uz": "Öquvçilarga informatika va dasturlaş asoslarini öqitiş.",
        "ru": "Преподавание информатики и основ программирования.",
        "en": "Teaching computer science and programming basics."
      }
    }
  ],
  "talim": [
    {
      "yil": "2021 — 2026",
      "nom": {
        "uz": "TATU",
        "ru": "ТУИТ",
        "en": "TUIT"
      },
      "joy": {
        "uz": "Kompyuter injiniringi",
        "ru": "Компьютерный инжиниринг",
        "en": "Computer Engineering"
      },
      "matn": {
        "uz": "Muhammad al-Xorazmiy nomidagi Toşkent axborot texnologiyalari universiteti.",
        "ru": "Ташкентский университет информационных технологий имени Мухаммада аль-Хорезми.",
        "en": "Tashkent University of Information Technologies named after Muhammad al-Khwarizmi."
      }
    },
    {
      "yil": "2023 — 2024",
      "nom": {
        "uz": "Gita dasturçilar akademiyasi",
        "ru": "Академия программистов Gita",
        "en": "Gita Developers Academy"
      },
      "joy": {
        "uz": "Android dasturlaş kursi",
        "ru": "Курс Android-разработки",
        "en": "Android development course"
      },
      "matn": ""
    },
    {
      "yil": "2022 — 2023",
      "nom": "Ilm-u Ziyo",
      "joy": {
        "uz": "Flutter dasturlaş kursi",
        "ru": "Курс Flutter-разработки",
        "en": "Flutter development course"
      },
      "matn": ""
    }
  ],
  "contacts": [
    {
      "tur": "telegram",
      "nom": "Telegram",
      "qiymat": "@rakhmatov_s_1",
      "havola": "https://t.me/rakhmatov_s_1"
    },
    {
      "tur": "instagram",
      "nom": "Instagram",
      "qiymat": "@rakhmatov_sanjarbek",
      "havola": "https://www.instagram.com/rakhmatov_sanjarbek/"
    },
    {
      "tur": "phone",
      "nom": {
        "uz": "Telefon",
        "ru": "Телефон",
        "en": "Phone"
      },
      "qiymat": "+998 94 485 66 03",
      "havola": "tel:+998944856603"
    },
    {
      "tur": "github",
      "nom": "GitHub",
      "qiymat": "RakhmatovSanjarbek",
      "havola": "https://github.com/RakhmatovSanjarbek"
    }
  ],
  "ui": {
    "nav_about": {
      "uz": "Men haqimda",
      "ru": "Обо мне",
      "en": "About"
    },
    "nav_projects": {
      "uz": "Loyihalar",
      "ru": "Проекты",
      "en": "Projects"
    },
    "nav_services": {
      "uz": "Xizmatlar",
      "ru": "Услуги",
      "en": "Services"
    },
    "nav_exp": {
      "uz": "Tajriba",
      "ru": "Опыт",
      "en": "Experience"
    },
    "nav_contact": {
      "uz": "Boğlaniş",
      "ru": "Связаться",
      "en": "Contact"
    },
    "badge": {
      "uz": "Yangi loyihalarga oçiqman",
      "ru": "Открыт для новых проектов",
      "en": "Open to new projects"
    },
    "role": {
      "uz": "Full-stack dasturçi.",
      "ru": "Full-stack разработчик.",
      "en": "Full-stack developer."
    },
    "rot_prefix": {
      "uz": "Men yarataman",
      "ru": "Создаю",
      "en": "I build"
    },
    "cta_projects": {
      "uz": "Loyihalarim",
      "ru": "Мои проекты",
      "en": "My projects"
    },
    "cta_cv": {
      "uz": "CV yuklab oliş",
      "ru": "Скачать резюме",
      "en": "Download CV"
    },
    "sec_about": {
      "uz": "01 — Men haqimda",
      "ru": "01 — Обо мне",
      "en": "01 — About me"
    },
    "about_h": {
      "uz": "Ğoyadan <em>işlaydigan</em> mahsulotgaça.",
      "ru": "От идеи до <em>работающего</em> продукта.",
      "en": "From idea to a <em>working</em> product."
    },
    "sec_projects": {
      "uz": "02 — Loyihalar",
      "ru": "02 — Проекты",
      "en": "02 — Projects"
    },
    "projects_h": {
      "uz": "Qilgan işlarim",
      "ru": "Мои работы",
      "en": "Selected work"
    },
    "all": {
      "uz": "Hammasi",
      "ru": "Все",
      "en": "All"
    },
    "t_veb": {
      "uz": "Veb",
      "ru": "Веб",
      "en": "Web"
    },
    "t_mobil": {
      "uz": "Mobil",
      "ru": "Мобильное",
      "en": "Mobile"
    },
    "t_bot": {
      "uz": "Bot",
      "ru": "Бот",
      "en": "Bot"
    },
    "t_tizim": {
      "uz": "Tizim",
      "ru": "Система",
      "en": "System"
    },
    "photos": {
      "uz": "ta rasm",
      "ru": "фото",
      "en": "photos"
    },
    "close": {
      "uz": "Yopiş",
      "ru": "Закрыть",
      "en": "Close"
    },
    "prev": {
      "uz": "Oldingi",
      "ru": "Назад",
      "en": "Previous"
    },
    "next": {
      "uz": "Keyingi",
      "ru": "Далее",
      "en": "Next"
    },
    "sec_services": {
      "uz": "03 — Xizmatlar",
      "ru": "03 — Услуги",
      "en": "03 — Services"
    },
    "services_h": {
      "uz": "Nima qilib bera olaman",
      "ru": "Что я могу сделать",
      "en": "What I can build for you"
    },
    "sec_exp": {
      "uz": "04 — Tajriba va ta’lim",
      "ru": "04 — Опыт и образование",
      "en": "04 — Experience & education"
    },
    "exp_h": {
      "uz": "Yölim",
      "ru": "Мой путь",
      "en": "My path"
    },
    "work": {
      "uz": "Iş joylari",
      "ru": "Опыт работы",
      "en": "Work"
    },
    "edu": {
      "uz": "Ta’lim",
      "ru": "Образование",
      "en": "Education"
    },
    "sec_contact": {
      "uz": "05 — Aloqa",
      "ru": "05 — Контакты",
      "en": "05 — Contact"
    },
    "contact_h": {
      "uz": "Loyihangiz bormi?<br><em>Keling, birga quramiz.</em>",
      "ru": "Есть проект?<br><em>Давайте создадим вместе.</em>",
      "en": "Have a project?<br><em>Let’s build it together.</em>"
    },
    "contact_lead": {
      "uz": "Ğoyangizni yozing — qanday amalga oşiriş, muddat va narxini aytib beraman.",
      "ru": "Опишите идею — расскажу, как её реализовать, сроки и стоимость.",
      "en": "Tell me about your idea — I’ll explain how to build it, the timeline and the cost."
    },
    "f_title": {
      "uz": "Xabar yuboring",
      "ru": "Напишите мне",
      "en": "Send a message"
    },
    "f_name": {
      "uz": "Ismingiz",
      "ru": "Ваше имя",
      "en": "Your name"
    },
    "f_contact": {
      "uz": "Telefon yoki Telegram",
      "ru": "Телефон или Telegram",
      "en": "Phone or Telegram"
    },
    "f_msg": {
      "uz": "Loyiha haqida qisqaça",
      "ru": "Коротко о проекте",
      "en": "A few words about the project"
    },
    "f_send": {
      "uz": "Yuboriş",
      "ru": "Отправить",
      "en": "Send"
    },
    "f_sending": {
      "uz": "Yuborilmoqda…",
      "ru": "Отправка…",
      "en": "Sending…"
    },
    "f_ok": {
      "uz": "Rahmat! Xabaringiz yetib keldi — tez orada javob beraman.",
      "ru": "Спасибо! Сообщение получено — скоро отвечу.",
      "en": "Thank you! Your message has arrived — I’ll reply soon."
    },
    "f_err": {
      "uz": "Yuborib bölmadi. Iltimos, Telegram orqali yozing.",
      "ru": "Не удалось отправить. Пожалуйста, напишите в Telegram.",
      "en": "Couldn’t send. Please write to me on Telegram."
    },
    "f_fill": {
      "uz": "Ism, aloqa va xabarni töldiring.",
      "ru": "Заполните имя, контакт и сообщение.",
      "en": "Please fill in name, contact and message."
    },
    "to_top": {
      "uz": "Yuqoriga ↑",
      "ru": "Наверх ↑",
      "en": "Back to top ↑"
    },
    "theme": {
      "uz": "Tungi / kunduzgi rejim",
      "ru": "Тёмная / светлая тема",
      "en": "Dark / light mode"
    },
    "menu": {
      "uz": "Menyu",
      "ru": "Меню",
      "en": "Menu"
    },
    "home": {
      "uz": "Boş sahifa",
      "ru": "Главная",
      "en": "Home"
    },
    "title": {
      "uz": "Sanjarbek Rahmatov — Full-stack dasturçi",
      "ru": "Санжарбек Рахматов — Full-stack разработчик",
      "en": "Sanjarbek Rahmatov — Full-stack developer"
    },
    "desc": {
      "uz": "Sanjarbek Rahmatov — full-stack dasturçi: veb-saytlar, mobil ilovalar, Telegram botlar va biznes tizimlari. Loyihalar, tajriba va aloqa.",
      "ru": "Санжарбек Рахматов — full-stack разработчик: сайты, мобильные приложения, Telegram-боты и бизнес-системы. Проекты, опыт и контакты.",
      "en": "Sanjarbek Rahmatov — full-stack developer: websites, mobile apps, Telegram bots and business systems. Projects, experience and contacts."
    },
    "photo_alt": {
      "uz": "Sanjarbek Rahmatov — full-stack dasturçi",
      "ru": "Санжарбек Рахматов — full-stack разработчик",
      "en": "Sanjarbek Rahmatov — full-stack developer"
    },
    "name": {
      "uz": "Sanjarbek<br>Rahmatov",
      "ru": "Санжарбек<br>Рахматов",
      "en": "Sanjarbek<br>Rahmatov"
    },
    "cv_profile": {
      "uz": "Men haqimda",
      "ru": "Обо мне",
      "en": "Profile"
    },
    "cv_skills": {
      "uz": "Könikmalar",
      "ru": "Навыки",
      "en": "Skills"
    },
    "cv_contacts": {
      "uz": "Aloqa",
      "ru": "Контакты",
      "en": "Contacts"
    }
  }
};
