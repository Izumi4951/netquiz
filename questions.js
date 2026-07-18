// questions.js
const quizQuestions = [
    {
        id: 1,
        correct: 1, // Index of correct answer
        question: {
            en: "Which type of IP Address changes automatically when you connect to a new network?",
            ru: "Какой тип IP Address меняется автоматически при подключении к новой сети?",
            uz: "Yangi tarmoqqa ulanganda qaysi turdagi IP Address avtomatik ravishda o'zgaradi?"
        },
        answers: [
            { en: "Static IP", ru: "Static IP", uz: "Static IP" },
            { en: "Dynamic IP", ru: "Dynamic IP", uz: "Dynamic IP" },
            { en: "MAC IP", ru: "MAC IP", uz: "MAC IP" },
            { en: "Private IP", ru: "Private IP", uz: "Private IP" }
        ],
        explanation: {
            en: "A Dynamic IP Address changes automatically when connecting to a new network, unlike a Static IP which is changed manually by server owners.",
            ru: "Dynamic IP Address меняется автоматически при подключении к новой сети, в отличие от Static IP, который меняется владельцами серверов вручную.",
            uz: "Dynamic IP Address yangi tarmoqqa ulanganda avtomatik ravishda o'zgaradi, server egalari tomonidan qo'lda o'zgartiriladigan Static IPdan farq qiladi."
        }
    },
    {
        id: 2,
        correct: 0,
        question: {
            en: "What type of address is given to a device at its manufacturing location and can never be changed?",
            ru: "Какой тип адреса присваивается устройству на заводе и никогда не может быть изменен?",
            uz: "Qurilmaga ishlab chiqarilgan joyida qanday turdagi manzil beriladi va uni hech qachon o'zgartirib bo'lmaydi?"
        },
        answers: [
            { en: "MAC Address", ru: "MAC Address", uz: "MAC Address" },
            { en: "Dynamic IP Address", ru: "Dynamic IP Address", uz: "Dynamic IP Address" },
            { en: "Static IP Address", ru: "Static IP Address", uz: "Static IP Address" },
            { en: "DNS Server Address", ru: "DNS Server Address", uz: "DNS Server Address" }
        ],
        explanation: {
            en: "A MAC Address never changes; it is permanently assigned to the device at the manufacturing location.",
            ru: "MAC Address никогда не меняется; он присваивается устройству на производственной площадке на постоянной основе.",
            uz: "MAC Address hech qachon o'zgarmaydi; u qurilmaga ishlab chiqarilgan joyida doimiy ravishda beriladi."
        }
    },
    {
        id: 3,
        correct: 2,
        question: {
            en: "What is the primary purpose of a DNS Resolver?",
            ru: "Какова основная цель DNS Resolver?",
            uz: "DNS Resolver-ning asosiy vazifasi nima?"
        },
        answers: [
            { en: "To encrypt website passwords", ru: "Для шифрования паролей веб-сайтов", uz: "Veb-sayt parollarini shifrlash" },
            { en: "To change the physical location of the server", ru: "Для изменения физического расположения сервера", uz: "Serverning jismoniy joylashuvini o'zgartirish" },
            { en: "To help find the right IP Address for the link we want to visit", ru: "Чтобы помочь найти правильный IP Address для ссылки, которую мы хотим посетить", uz: "Biz tashrif buyurmoqchi bo'lgan havola uchun to'g'ri IP Addressni topishga yordam berish" },
            { en: "To block forbidden content from being reached", ru: "Для блокировки доступа к запрещенному контенту", uz: "Taqiqlangan kontentga kirishni bloklash" }
        ],
        explanation: {
            en: "A DNS Resolver acts like a phone book, translating text domain links into the appropriate numeric IP Address.",
            ru: "DNS Resolver работает как телефонная книга, переводя текстовые доменные ссылки в соответствующий числовой IP Address.",
            uz: "DNS Resolver telefon kitobi kabi ishlaydi, matnli domen havolalarini tegishli raqamli IP Addressga aylantiradi."
        }
    },
    {
        id: 4,
        correct: 3,
        question: {
            en: "Why is our input information secure when using HTTPS instead of HTTP?",
            ru: "Почему наша вводимая информация безопасна при использовании HTTPS вместо HTTP?",
            uz: "Nima uchun HTTP o'rniga HTTPS ishlatilganda kiritgan ma'lumotlarimiz xavfsiz bo'ladi?"
        },
        answers: [
            { en: "HTTPS operates without using any network ports", ru: "HTTPS работает без использования каких-либо сетевых портов", uz: "HTTPS hech qanday tarmoq portlaridan foydalanmasdan ishlaydi" },
            { en: "HTTPS automatically activates a local VPN tunnel", ru: "HTTPS автоматически активирует локальный VPN-туннель", uz: "HTTPS avtomatik ravishda mahalliy VPN-tunnelni faollashtiradi" },
            { en: "HTTPS changes the destination website server location", ru: "HTTPS изменяет расположение сервера целевого веб-сайта", uz: "HTTPS maqsadli veb-sayt serverining joylashuvini o'zgartiradi" },
            { en: "Our information and passwords are fully encrypted", ru: "Наша информация и пароли полностью зашифрованы", uz: "Ma'lumotlarimiz va parollarimiz to'liq shifrlangan bo'ladi" }
        ],
        explanation: {
            en: "In HTTPS, all transmitted data and passwords are secure because they are encrypted, preventing them from being easily detected.",
            ru: "В HTTPS все передаваемые данные и пароли безопасны, так как они зашифрованы, что предотвращает их легкое обнаружение.",
            uz: "HTTPS-da barcha uzatiladigan ma'lumotlar va parollar xavfsizdir, chunki ular shifrlangan bo'lib, ularni osongina aniqlash imkonini bermaydi."
        }
    },
    {
        id: 5,
        correct: 0,
        question: {
            en: "How does a traditional network Hub handle data transmission when Computer A sends a message to Computer B?",
            ru: "Как традиционный сетевой Hub обрабатывает передачу данных, когда компьютер А отправляет сообщение компьютеру Б?",
            uz: "Kompyuter A Kompyuter B ga xabar yuborganda, an'anaviy tarmoq Hub ma'lumot uzatishni qanday boshqaradi?"
        },
        answers: [
            { en: "It shouts the data to all connected devices, but only Computer B accepts it", ru: "Он рассылает данные всем подключенным устройствам, но принимает их только компьютер Б", uz: "U ma'lumotni barcha ulangan qurilmalarga yuboradi, lekin faqat Kompyuter B uni qabul qiladi" },
            { en: "It checks the network map and sends it strictly to Computer B", ru: "Он проверяет карту сети и отправляет данные строго компьютеру Б", uz: "U tarmoq xaritasini tekshiradi va ma'lumotni qat'iy ravishda Kompyuter B ga yuboradi" },
            { en: "It encrypts the message using dynamic protocols", ru: "Он шифрует сообщение с помощью динамических протоколов", uz: "U xabarni dinamik protokollar yordamida shifrlaydi" },
            { en: "It fragments the data packets into alternative sizing groups", ru: "Он фрагментирует пакеты данных на группы альтернативного размера", uz: "U ma'lumotlar paketlarini muqobil o'lchamdagi guruhlarga ajratadi" }
        ],
        explanation: {
            en: "A Hub behaves like a person shouting to a whole room: it blindly broadcasts incoming data to all connected devices.",
            ru: "Hub ведет себя как человек, кричащий на всю комнату: он вслепую транслирует входящие данные на все подключенные устройства.",
            uz: "Hub butun xonaga baqirayotgan odamga o'xshaydi: u kelayotgan ma'lumotni barcha ulangan qurilmalarga ko'r-ko'rona yuboradi."
        }
    },
    {
        id: 6,
        correct: 1,
        question: {
            en: "What makes a Switch smarter and different from an old network Hub?",
            ru: "Что делает Switch умнее и чем он отличается от старого сетевого Hub?",
            uz: "Switch-ni aqlliroq qiladigan va eski tarmoq Hub-dan ajratib turadigan narsa nima?"
        },
        answers: [
            { en: "A Switch changes the dynamic routing coordinates automatically", ru: "Switch автоматически изменяет координаты динамической маршрутизации", uz: "Switch avtomatik ravishda dinamik yo'nalish koordinatalarini o'zgartiradi" },
            { en: "It delivers data only to the correct recipient by checking connection ports", ru: "Он доставляет данные только правильному получателю, проверяя порты подключения", uz: "U ulanish portlarini tekshirib, ma'lumotlarni faqat to'g'ri qabul qiluvchiga yetkazib beradi" },
            { en: "A Switch converts binary digits into decimal digits on the fly", ru: "Switch на лету преобразует двоичные числа в десятичные", uz: "Switch ikkilik sonlarni bir zumda o'nlik sonlarga aylantiradi" },
            { en: "It serves as a physical encryption barrier for public Wi-Fi", ru: "Он служит физическим барьером шифрования для общедоступного Wi-Fi", uz: "U umumiy Wi-Fi uchun jismoniy shifrlash to'sig'i vazifasini bajaradi" }
        ],
        explanation: {
            en: "A Switch behaves like a mail carrier, delivering data directly to the specific destination instead of broadcasting it everywhere like a Hub.",
            ru: "Switch ведет себя как почтальон, доставляя данные непосредственно по конкретному адресу вместо того, чтобы рассылать их повсюду как Hub.",
            uz: "Switch xuddi xat tashuvchiga o'xshaydi, ma'lumotlarni Hub kabi hamma joyga yubormasdan, to'g'ridan-to'g'ri maxsus manzilga yetkazib beradi."
        }
    },
    {
        id: 7,
        correct: 2,
        question: {
            en: "Which device is responsible for directing data packets between two or more distinct networks?",
            ru: "Какое устройство отвечает за направление пакетов данных между двумя или более различными сетями?",
            uz: "Ikki yoki undan ortiq alohida tarmoqlar o'rtasida ma'lumotlar paketlarini yo'naltirish uchun qaysi qurilma javobgardir?"
        },
        answers: [
            { en: "DNS Server", ru: "DNS Server", uz: "DNS Server" },
            { en: "Hub", ru: "Hub", uz: "Hub" },
            { en: "Router", ru: "Router", uz: "Router" },
            { en: "Firewall", ru: "Firewall", uz: "Firewall" }
        ],
        explanation: {
            en: "A Router is specifically designed as a device to guide and direct data packets traveling across separate networks.",
            ru: "Router специально разработан как устройство для направления пакетов данных, перемещающихся между отдельными сетями.",
            uz: "Router alohida tarmoqlar bo'ylab harakatlanadigan ma'lumotlar paketlarini yo'naltirish uchun maxsus mo'ljallangan qurilmadir."
        }
    },
    {
        id: 8,
        correct: 1,
        question: {
            en: "What is a data packet in internet communications?",
            ru: "Что такое пакет данных в интернет-коммуникациях?",
            uz: "Internet kommunikatsiyalarida ma'lumotlar paketi nima?"
        },
        answers: [
            { en: "The entire unbroken application file layout", ru: "Весь неразрывный макет файла приложения", uz: "Butun buzilmagan ilova fayli maketi" },
            { en: "A piece of data transmitted over the internet, rather than the full info", ru: "Часть данных, передаваемых через Интернет, а не вся информация целиком", uz: "To'liq ma'lumot emas, balki internet orqali uzatiladigan ma'lumotlarning bir bo'lagi" },
            { en: "A system for translating hardware manufacturing addresses", ru: "Система трансляции аппаратных производственных адресов", uz: "Uskuna ishlab chiqarish manzillarini tarjima qilish tizimi" },
            { en: "An encryption code applied exclusively to secure mail platforms", ru: "Код шифрования, применяемый исключительно к безопасным почтовым платформам", uz: "Faqat xavfsiz pochta platformalariga qo'llaniladigan shifrlash kodi" }
        ],
        explanation: {
            en: "A packet is a single piece of segmented data traveling over the internet instead of the full unified information blocks.",
            ru: "Пакет — это отдельный фрагмент сегментированных данных, перемещающийся по Интернету, а не полный блок информации.",
            uz: "Paket - bu to'liq birlashtirilgan ma'lumot bloklari o'rniga internet orqali harakatlanadigan bo'lingan ma'lumotlarning bir qismidir."
        }
    },
    {
        id: 9,
        correct: 3,
        question: {
            en: "What security element works like a wall to block forbidden data from reaching the user?",
            ru: "Какой элемент безопасности работает как стена, блокируя доступ запрещенных данных к пользователю?",
            uz: "Qaysi xavfsizlik elementi foydalanuvchiga taqiqlangan ma'lumotlar yetib borishini to'sish uchun devor kabi ishlaydi?"
        },
        answers: [
            { en: "VPN Tunnel", ru: "VPN Tunnel", uz: "VPN Tunnel" },
            { en: "Switch Connector", ru: "Switch Connector", uz: "Switch Connector" },
            { en: "Hexadecimal System", ru: "Hexadecimal System", uz: "Hexadecimal System" },
            { en: "Firewall", ru: "Firewall", uz: "Firewall" }
        ],
        explanation: {
            en: "A Firewall functions as a virtual barrier that directly stops and blocks designated forbidden files and traffic from reaching the user.",
            ru: "Firewall работает как виртуальный барьер, который останавливает и блокирует передачу определенных запрещенных файлов и трафика пользователю.",
            uz: "Firewall foydalanuvchiga belgilangan taqiqlangan fayllar va trafik yetib borishini to'g'ridan-to'g'ri to'xtatuvchi va bloklovchi virtual to'siq vazifasini bajaradi."
        }
    },
    {
        id: 10,
        correct: 0,
        question: {
            en: "Which numbering system uses base 2 (consisting only of 0 and 1) and serves as the primary language for computers?",
            ru: "Какая система счисления использует основание 2 (состоящая только из 0 и 1) и служит основным языком для компьютеров?",
            uz: "Qaysi sanoq sistemasi 2 asosiga ega (faqat 0 va 1 dan tashkil topgan) va kompyuterlar uchun asosiy til bo'lib xizmak qiladi?"
        },
        answers: [
            { en: "Binary", ru: "Binary", uz: "Binary" },
            { en: "Decimal", ru: "Decimal", uz: "Decimal" },
            { en: "Hexadecimal", ru: "Hexadecimal", uz: "Hexadecimal" },
            { en: "Octal", ru: "Octal", uz: "Octal" }
        ],
        explanation: {
            en: "The Binary system has a base of 2 and uses exclusively 0 and 1 digits, rendering it the operational core language of computers.",
            ru: "Система Binary имеет основание 2 и использует исключительно цифры 0 и 1, что делает ее основным рабочим языком компьютеров.",
            uz: "Binary sistemasi 2 asosiga ega bo'lib, faqat 0 va 1 raqamlaridan foydalanadi va bu uni kompyuterlarning asosiy ishchi tiliga aylantiradi."
        }
    }
];