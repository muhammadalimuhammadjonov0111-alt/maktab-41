const STORAGE_KEY = "sportf41_848_kids_v1";
let db = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(SPORT_CLUBS_DATA);
if (!db.matches) db.matches = structuredClone(SPORT_CLUBS_DATA.matches);
if (!db.classSchedule) db.classSchedule = structuredClone(SPORT_CLUBS_DATA.classSchedule);

let activePage = "dashboard";
let charts = [];

function saveDb() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function showToast(msg) {
    const box = document.getElementById("toastContainer");
    const item = document.createElement("div");
    item.className = "toast";
    item.innerHTML = `<i class="ph ph-check-circle" style="color:#10b981;font-size:18px;"></i><span>${msg}</span>`;
    box.appendChild(item);
    setTimeout(() => item.remove(), 3000);
}

function openModal(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
}

function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("mobile-open");
    const ov = document.getElementById("sidebarOverlay");
    if (ov) ov.classList.remove("active");
}

const TITLES = {
    dashboard: "Bosh sahifa",
    clubs: "6 xil sport to'garagi",
    students: "Bolalar (O'quvchilar)",
    schedule: "Mashg'ulot va dars jadvali",
    coaches: "Murabbiylar",
    venues: "Sport zallari",
    attendance: "Davomat",
    tournaments: "Sinflararo o'yinlar (Voleybol / Futbol)"
};

function navigateTo(page) {
    activePage = page;
    document.getElementById("pageTitle").textContent = TITLES[page] || "Bosh sahifa";
    document.querySelectorAll(".nav-item").forEach(a => {
        a.classList.toggle("active", a.dataset.page === page);
    });
    closeMobileSidebar();

    charts.forEach(c => c.destroy());
    charts = [];

    const view = document.getElementById("appView");
    switch (page) {
        case "dashboard": renderDashboard(view); break;
        case "clubs": renderClubs(view); break;
        case "students": renderStudents(view); break;
        case "schedule": renderSchedule(view); break;
        case "coaches": renderCoaches(view); break;
        case "venues": renderVenues(view); break;
        case "attendance": renderAttendance(view); break;
        case "tournaments": renderTournaments(view); break;
        default: renderDashboard(view);
    }
}

