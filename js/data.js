// Sportf-41 CRM — Boshlang'ich o'zbekcha ma'lumotlar bazasi (LocalStorage bilan sinxronlanadi)

const DEFAULT_CRM_DATA = {
    balance: -400000,
    incomeMonth: 124500000,
    expenseMonth: 124900000,
    clientDebt: 8730000,

    students: [
        { id: 1, name: "Ivanov Islom", age: 12, group: "Futbol, 2014 guruhi", phone: "+998 90 123-45-67", sub: "8 ta mashg'ulot", remaining: 5, status: "Faol", avatar: "https://ui-avatars.com/api/?name=Ivanov+Islom&background=6366f1&color=fff" },
        { id: 2, name: "Petrova Kamola", age: 11, group: "Gimnastika, o'smirlar", phone: "+998 91 234-56-78", sub: "12 ta mashg'ulot", remaining: 9, status: "Faol", avatar: "https://ui-avatars.com/api/?name=Petrova+Kamola&background=ec4899&color=fff" },
        { id: 3, name: "Sodiqov Karim", age: 14, group: "Basketbol, 2012 guruhi", phone: "+998 93 345-67-89", sub: "4 ta mashg'ulot", remaining: 1, status: "Tugamoqda", avatar: "https://ui-avatars.com/api/?name=Sodiqov+Karim&background=f59e0b&color=fff" },
        { id: 4, name: "Karimov Jasur", age: 10, group: "UMJ, 2015 guruhi", phone: "+998 94 456-78-90", sub: "12 ta mashg'ulot", remaining: 11, status: "Faol", avatar: "https://ui-avatars.com/api/?name=Karimov+Jasur&background=10b981&color=fff" },
        { id: 5, name: "Usmonova Madina", age: 24, group: "Yoga, kattalar", phone: "+998 97 567-89-01", sub: "8 ta mashg'ulot", remaining: 0, status: "Qarzdor", avatar: "https://ui-avatars.com/api/?name=Usmonova+Madina&background=ef4444&color=fff" },
        { id: 6, name: "Raximov Behruz", age: 12, group: "Futbol, 2014 guruhi", phone: "+998 99 678-90-12", sub: "16 ta mashg'ulot", remaining: 14, status: "Faol", avatar: "https://ui-avatars.com/api/?name=Raximov+Behruz&background=3b82f6&color=fff" }
    ],

    leads: [
        { id: 101, name: "Anna Smirnova", sport: "Futbol, 2016 qizlar", phone: "+998 90 777-11-22", stage: "Yangi", date: "Bugun, 10:04", avatar: "https://ui-avatars.com/api/?name=Anna+Smirnova&background=ef4444&color=fff" },
        { id: 102, name: "Dmitriy Volkov", sport: "Boks, kattalar", phone: "+998 90 888-22-33", stage: "Sinov darsi", date: "Bugun, 11:20", avatar: "https://ui-avatars.com/api/?name=Dmitriy+Volkov&background=3b82f6&color=fff" },
        { id: 103, name: "Mariya Kuznetsova", sport: "Gimnastika", phone: "+998 91 999-33-44", stage: "Yangi", date: "Kecha, 16:40", avatar: "https://ui-avatars.com/api/?name=Mariya+Kuznetsova&background=f59e0b&color=fff" },
        { id: 104, name: "Azizbek Tursunov", sport: "Suzish, bolalar", phone: "+998 93 111-44-55", stage: "Muzokara", date: "Kecha, 14:15", avatar: "https://ui-avatars.com/api/?name=Azizbek+Tursunov&background=8b5cf6&color=fff" },
        { id: 105, name: "Nilufar Qodirova", sport: "Yoga, kattalar", phone: "+998 94 222-55-66", stage: "To'lov kutilmoqda", date: "2 kun oldin", avatar: "https://ui-avatars.com/api/?name=Nilufar+Qodirova&background=10b981&color=fff" }
    ],

    groups: [
        { id: 1, name: "Futbol, 2014 guruhi", coach: "Ivanov I.", hall: "1-zal", schedule: "Du, Cho, Sha • 10:00", enrolled: 18, capacity: 20, status: "To'lgan" },
        { id: 2, name: "UMJ, 2015 guruhi", coach: "Petrov P.", hall: "2-zal", schedule: "Se, Pa, Sha • 11:00", enrolled: 14, capacity: 20, status: "Qisman" },
        { id: 3, name: "Yoga, kattalar", coach: "Smirnova A.", hall: "3-zal", schedule: "Har kuni • 16:00", enrolled: 12, capacity: 15, status: "To'lgan" },
        { id: 4, name: "Basketbol, 2012 guruhi", coach: "Sokolov A.", hall: "Arena", schedule: "Du, Cho • 18:00", enrolled: 16, capacity: 22, status: "Qisman" },
        { id: 5, name: "Boks, o'smirlar", coach: "Qodirov B.", hall: "Ring zali", schedule: "Se, Pa • 17:00", enrolled: 6, capacity: 18, status: "Kam" },
        { id: 6, name: "Gimnastika, boshlang'ich", coach: "Karimova D.", hall: "2-zal", schedule: "Sha, Yak • 09:30", enrolled: 0, capacity: 15, status: "Bo'sh" }
    ],

    schedule: [
        { id: 1, day: "Dushanba", time: "10:00 – 11:00", group: "Futbol, 2014 guruhi", coach: "Murabbiy: Ivanov I.", hall: "1-zal" },
        { id: 2, day: "Dushanba", time: "11:00 – 12:00", group: "UMJ, 2015 guruhi", coach: "Murabbiy: Petrov P.", hall: "2-zal" },
        { id: 3, day: "Dushanba", time: "16:00 – 17:00", group: "Yoga, kattalar", coach: "Murabbiy: Smirnova A.", hall: "3-zal" },
        { id: 4, day: "Dushanba", time: "18:00 – 19:00", group: "Basketbol, 2012 guruhi", coach: "Murabbiy: Sokolov A.", hall: "Arena" },
        { id: 5, day: "Seshanba", time: "15:00 – 16:30", group: "Boks, o'smirlar", coach: "Murabbiy: Qodirov B.", hall: "Ring zali" },
        { id: 6, day: "Chorshanba", time: "10:00 – 11:00", group: "Futbol, 2014 guruhi", coach: "Murabbiy: Ivanov I.", hall: "1-zal" }
    ],

    payments: [
        { id: 1, client: "Ivanov I.", sub: "8 ta mashg'ulotlik abonement", amount: 700000, status: "To'langan", date: "Bugun, 12:15", method: "Payme", avatar: "https://ui-avatars.com/api/?name=Ivanov+I&background=6366f1&color=fff" },
        { id: 2, client: "Petrova K.", sub: "12 ta mashg'ulotlik abonement", amount: 950000, status: "To'langan", date: "Bugun, 11:05", method: "Click", avatar: "https://ui-avatars.com/api/?name=Petrova+K&background=ec4899&color=fff" },
        { id: 3, client: "Sodiqov K.", sub: "4 ta mashg'ulotlik abonement", amount: 400000, status: "To'langan", date: "Kecha, 18:40", method: "Naqd", avatar: "https://ui-avatars.com/api/?name=Sodiqov+K&background=f59e0b&color=fff" },
        { id: 4, client: "Usmonova M.", sub: "8 ta mashg'ulotlik abonement", amount: 650000, status: "Kutilmoqda", date: "Kecha, 14:20", method: "Karta", avatar: "https://ui-avatars.com/api/?name=Usmonova+M&background=ef4444&color=fff" }
    ],

    tasks: [
        { id: 1, title: "Qayta qo'ng'iroq: Anna Smirnova", time: "Bugun, 10:30", done: true },
        { id: 2, title: "FK «Spartak»ga tijorat taklifini yuborish", time: "Bugun, 12:00", done: false },
        { id: 3, title: "Uchrashuv: Dmitriy Volkov", time: "Bugun, 15:00", done: false },
        { id: 4, title: "To'lov nazorati: Ivanov I.", time: "Ertaga, 11:00", done: false }
    ],

    staff: [
        { id: 1, name: "Sardor Aliyev", role: "Administrator", phone: "+998 90 100-00-01", groupsCount: "-", salary: "6 500 000 so'm", status: "Ishda" },
        { id: 2, name: "Ivanov Islombek", role: "Bosh futbol murabbiyi", phone: "+998 90 100-00-02", groupsCount: "4 ta guruh", salary: "8 200 000 so'm", status: "Ishda" },
        { id: 3, name: "Petrov Pavel", role: "UMJ va atletika murabbiyi", phone: "+998 90 100-00-03", groupsCount: "3 ta guruh", salary: "7 000 000 so'm", status: "Ishda" },
        { id: 4, name: "Smirnova Anna", role: "Yoga va gimnastika instruktori", phone: "+998 90 100-00-04", groupsCount: "5 ta guruh", salary: "7 800 000 so'm", status: "Ta'tilda" }
    ],

    venues: [
        { id: 1, name: "1-zal (Katta futbol maydoni)", area: "800 m²", capacity: "40 kishi", priceHour: "250 000 so'm/soat", status: "Band (10:00-18:00)" },
        { id: 2, name: "2-zal (Gimnastika va UMJ)", area: "320 m²", capacity: "25 kishi", priceHour: "150 000 so'm/soat", status: "Bo'sh" },
        { id: 3, name: "3-zal (Yoga va fitnes studiya)", area: "180 m²", capacity: "18 kishi", priceHour: "120 000 so'm/soat", status: "Bo'sh" },
        { id: 4, name: "Markaziy Arena (Basketbol/Voleybol)", area: "1100 m²", capacity: "60 kishi", priceHour: "350 000 so'm/soat", status: "Band (18:00-21:00)" }
    ],

    subscriptions: [
        { id: 1, name: "Start (4 ta mashg'ulot)", lessons: 4, days: 30, price: 400000, activeUsers: 142 },
        { id: 2, name: "Standart (8 ta mashg'ulot)", lessons: 8, days: 30, price: 700000, activeUsers: 398 },
        { id: 3, name: "Pro (12 ta mashg'ulot)", lessons: 12, days: 30, price: 950000, activeUsers: 215 },
        { id: 4, name: "Cheksiz (1 oylik)", lessons: 30, days: 30, price: 1350000, activeUsers: 87 }
    ],

    discounts: [
        { id: 1, name: "Oilaviy chegirma (2-farzand uchun)", percent: "15%", condition: "Bir oiladan 2 va undan ortiq o'quvchi", usedCount: 64 },
        { id: 2, name: "Ko'p bolali oilalar imtiyozi", percent: "25%", condition: "Tegishli guvohnoma asosida", usedCount: 29 },
        { id: 3, name: "3 oylik oldindan to'lov", percent: "10%", condition: "3 ta abonement birdan xarid qilinsa", usedCount: 112 }
    ],

    notifications: [
        { id: 1, title: "Yangi lid kelib tushdi", text: "Anna Smirnova «Futbol, 2016 qizlar» guruhiga ariza qoldirdi.", time: "10:04", unread: true },
        { id: 2, title: "To'lov qabul qilindi", text: "Ivanov I. 700 000 so'm miqdorida abonement to'lovini amalga oshirdi.", time: "12:15", unread: true },
        { id: 3, title: "Abonement muddati tugamoqda", text: "Sodiqov Karimda faqat 1 ta mashg'ulot qoldi.", time: "Kecha", unread: false },
        { id: 4, title: "Oylik hisobot tayyor", text: "May oyi uchun moliyaviy va davomat hisoboti shakllantirildi.", time: "2 kun oldin", unread: false }
    ],

    activities: [
        { icon: "ph-plus-circle", color: "green", title: "Yangi lid", desc: "Anna Smirnova", time: "10:04" },
        { icon: "ph-calendar-check", color: "blue", title: "Mashg'ulot o'tkazildi", desc: "Futbol, 2014 guruhi", time: "11:00" },
        { icon: "ph-coins", color: "amber", title: "To'lov olindi", desc: "Ivanov I. • 700 000", time: "12:15" },
        { icon: "ph-user-plus", color: "cyan", title: "Yangi o'quvchi", desc: "Karimov Jasur", time: "13:40" },
        { icon: "ph-check-square", color: "indigo", title: "Vazifa yaratildi", desc: "Mijozga qo'ng'iroq", time: "14:20" },
        { icon: "ph-chart-bar", color: "purple", title: "Hisobot tuzildi", desc: "Moliyaviy hisobot", time: "15:10" }
    ]
};
