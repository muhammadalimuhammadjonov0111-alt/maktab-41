const SPORT_CLUBS_DATA = {
    // Jami 848 bola (48 + 34 + 28 + 24 + 32 + 682 = 848)
    dailyJoined: [
        { date: "1-may", count: 12, note: "1-may: 12 bola qo'shildi" },
        { date: "6-may", count: 18, note: "6-may: 18 bola qo'shildi" },
        { date: "11-may", count: 15, note: "11-may: 15 bola qo'shildi" },
        { date: "16-may", count: 22, note: "16-may: 22 bola qo'shildi" },
        { date: "21-may", count: 19, note: "21-may: 19 bola qo'shildi" },
        { date: "26-may", count: 25, note: "26-may: 25 bola qo'shildi" },
        { date: "31-may", count: 31, note: "31-may: 31 bola qo'shildi" }
    ],

    // 6 xil sport to'garagi
    clubs: [
        { id: 1, name: "Futbol", coach: "Ivanov I.", hall: "1-maydon", schedule: "Du, Cho, Sha • 10:00", enrolled: 180, capacity: 200, color: "#4f46e5" },
        { id: 2, name: "Basketbol", coach: "Sokolov A.", hall: "Markaziy zal", schedule: "Du, Cho, Sha • 14:00", enrolled: 128, capacity: 150, color: "#06b6d4" },
        { id: 3, name: "Voleybol", coach: "Karimova D.", hall: "2-zal", schedule: "Se, Pa, Sha • 15:30", enrolled: 136, capacity: 160, color: "#10b981" },
        { id: 4, name: "Shaxmat", coach: "Toshmatov R.", hall: "Shaxmat xonasi", schedule: "Har kuni • 11:00", enrolled: 114, capacity: 130, color: "#f59e0b" },
        { id: 5, name: "Kurash", coach: "Qodirov B.", hall: "Kurash zali", schedule: "Se, Pa, Sha • 17:00", enrolled: 142, capacity: 160, color: "#8b5cf6" },
        { id: 6, name: "Suzish", coach: "Petrov P.", hall: "Hovuz", schedule: "Du, Cho, Ju • 09:30", enrolled: 148, capacity: 170, color: "#ec4899" }
    ],

    // Sinflararo o'yinlar (Voleybol va Futbol)
    matches: [
        {
            id: 1,
            sport: "Voleybol",
            date: "5-dekabr",
            teams: "9-A sinf va 9-B sinf",
            time: "15:00",
            place: "2-zal",
            text: "5-dekabr kuni 9-A sinf bilan 9-B sinf voleybol o'ynaydi"
        },
        {
            id: 2,
            sport: "Futbol",
            date: "7-dekabr",
            teams: "8-A sinf va 8-V sinf",
            time: "16:00",
            place: "1-maydon",
            text: "7-dekabr kuni 8-A sinf bilan 8-V sinf futbol o'ynaydi"
        },
        {
            id: 3,
            sport: "Voleybol",
            date: "10-dekabr",
            teams: "10-A sinf va 10-B sinf",
            time: "14:30",
            place: "Markaziy zal",
            text: "10-dekabr kuni 10-A sinf bilan 10-B sinf voleybol o'ynaydi"
        },
        {
            id: 4,
            sport: "Futbol",
            date: "12-dekabr",
            teams: "7-B sinf va 7-G sinf",
            time: "15:30",
            place: "1-maydon",
            text: "12-dekabr kuni 7-B sinf bilan 7-G sinf futbol o'ynaydi"
        }
    ],

    // Dars jadvali
    classSchedule: [
        { id: 1, day: "Dushanba", grade: "7-A sinf", subject: "Jismoniy tarbiya (Futbol)", time: "08:30 – 09:15", room: "1-maydon" },
        { id: 2, day: "Dushanba", grade: "8-B sinf", subject: "Matematika", time: "09:25 – 10:10", room: "204-xona" },
        { id: 3, day: "Seshanba", grade: "9-A sinf", subject: "Jismoniy tarbiya (Voleybol)", time: "10:20 – 11:05", room: "2-zal" },
        { id: 4, day: "Chorshanba", grade: "6-V sinf", subject: "Shaxmat darsi", time: "11:15 – 12:00", room: "Shaxmat xonasi" },
        { id: 5, day: "Payshanba", grade: "10-A sinf", subject: "Fizika", time: "12:10 – 12:55", room: "302-xona" },
        { id: 6, day: "Juma", grade: "9-B sinf", subject: "Basketbol mashg'uloti", time: "13:05 – 13:50", room: "Markaziy zal" }
    ],

    // Bolalar ro'yxati
    students: [
        { id: 1, name: "Aliyev Javohir", age: 11, grade: "5-A sinf", club: "Futbol", joinedDate: "31-may", phone: "+998 90 111-22-33", present: true },
        { id: 2, name: "Rustamova Madina", age: 10, grade: "4-B sinf", club: "Shaxmat", joinedDate: "31-may", phone: "+998 91 222-33-44", present: true },
        { id: 3, name: "Sodiqov Amirbek", age: 13, grade: "7-A sinf", club: "Basketbol", joinedDate: "26-may", phone: "+998 93 333-44-55", present: false },
        { id: 4, name: "Karimova Soliha", age: 14, grade: "9-A sinf", club: "Voleybol", joinedDate: "26-may", phone: "+998 94 444-55-66", present: true },
        { id: 5, name: "Murodov Bekzod", age: 14, grade: "8-A sinf", club: "Kurash", joinedDate: "21-may", phone: "+998 97 555-66-77", present: true },
        { id: 6, name: "Xolmatova Jasmina", age: 9, grade: "3-V sinf", club: "Suzish", joinedDate: "16-may", phone: "+998 99 666-77-88", present: true }
    ],

    // Mashg'ulot jadvali
    schedule: [
        { id: 1, day: "Dushanba", time: "09:30 – 10:30", club: "Suzish", coach: "Petrov P.", hall: "Hovuz" },
        { id: 2, day: "Dushanba", time: "10:00 – 11:30", club: "Futbol", coach: "Ivanov I.", hall: "1-maydon" },
        { id: 3, day: "Dushanba", time: "11:00 – 12:00", club: "Shaxmat", coach: "Toshmatov R.", hall: "Shaxmat xonasi" },
        { id: 4, day: "Dushanba", time: "14:00 – 15:30", club: "Basketbol", coach: "Sokolov A.", hall: "Markaziy zal" },
        { id: 5, day: "Seshanba", time: "15:30 – 17:00", club: "Voleybol", coach: "Karimova D.", hall: "2-zal" },
        { id: 6, day: "Seshanba", time: "17:00 – 18:30", club: "Kurash", coach: "Qodirov B.", hall: "Kurash zali" }
    ],

    // Murabbiylar
    coaches: [
        { id: 1, name: "Ivanov Islombek", club: "Futbol", experience: "8 yil", phone: "+998 90 100-01-01" },
        { id: 2, name: "Sokolov Aleksey", club: "Basketbol", experience: "6 yil", phone: "+998 90 100-02-02" },
        { id: 3, name: "Karimova Dilnoza", club: "Voleybol", experience: "5 yil", phone: "+998 90 100-03-03" },
        { id: 4, name: "Toshmatov Rustam", club: "Shaxmat", experience: "10 yil", phone: "+998 90 100-04-04" },
        { id: 5, name: "Qodirov Botir", club: "Kurash", experience: "9 yil", phone: "+998 90 100-05-05" },
        { id: 6, name: "Petrov Pavel", club: "Suzish", experience: "7 yil", phone: "+998 90 100-06-06" }
    ],

    // Sport zallari
    venues: [
        { id: 1, name: "1-maydon (Futbol)", area: "800 m²", capacity: "200 bola", status: "Faol" },
        { id: 2, name: "Markaziy zal (Basketbol)", area: "620 m²", capacity: "150 bola", status: "Faol" },
        { id: 3, name: "2-zal (Voleybol)", area: "480 m²", capacity: "160 bola", status: "Faol" },
        { id: 4, name: "Shaxmat xonasi", area: "120 m²", capacity: "130 bola", status: "Bo'sh" },
        { id: 5, name: "Kurash zali", area: "260 m²", capacity: "160 bola", status: "Faol" },
        { id: 6, name: "Suzish hovuzi", area: "450 m²", capacity: "170 bola", status: "Faol" }
    ]
};