/* BOSH SAHIFA */
function renderDashboard(view) {
    const totalKids = db.clubs.reduce((sum, c) => sum + c.enrolled, 0);
    const totalCapacity = db.clubs.reduce((sum, c) => sum + c.capacity, 0);
    const fillPct = Math.round((totalKids / totalCapacity) * 100);
    const lastDay = db.dailyJoined[db.dailyJoined.length - 1];

    view.innerHTML = `
        <div class="kpi-grid">
            <div class="kpi-card" onclick="navigateTo('students')">
                <div class="kpi-icon purple"><i class="ph ph-student"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Jami bolalar</div>
                    <div class="kpi-value">${totalKids} bola</div>
                    <div class="kpi-delta">${lastDay.note}</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('clubs')">
                <div class="kpi-icon green"><i class="ph ph-soccer-ball"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Sport to'garaklari</div>
                    <div class="kpi-value">${db.clubs.length} xil</div>
                    <div class="kpi-delta">Har biriga yozilish mumkin</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('tournaments')">
                <div class="kpi-icon blue"><i class="ph ph-trophy"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Sinflararo o'yinlar</div>
                    <div class="kpi-value">${db.matches.length} ta</div>
                    <div class="kpi-delta">Voleybol va Futbol</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('schedule')">
                <div class="kpi-icon amber"><i class="ph ph-calendar-blank"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Dars jadvali</div>
                    <div class="kpi-value">${db.classSchedule.length} dars</div>
                    <div class="kpi-delta">Bandlik: ${fillPct}%</div>
                </div>
            </div>
        </div>

        <div class="dashboard-mid-grid">
            <!-- KUNLIK QO'SHILGAN BOLALAR -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Qo'shilgan bolalar dinamikasi</span>
                    <button class="link-btn" onclick="navigateTo('students')">Barcha bolalar</button>
                </div>
                <div class="chart-big-num">
                    <strong>Jami: ${totalKids} bola</strong>
                    <span class="badge-green">${lastDay.note}</span>
                </div>
                <div class="chart-wrapper">
                    <canvas id="kidsJoinedChart"></canvas>
                </div>
                <div class="list-stack" style="margin-top:12px;">
                    ${db.dailyJoined.slice(-3).reverse().map(d => `
                        <div class="info-row">
                            <div class="info-row-main">
                                <strong>${d.note}</strong>
                                <span>Yangi yozilgan bolalar</span>
                            </div>
                            <span class="badge-blue">+${d.count} bola</span>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- 6 TA TO'GARAK + YOZILISH TUGMASI -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">6 xil to'garak</span>
                    <button class="link-btn" onclick="navigateTo('clubs')">Barchasi</button>
                </div>
                <div class="donut-container">
                    <div class="donut-box">
                        <canvas id="clubsDonutChart"></canvas>
                        <div class="donut-center">
                            <strong>${totalKids}</strong>
                            <span>Bolalar</span>
                        </div>
                    </div>
                    <div class="donut-legend">
                        ${db.clubs.map(c => `
                            <div class="legend-item">
                                <span class="legend-dot" style="background:${c.color};"></span>
                                <div style="flex:1;"><strong>${c.name} (${c.enrolled})</strong></div>
                                <button class="btn-soft" onclick="openAddChildModal('${c.name}')">Yozilish</button>
                            </div>
                        `).join("")}
                    </div>
                </div>
            </div>
        </div>

        <div class="dashboard-bottom-grid">
            <!-- SINFLARARO VOLEYBOL VA FUTBOL O'YINLARI -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Sinflararo o'yinlar (Voleybol & Futbol)</span>
                    <button class="link-btn" onclick="navigateTo('tournaments')">Barchasi</button>
                </div>
                <div class="list-stack">
                    ${db.matches.map(m => `
                        <div class="info-row">
                            <div class="info-row-main">
                                <strong>${m.text}</strong>
                                <span>Sport: ${m.sport} • Vaqti: ${m.time} • Joyi: ${m.place}</span>
                            </div>
                            <span class="${m.sport === 'Voleybol' ? 'badge-green' : 'badge-blue'}">${m.sport}</span>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- DARS JADVALI -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Dars jadvali</span>
                    <button class="link-btn" onclick="navigateTo('schedule')">To'liq jadval</button>
                </div>
                <div class="list-stack">
                    ${db.classSchedule.slice(0, 4).map(cs => `
                        <div class="info-row">
                            <div class="info-row-main">
                                <strong>${cs.grade} — ${cs.subject}</strong>
                                <span>${cs.day} • ${cs.time}</span>
                            </div>
                            <span class="badge-amber">${cs.room}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `;

    initCharts();
}

function initCharts() {
    const lineEl = document.getElementById("kidsJoinedChart");
    if (lineEl) {
        charts.push(new Chart(lineEl, {
            type: "line",
            data: {
                labels: db.dailyJoined.map(d => d.date),
                datasets: [{
                    label: "Qo'shilgan bolalar",
                    data: db.dailyJoined.map(d => d.count),
                    borderColor: "#5850ec",
                    backgroundColor: "rgba(88, 80, 236, 0.14)",
                    borderWidth: 2.5,
                    tension: 0.35,
                    fill: true,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => `${ctx.label}: ${ctx.parsed.y} bola qo'shildi`
                        }
                    }
                }
            }
        }));
    }

    const donutEl = document.getElementById("clubsDonutChart");
    if (donutEl) {
        charts.push(new Chart(donutEl, {
            type: "doughnut",
            data: {
                labels: db.clubs.map(c => c.name),
                datasets: [{
                    data: db.clubs.map(c => c.enrolled),
                    backgroundColor: db.clubs.map(c => c.color),
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "68%",
                plugins: { legend: { display: false } }
            }
        }));
    }
}

/* 6 XIL TO'GARAK + HAR BIRINING TAGIDA "YOZILISH" TUGMASI */
function renderClubs(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>6 xil sport to'garagi</strong>
            <button class="btn-primary" onclick="openAddChildModal()"><i class="ph ph-user-plus"></i> Bola qo'shish</button>
        </div>
        <div class="cards-3-grid">
            ${db.clubs.map(c => {
                const pct = Math.min(100, Math.round((c.enrolled / c.capacity) * 100));
                return `
                    <div class="card">
                        <div class="card-header">
                            <span class="card-title">${c.name}</span>
                            <span class="badge-blue">${c.hall}</span>
                        </div>
                        <p style="font-size:12.5px;color:var(--text-muted);">
                            Murabbiy: <strong>${c.coach}</strong><br>
                            Mashg'ulot: <strong>${c.schedule}</strong>
                        </p>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width:${pct}%;background:${c.color};"></div>
                        </div>
                        <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:12px;">
                            <span>Bolalar: <strong>${c.enrolled} / ${c.capacity}</strong></span>
                            <strong>${pct}%</strong>
                        </div>
                        <button class="btn-primary" style="width:100%;justify-content:center;" onclick="openAddChildModal('${c.name}')">
                            <i class="ph ph-plus-circle"></i> Yozilish (${c.name})
                        </button>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

/* BOLALAR RO'YXATI */
function renderStudents(view) {
    const totalKids = db.clubs.reduce((sum, c) => sum + c.enrolled, 0);
    view.innerHTML = `
        <div class="page-toolbar">
            <div>
                <strong>Jami bolalar: ${totalKids} ta</strong>
            </div>
            <div class="search-box">
                <i class="ph ph-magnifying-glass"></i>
                <input type="text" id="kidSearch" placeholder="Ism yoki to'garak bo'yicha qidirish..." oninput="filterKids()">
            </div>
            <button class="btn-primary" onclick="openAddChildModal()"><i class="ph ph-user-plus"></i> Yozilish / Qo'shish</button>
        </div>
        <div class="card">
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Ism-familiyasi</th>
                            <th>Sinfi / Yoshi</th>
                            <th>To'garak</th>
                            <th>Qo'shilgan sana</th>
                            <th>Telefon</th>
                            <th>Amal</th>
                        </tr>
                    </thead>
                    <tbody id="kidsTableBody">${renderKidRows(db.students)}</tbody>
                </table>
            </div>
        </div>
    `;
}

function renderKidRows(list) {
    return list.map(s => `
        <tr>
            <td><strong>${s.name}</strong></td>
            <td>${s.grade || "-"} (${s.age} yosh)</td>
            <td><span class="badge-blue">${s.club}</span></td>
            <td>${s.joinedDate} kuni qo'shildi</td>
            <td>${s.phone}</td>
            <td><button class="btn-danger-sm" onclick="deleteKid(${s.id})"><i class="ph ph-trash"></i></button></td>
        </tr>
    `).join("");
}

function filterKids() {
    const q = document.getElementById("kidSearch").value.toLowerCase();
    const list = db.students.filter(s => s.name.toLowerCase().includes(q) || s.club.toLowerCase().includes(q));
    document.getElementById("kidsTableBody").innerHTML = renderKidRows(list);
}

function deleteKid(id) {
    const kid = db.students.find(s => s.id === id);
    if (kid) {
        const club = db.clubs.find(c => c.name === kid.club);
        if (club && club.enrolled > 0) club.enrolled -= 1;
    }
    db.students = db.students.filter(s => s.id !== id);
    saveDb();
    renderStudents(document.getElementById("appView"));
    showToast("Bola ro'yxatdan o'chirildi");
}

function openAddChildModal(selectedClub = null) {
    openModal(selectedClub ? `${selectedClub} to'garagiga yozilish` : "To'garakka yozilish", `
        <form onsubmit="submitChild(event)">
            <div class="form-group">
                <label>Bolaning ism-familiyasi</label>
                <input type="text" id="kidName" required placeholder="Masalan: Azizbek Rasulov">
            </div>
            <div class="form-group">
                <label>Sinfi</label>
                <input type="text" id="kidGrade" required placeholder="Masalan: 6-A sinf" value="6-A sinf">
            </div>
            <div class="form-group">
                <label>Yoshi</label>
                <input type="number" id="kidAge" required min="5" max="18" value="12">
            </div>
            <div class="form-group">
                <label>To'garakni tanlang (6 xil)</label>
                <select id="kidClub">
                    ${db.clubs.map(c => `<option value="${c.name}" ${c.name === selectedClub ? "selected" : ""}>${c.name}</option>`).join("")}
                </select>
            </div>
            <div class="form-group">
                <label>Sana</label>
                <input type="text" id="kidDate" required value="3-dekabr">
            </div>
            <div class="form-group">
                <label>Telefon</label>
                <input type="text" id="kidPhone" required value="+998 90 ">
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Yozilishni tasdiqlash</button>
        </form>
    `);
}

function submitChild(e) {
    e.preventDefault();
    const name = document.getElementById("kidName").value.trim();
    const grade = document.getElementById("kidGrade").value.trim();
    const age = Number(document.getElementById("kidAge").value);
    const clubName = document.getElementById("kidClub").value;
    const joinedDate = document.getElementById("kidDate").value.trim();
    const phone = document.getElementById("kidPhone").value.trim();

    db.students.unshift({ id: Date.now(), name, grade, age, club: clubName, joinedDate, phone, present: true });

    const club = db.clubs.find(c => c.name === clubName);
    if (club && club.enrolled < club.capacity) club.enrolled += 1;

    const dayItem = db.dailyJoined.find(d => d.date === joinedDate);
    if (dayItem) {
        dayItem.count += 1;
        dayItem.note = `${dayItem.date}: ${dayItem.count} bola qo'shildi`;
    } else {
        db.dailyJoined.push({ date: joinedDate, count: 1, note: `${joinedDate}: 1 bola qo'shildi` });
    }

    saveDb();
    closeModal();
    navigateTo(activePage);
    showToast(`${name} "${clubName}" to'garagiga yozildi!`);
}

/* DARS JADVALI VA MASHG'ULOTLAR */
function renderSchedule(view) {
    view.innerHTML = `
        <div class="card">
            <div class="card-header"><span class="card-title">Dars jadvali</span></div>
            <div class="table-responsive">
                <table class="data-table">
                    <thead><tr><th>Kun</th><th>Sinf</th><th>Dars / Mashg'ulot</th><th>Vaqti</th><th>Xona / Zal</th></tr></thead>
                    <tbody>
                        ${db.classSchedule.map(cs => `
                            <tr>
                                <td><strong>${cs.day}</strong></td>
                                <td><span class="badge-blue">${cs.grade}</span></td>
                                <td><strong>${cs.subject}</strong></td>
                                <td>${cs.time}</td>
                                <td>${cs.room}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>

        <div class="card">
            <div class="card-header"><span class="card-title">To'garaklar mashg'ulot jadvali</span></div>
            <div class="table-responsive">
                <table class="data-table">
                    <thead><tr><th>Kun</th><th>Vaqt</th><th>To'garak</th><th>Murabbiy</th><th>Zal</th></tr></thead>
                    <tbody>
                        ${db.schedule.map(sc => `
                            <tr>
                                <td><strong>${sc.day}</strong></td>
                                <td>${sc.time}</td>
                                <td><span class="badge-green">${sc.club}</span></td>
                                <td>${sc.coach}</td>
                                <td>${sc.hall}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

/* SINFLARARO O'YINLAR (VOLEYBOL VA FUTBOL) */
function renderTournaments(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Sinflararo Voleybol va Futbol o'yinlari</strong>
            <button class="btn-primary" onclick="openAddMatchModal()"><i class="ph ph-plus"></i> O'yin qo'shish</button>
        </div>
        <div class="cards-3-grid">
            ${db.matches.map(m => `
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">${m.sport}</span>
                        <span class="${m.sport === 'Voleybol' ? 'badge-green' : 'badge-blue'}">${m.date}</span>
                    </div>
                    <p style="font-size:13px;font-weight:600;margin-bottom:6px;">${m.text}</p>
                    <p style="font-size:12.5px;color:var(--text-muted);">
                        Sinflar: <strong>${m.teams}</strong><br>
                        Vaqti: <strong>${m.time}</strong> • Joyi: <strong>${m.place}</strong>
                    </p>
                </div>
            `).join("")}
        </div>
    `;
}

function openAddMatchModal() {
    openModal("Yangi sinflararo o'yin qo'shish", `
        <form onsubmit="submitMatch(event)">
            <div class="form-group">
                <label>Sport turi</label>
                <select id="matchSport">
                    <option value="Voleybol">Voleybol</option>
                    <option value="Futbol">Futbol</option>
                </select>
            </div>
            <div class="form-group">
                <label>Sana</label>
                <input type="text" id="matchDate" required placeholder="Masalan: 15-dekabr">
            </div>
            <div class="form-group">
                <label>Qaysi sinflar o'ynaydi?</label>
                <input type="text" id="matchTeams" required placeholder="Masalan: 9-A sinf va 9-B sinf">
            </div>
            <div class="form-group">
                <label>Vaqti va joyi</label>
                <input type="text" id="matchTime" required value="15:30 • 2-zal">
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Saqlash</button>
        </form>
    `);
}

function submitMatch(e) {
    e.preventDefault();
    const sport = document.getElementById("matchSport").value;
    const date = document.getElementById("matchDate").value.trim();
    const teams = document.getElementById("matchTeams").value.trim();
    const timePlace = document.getElementById("matchTime").value.trim();
    const [time = "15:00", place = "Zal"] = timePlace.split("•").map(s => s.trim());

    db.matches.unshift({
        id: Date.now(),
        sport,
        date,
        teams,
        time,
        place,
        text: `${date} kuni ${teams} ${sport.toLowerCase()} o'ynaydi`
    });

    saveDb();
    closeModal();
    navigateTo(activePage);
    showToast(`${sport} o'yini qo'shildi!`);
}

/* MURABBIYLAR */
function renderCoaches(view) {
    view.innerHTML = `
        <div class="cards-3-grid">
            ${db.coaches.map(co => `
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">${co.name}</span>
                        <span class="badge-green">${co.club}</span>
                    </div>
                    <p style="font-size:12.5px;color:var(--text-muted);">
                        Tajriba: <strong>${co.experience}</strong><br>
                        Telefon: <strong>${co.phone}</strong>
                    </p>
                </div>
            `).join("")}
        </div>
    `;
}

/* SPORT ZALLARI */
function renderVenues(view) {
    view.innerHTML = `
        <div class="cards-3-grid">
            ${db.venues.map(v => `
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">${v.name}</span>
                        <span class="badge-blue">${v.status}</span>
                    </div>
                    <p style="font-size:12.5px;color:var(--text-muted);">
                        Maydoni: <strong>${v.area}</strong> • Sig'imi: <strong>${v.capacity}</strong>
                    </p>
                </div>
            `).join("")}
        </div>
    `;
}

/* DAVOMAT */
function renderAttendance(view) {
    view.innerHTML = `
        <div class="card">
            <div class="card-header"><span class="card-title">Bolalar davomati</span></div>
            <div class="list-stack">
                ${db.students.map(s => `
                    <div class="info-row">
                        <div class="info-row-main">
                            <strong>${s.name} (${s.grade || ""})</strong>
                            <span>${s.club} • ${s.age} yosh</span>
                        </div>
                        <button class="btn-soft" onclick="togglePresent(${s.id})">
                            ${s.present ? "Keldi ✓" : "Kelmadi ✕"}
                        </button>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function togglePresent(id) {
    const kid = db.students.find(s => s.id === id);
    if (!kid) return;
    kid.present = !kid.present;
    saveDb();
    renderAttendance(document.getElementById("appView"));
    showToast(`${kid.name}: ${kid.present ? "Keldi" : "Kelmadi"} deb belgilandi`);
}

/* PRELOADER VA ISHGA TUSHIRISH */
function runPreloader() {
    const preloader = document.getElementById("preloader");
    const bar = document.getElementById("loaderProgressBar");
    const pct = document.getElementById("loaderPercent");
    if (!preloader) return;

    let val = 0;
    const timer = setInterval(() => {
        val += 20;
        if (val >= 100) {
            val = 100;
            clearInterval(timer);
            if (bar) bar.style.width = "100%";
            if (pct) pct.textContent = "100%";
            setTimeout(() => preloader.classList.add("hidden"), 200);
        } else {
            if (bar) bar.style.width = val + "%";
            if (pct) pct.textContent = val + "%";
        }
    }, 70);
}

document.addEventListener("DOMContentLoaded", () => {
    runPreloader();

    document.querySelectorAll(".nav-item").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navigateTo(link.dataset.page);
        });
    });

    document.getElementById("toggleSidebar").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("collapsed");
    });

    const overlay = document.getElementById("sidebarOverlay");
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("mobile-open");
        if (overlay) overlay.classList.toggle("active");
    });
    if (overlay) overlay.addEventListener("click", closeMobileSidebar);

    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
        if (e.target.id === "modalBackdrop") closeModal();
    });

    navigateTo("dashboard");
});


/* KUNDUZGI (QUYOSH) VA KECHQURUNGI (OY) REJIM */
const THEME_KEY = "sportf41_theme_mode";

function applyThemeMode(mode) {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark-mode", isDark);

    const icon = document.getElementById("themeIcon");
    if (icon) {
        icon.className = isDark ? "ph ph-sun" : "ph ph-moon";
    }
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
}

function initThemeToggle() {
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    applyThemeMode(savedTheme);

    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
        btn.addEventListener("click", () => {
            const nextMode = document.body.classList.contains("dark-mode") ? "light" : "dark";
            applyThemeMode(nextMode);
            showToast(nextMode === "dark" ? "Kechqurungi (oy) rejim yoqildi" : "Kunduzgi (quyosh) rejim yoqildi");
        });
    }
}

document.addEventListener("DOMContentLoaded", initThemeToggle);z