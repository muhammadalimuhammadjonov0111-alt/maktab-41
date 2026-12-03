// Sportf-41 CRM — To'liq interaktiv boshqaruv mantig'i

const STORAGE_KEY = "sportf41_crm_state_v1";
let crmData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(DEFAULT_CRM_DATA);
let currentPage = "dashboard";
let chartInstances = [];

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(crmData));
    updateTopBalance();
}

function formatSum(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<i class="ph ph-check-circle" style="color:#10b981;font-size:18px;"></i><span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3200);
}

function openModal(title, htmlContent) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = htmlContent;
    document.getElementById("modalBackdrop").classList.add("open");
}

function closeModal() {
    document.getElementById("modalBackdrop").classList.remove("open");
}

function updateTopBalance() {
    const el = document.getElementById("topBalanceValue");
    if (el) el.textContent = formatSum(crmData.balance);
}

const PAGE_TITLES = {
    dashboard: "Bosh sahifa",
    leads: "Mijozlar va bitimlar",
    schedule: "Dars jadvali",
    students: "O'quvchilar",
    groups: "Guruhlar",
    staff: "Xodimlar",
    venues: "Maydonchalar",
    subscriptions: "Abonementlar",
    discounts: "Imtiyozlar",
    finances: "Moliya",
    analytics: "Analitika",
    reports: "Hisobotlar",
    notifications: "Bildirishnomalar",
    help: "Yordam markazi",
    support: "Qo'llab-quvvatlash chati"
};

function navigateTo(page) {
    currentPage = page;
    document.getElementById("pageTitle").textContent = PAGE_TITLES[page] || "Bosh sahifa";

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    document.getElementById("sidebar").classList.remove("mobile-open");

    // Eski Chart.js grafiklarini tozalash
    chartInstances.forEach(ch => ch.destroy());
    chartInstances = [];

    const view = document.getElementById("appView");
    switch (page) {
        case "dashboard": renderDashboard(view); break;
        case "leads": renderLeads(view); break;
        case "schedule": renderSchedule(view); break;
        case "students": renderStudents(view); break;
        case "groups": renderGroups(view); break;
        case "staff": renderStaff(view); break;
        case "venues": renderVenues(view); break;
        case "subscriptions": renderSubscriptions(view); break;
        case "discounts": renderDiscounts(view); break;
        case "finances": renderFinances(view); break;
        case "analytics": renderAnalytics(view); break;
        case "reports": renderReports(view); break;
        case "notifications": renderNotifications(view); break;
        case "help": renderHelp(view); break;
        case "support": renderSupport(view); break;
        default: renderDashboard(view);
    }
}

/* ================= 1. BOSH SAHIFA (DASHBOARD) ================= */
function renderDashboard(view) {
    const activeSubs = crmData.subscriptions.reduce((acc, s) => acc + s.activeUsers, 0);

    view.innerHTML = `
        <!-- 6 TA KPI KARTA -->
        <div class="kpi-grid">
            <div class="kpi-card" onclick="navigateTo('students')">
                <div class="kpi-icon purple"><i class="ph ph-users"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Jami o'quvchilar</div>
                    <div class="kpi-value">1 280</div>
                    <div class="kpi-delta">+12 hafta davomida</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('groups')">
                <div class="kpi-icon green"><i class="ph ph-users-three"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Guruhlar</div>
                    <div class="kpi-value">28</div>
                    <div class="kpi-delta">+2 hafta davomida</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('subscriptions')">
                <div class="kpi-icon blue"><i class="ph ph-ticket"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Faol abonementlar</div>
                    <div class="kpi-value">${activeSubs}</div>
                    <div class="kpi-delta">+9% o'tgan oyga nisbatan</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('finances')">
                <div class="kpi-icon amber"><i class="ph ph-currency-circle-dollar"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Oylik tushum</div>
                    <div class="kpi-value">124.5 mln</div>
                    <div class="kpi-delta">+18% o'tgan oyga nisbatan</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('leads')">
                <div class="kpi-icon indigo"><i class="ph ph-lightning"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Yangi lidlar</div>
                    <div class="kpi-value">${161 + crmData.leads.length}</div>
                    <div class="kpi-delta">+23 hafta davomida</div>
                </div>
            </div>
            <div class="kpi-card" onclick="navigateTo('analytics')">
                <div class="kpi-icon cyan"><i class="ph ph-trophy"></i></div>
                <div class="kpi-content">
                    <div class="kpi-title">Mijozga konversiya</div>
                    <div class="kpi-value">23%</div>
                    <div class="kpi-delta">+4% o'tgan oyga nisbatan</div>
                </div>
            </div>
        </div>

        <!-- O'RTA 3 USTUNLI BLOK -->
        <div class="dashboard-mid-grid">
            <!-- To'lovlar dinamikasi -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">To'lovlar dinamikasi</span>
                    <select id="paymentChartMode" class="btn-outline" style="padding:4px 8px;font-size:12px;">
                        <option value="days">Kunlar bo'yicha</option>
                        <option value="weeks">Haftalar bo'yicha</option>
                    </select>
                </div>
                <div class="chart-big-num">
                    <strong>125 000 000 so'm</strong>
                    <span class="badge-green">+19%</span>
                </div>
                <div class="chart-wrapper">
                    <canvas id="paymentsLineChart"></canvas>
                </div>
            </div>

            <!-- Guruhlar to'lishi -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Guruhlar bandligi</span>
                    <button class="link-btn" onclick="navigateTo('groups')">Barchasi</button>
                </div>
                <div class="donut-container">
                    <div class="donut-box">
                        <canvas id="groupsDonutChart"></canvas>
                        <div class="donut-center">
                            <strong>72%</strong>
                            <span>O'rtacha</span>
                        </div>
                    </div>
                    <div class="donut-legend">
                        <div class="legend-item">
                            <span class="legend-dot" style="background:#4f46e5;"></span>
                            <div><strong>To'lgan (72%)</strong><span>20 ta guruh</span></div>
                        </div>
                        <div class="legend-item">
                            <span class="legend-dot" style="background:#06b6d4;"></span>
                            <div><strong>Qisman (18%)</strong><span>5 ta guruh</span></div>
                        </div>
                        <div class="legend-item">
                            <span class="legend-dot" style="background:#f59e0b;"></span>
                            <div><strong>Kam (7%)</strong><span>2 ta guruh</span></div>
                        </div>
                        <div class="legend-item">
                            <span class="legend-dot" style="background:#f87171;"></span>
                            <div><strong>Bo'sh (3%)</strong><span>1 ta guruh</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bugungi dars jadvali -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Bugungi dars jadvali</span>
                    <button class="link-btn" onclick="navigateTo('schedule')">To'liq jadval</button>
                </div>
                <div class="schedule-list">
                    ${crmData.schedule.slice(0, 4).map(s => `
                        <div class="schedule-row">
                            <span class="sched-time">${s.time}</span>
                            <div class="sched-info">
                                <strong>${s.group}</strong>
                                <span>${s.coach}</span>
                            </div>
                            <span class="hall-pill">${s.hall}</span>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>

        <!-- PASTKI 4 USTUNLI BLOK -->
        <div class="dashboard-bottom-grid">
            <!-- So'nggi to'lovlar -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">So'nggi to'lovlar</span>
                    <button class="link-btn" onclick="navigateTo('finances')">Barcha to'lovlar</button>
                </div>
                <div class="list-stack">
                    ${crmData.payments.slice(0, 3).map(p => `
                        <div class="person-row">
                            <img src="${p.avatar}" alt="${p.client}">
                            <div class="person-meta">
                                <strong>${p.client}</strong>
                                <span>${p.sub}</span>
                            </div>
                            <div class="payment-right">
                                <strong>${formatSum(p.amount)}</strong>
                                <span class="badge-green">${p.status}</span>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- Yangi lidlar -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Yangi lidlar</span>
                    <button class="link-btn" onclick="navigateTo('leads')">Barcha lidlar</button>
                </div>
                <div class="list-stack">
                    ${crmData.leads.slice(0, 3).map(l => `
                        <div class="person-row">
                            <img src="${l.avatar}" alt="${l.name}">
                            <div class="person-meta">
                                <strong>${l.name}</strong>
                                <span>${l.sport}</span>
                            </div>
                            <span class="badge-blue">${l.stage}</span>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- Menejer vazifalari -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Menejer vazifalari</span>
                    <button class="link-btn" onclick="openAddTaskModal()">+ Vazifa</button>
                </div>
                <div class="list-stack">
                    ${crmData.tasks.map(t => `
                        <label class="task-row ${t.done ? 'done' : ''}">
                            <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${t.id})">
                            <div class="task-text">
                                <strong>${t.title}</strong>
                                <span>${t.time}</span>
                            </div>
                        </label>
                    `).join("")}
                </div>
            </div>

            <!-- Moliya -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Moliya</span>
                    <button class="link-btn" onclick="navigateTo('finances')">Batafsil</button>
                </div>
                <div class="finance-balance-row">
                    <div>
                        <small>Joriy balans</small>
                        <strong style="color:${crmData.balance < 0 ? 'var(--red)' : 'var(--green)'}">${formatSum(crmData.balance)}</strong>
                    </div>
                    <button class="btn-soft" onclick="openTopUpModal()">To'ldirish</button>
                </div>
                <div class="finance-stat-line">
                    <span>May oyi tushumlari</span>
                    <span class="text-green">${formatSum(crmData.incomeMonth)}</span>
                </div>
                <div class="finance-stat-line">
                    <span>May oyi xarajatlari</span>
                    <span class="text-red">${formatSum(crmData.expenseMonth)}</span>
                </div>
                <div class="finance-stat-line" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--border-color);">
                    <span>Mijozlar qarzdorligi</span>
                    <span class="text-red">${formatSum(crmData.clientDebt)}</span>
                </div>
            </div>
        </div>

        <!-- FAOLLIK LENTASI -->
        <div class="card">
            <div class="card-header">
                <span class="card-title">So'nggi faollik</span>
                <button class="link-btn" onclick="navigateTo('notifications')">Barcha harakatlar</button>
            </div>
            <div class="activity-grid">
                ${crmData.activities.map(a => `
                    <div class="activity-item">
                        <div class="act-icon kpi-icon ${a.color}"><i class="ph ${a.icon}"></i></div>
                        <div class="act-info">
                            <strong>${a.title}</strong>
                            <span>${a.desc}</span>
                            <time>${a.time}</time>
                        </div>
                    </div>
                `).join("")}
            </div>
        </div>
    `;

    initDashboardCharts();
}

function initDashboardCharts() {
    const lineCtx = document.getElementById("paymentsLineChart");
    if (lineCtx) {
        const lineChart = new Chart(lineCtx, {
            type: "line",
            data: {
                labels: ["1-may", "6-may", "11-may", "16-may", "21-may", "26-may", "31-may"],
                datasets: [{
                    label: "Tushum (mln so'm)",
                    data: [12, 18, 15, 22, 19, 25, 31],
                    borderColor: "#5850ec",
                    backgroundColor: "rgba(88, 80, 236, 0.12)",
                    borderWidth: 2.5,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { font: { size: 11 } } },
                    y: { grid: { color: "#f1f5f9" }, ticks: { font: { size: 11 } } }
                }
            }
        });
        chartInstances.push(lineChart);

        const modeSel = document.getElementById("paymentChartMode");
        if (modeSel) {
            modeSel.addEventListener("change", (e) => {
                if (e.target.value === "weeks") {
                    lineChart.data.labels = ["1-hafta", "2-hafta", "3-hafta", "4-hafta"];
                    lineChart.data.datasets[0].data = [28, 34, 29, 42];
                } else {
                    lineChart.data.labels = ["1-may", "6-may", "11-may", "16-may", "21-may", "26-may", "31-may"];
                    lineChart.data.datasets[0].data = [12, 18, 15, 22, 19, 25, 31];
                }
                lineChart.update();
            });
        }
    }

    const donutCtx = document.getElementById("groupsDonutChart");
    if (donutCtx) {
        const donutChart = new Chart(donutCtx, {
            type: "doughnut",
            data: {
                labels: ["To'lgan", "Qisman", "Kam", "Bo'sh"],
                datasets: [{
                    data: [72, 18, 7, 3],
                    backgroundColor: ["#4f46e5", "#06b6d4", "#f59e0b", "#f87171"],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "72%",
                plugins: { legend: { display: false } }
            }
        });
        chartInstances.push(donutChart);
    }
}

function toggleTask(id) {
    const task = crmData.tasks.find(t => t.id === id);
    if (task) {
        task.done = !task.done;
        saveState();
        renderDashboard(document.getElementById("appView"));
        showToast(task.done ? "Vazifa bajarildi deb belgilandi!" : "Vazifa qayta ochildi");
    }
}

function openAddTaskModal() {
    openModal("Yangi vazifa qo'shish", `
        <form onsubmit="submitNewTask(event)">
            <div class="form-group">
                <label>Vazifa nomi</label>
                <input type="text" id="newTaskTitle" required placeholder="Masalan: Ota-onaga qo'ng'iroq qilish">
            </div>
            <div class="form-group">
                <label>Muddati</label>
                <input type="text" id="newTaskTime" required value="Bugun, 17:30">
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Saqlash</button>
        </form>
    `);
}

function submitNewTask(e) {
    e.preventDefault();
    const title = document.getElementById("newTaskTitle").value;
    const time = document.getElementById("newTaskTime").value;
    crmData.tasks.unshift({ id: Date.now(), title, time, done: false });
    saveState();
    closeModal();
    navigateTo(currentPage);
    showToast("Yangi vazifa qo'shildi");
}

function openTopUpModal() {
    openModal("Tashkilot balansini to'ldirish", `
        <form onsubmit="submitTopUp(event)">
            <div class="form-group">
                <label>To'ldirish summasi (so'm)</label>
                <input type="number" id="topUpAmount" required min="10000" step="10000" value="1000000">
            </div>
            <div class="form-group">
                <label>To'lov turi</label>
                <select id="topUpMethod">
                    <option>Hisob raqam (Bank o'tkazmasi)</option>
                    <option>Korporativ karta</option>
                    <option>Payme Business</option>
                </select>
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Balansni to'ldirish</button>
        </form>
    `);
}

function submitTopUp(e) {
    e.preventDefault();
    const amt = Number(document.getElementById("topUpAmount").value);
    crmData.balance += amt;
    crmData.incomeMonth += amt;
    saveState();
    closeModal();
    navigateTo(currentPage);
    showToast(`Balans ${formatSum(amt)} ga to'ldirildi!`);
}

/* ================= 2. MIJOZLAR VA BITIMLAR (KANBAN) ================= */
function renderLeads(view) {
    const stages = ["Yangi", "Sinov darsi", "Muzokara", "To'lov kutilmoqda"];
    view.innerHTML = `
        <div class="page-toolbar">
            <div>
                <strong>Savdo voronkasi (CRM)</strong>
                <span style="color:var(--text-muted);font-size:12.5px;margin-left:8px;">Jami ${crmData.leads.length} ta faol bitim</span>
            </div>
            <button class="btn-primary" onclick="openAddLeadModal()"><i class="ph ph-plus"></i> Yangi lid qo'shish</button>
        </div>
        <div class="kanban-grid">
            ${stages.map(stage => {
                const items = crmData.leads.filter(l => l.stage === stage);
                return `
                    <div class="kanban-col">
                        <div class="kanban-col-header">
                            <span>${stage}</span>
                            <span class="badge-blue">${items.length}</span>
                        </div>
                        ${items.map(l => `
                            <div class="kanban-card">
                                <div class="person-row">
                                    <img src="${l.avatar}" alt="${l.name}">
                                    <div class="person-meta">
                                        <strong>${l.name}</strong>
                                        <span>${l.sport}</span>
                                    </div>
                                </div>
                                <div style="font-size:12px;color:#4b5563;"><i class="ph ph-phone"></i> ${l.phone}</div>
                                <div class="kanban-card-actions">
                                    <span style="font-size:11px;color:#9ca3af;">${l.date}</span>
                                    <div style="display:flex;gap:4px;">
                                        <button class="btn-soft" style="padding:3px 7px;font-size:11px;" onclick="advanceLeadStage(${l.id})" title="Keyingi bosqichga o'tkazish">Keyingi →</button>
                                        <button class="btn-danger-sm" onclick="deleteLead(${l.id})" title="O'chirish"><i class="ph ph-trash"></i></button>
                                    </div>
                                </div>
                            </div>
                        `).join("")}
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

function advanceLeadStage(id) {
    const stages = ["Yangi", "Sinov darsi", "Muzokara", "To'lov kutilmoqda"];
    const lead = crmData.leads.find(l => l.id === id);
    if (!lead) return;
    const idx = stages.indexOf(lead.stage);
    if (idx < stages.length - 1) {
        lead.stage = stages[idx + 1];
        saveState();
        renderLeads(document.getElementById("appView"));
        showToast(`${lead.name} "${lead.stage}" bosqichiga o'tdi`);
    } else {
        // O'quvchilar safiga o'tkazish
        crmData.students.unshift({
            id: Date.now(),
            name: lead.name,
            age: 12,
            group: lead.sport,
            phone: lead.phone,
            sub: "8 ta mashg'ulot",
            remaining: 8,
            status: "Faol",
            avatar: lead.avatar
        });
        crmData.leads = crmData.leads.filter(l => l.id !== id);
        saveState();
        renderLeads(document.getElementById("appView"));
        showToast(`${lead.name} muvaffaqiyatli o'quvchilar safiga qo'shildi!`);
    }
}

function deleteLead(id) {
    crmData.leads = crmData.leads.filter(l => l.id !== id);
    saveState();
    renderLeads(document.getElementById("appView"));
    showToast("Bitim o'chirildi");
}

function openAddLeadModal() {
    openModal("Yangi mijoz (lid) qo'shish", `
        <form onsubmit="submitNewLead(event)">
            <div class="form-group">
                <label>F.I.Sh.</label>
                <input type="text" id="leadName" required placeholder="Masalan: Alisher Karimov">
            </div>
            <div class="form-group">
                <label>Yo'nalish / Guruh</label>
                <input type="text" id="leadSport" required placeholder="Masalan: Futbol, 2014 guruhi">
            </div>
            <div class="form-group">
                <label>Telefon raqami</label>
                <input type="text" id="leadPhone" required value="+998 90 ">
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Qo'shish</button>
        </form>
    `);
}

function submitNewLead(e) {
    e.preventDefault();
    const name = document.getElementById("leadName").value;
    const sport = document.getElementById("leadSport").value;
    const phone = document.getElementById("leadPhone").value;
    crmData.leads.unshift({
        id: Date.now(),
        name,
        sport,
        phone,
        stage: "Yangi",
        date: "Hozirgina",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4f46e5&color=fff`
    });
    saveState();
    closeModal();
    renderLeads(document.getElementById("appView"));
    showToast("Yangi lid voronkaga qo'shildi");
}

/* ================= 3. DARS JADVALI ================= */
function renderSchedule(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <div style="display:flex;gap:10px;align-items:center;">
                <strong>Haftalik mashg'ulotlar jadvali</strong>
                <select id="dayFilter" class="btn-outline" onchange="filterScheduleTable()">
                    <option value="all">Barcha kunlar</option>
                    <option value="Dushanba">Dushanba</option>
                    <option value="Seshanba">Seshanba</option>
                    <option value="Chorshanba">Chorshanba</option>
                </select>
            </div>
            <button class="btn-primary" onclick="openAddScheduleModal()"><i class="ph ph-plus"></i> Mashg'ulot qo'shish</button>
        </div>
        <div class="card">
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Hafta kuni</th>
                            <th>Vaqt</th>
                            <th>Guruh</th>
                            <th>Murabbiy</th>
                            <th>Zal / Maydon</th>
                            <th>Amal</th>
                        </tr>
                    </thead>
                    <tbody id="scheduleTableBody">
                        ${renderScheduleRows(crmData.schedule)}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderScheduleRows(list) {
    return list.map(s => `
        <tr>
            <td><strong>${s.day}</strong></td>
            <td><span class="badge-blue">${s.time}</span></td>
            <td>${s.group}</td>
            <td>${s.coach}</td>
            <td><span class="hall-pill">${s.hall}</span></td>
            <td><button class="btn-danger-sm" onclick="deleteSchedule(${s.id})">O'chirish</button></td>
        </tr>
    `).join("");
}

function filterScheduleTable() {
    const val = document.getElementById("dayFilter").value;
    const filtered = val === "all" ? crmData.schedule : crmData.schedule.filter(s => s.day === val);
    document.getElementById("scheduleTableBody").innerHTML = renderScheduleRows(filtered);
}

function deleteSchedule(id) {
    crmData.schedule = crmData.schedule.filter(s => s.id !== id);
    saveState();
    renderSchedule(document.getElementById("appView"));
    showToast("Mashg'ulot jadvaldan o'chirildi");
}

function openAddScheduleModal() {
    openModal("Jadvalga yangi mashg'ulot qo'shish", `
        <form onsubmit="submitNewSchedule(event)">
            <div class="form-group">
                <label>Hafta kuni</label>
                <select id="schDay">
                    <option>Dushanba</option>
                    <option>Seshanba</option>
                    <option>Chorshanba</option>
                    <option>Payshanba</option>
                    <option>Juma</option>
                    <option>Shanba</option>
                </select>
            </div>
            <div class="form-group">
                <label>Vaqti</label>
                <input type="text" id="schTime" required value="14:00 – 15:30">
            </div>
            <div class="form-group">
                <label>Guruh nomi</label>
                <input type="text" id="schGroup" required placeholder="Masalan: Suzish, 2015 guruhi">
            </div>
            <div class="form-group">
                <label>Murabbiy</label>
                <input type="text" id="schCoach" required value="Murabbiy: Ivanov I.">
            </div>
            <div class="form-group">
                <label>Zal</label>
                <input type="text" id="schHall" required value="1-zal">
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Jadvalga qo'shish</button>
        </form>
    `);
}

function submitNewSchedule(e) {
    e.preventDefault();
    crmData.schedule.push({
        id: Date.now(),
        day: document.getElementById("schDay").value,
        time: document.getElementById("schTime").value,
        group: document.getElementById("schGroup").value,
        coach: document.getElementById("schCoach").value,
        hall: document.getElementById("schHall").value
    });
    saveState();
    closeModal();
    renderSchedule(document.getElementById("appView"));
    showToast("Yangi mashg'ulot jadvalga qo'shildi");
}

/* ================= 4. O'QUVCHILAR ================= */
function renderStudents(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <div class="search-box">
                <i class="ph ph-magnifying-glass"></i>
                <input type="text" id="studentSearch" placeholder="Ism, guruh yoki telefon bo'yicha qidirish..." oninput="filterStudents()">
            </div>
            <button class="btn-primary" onclick="openAddStudentModal()"><i class="ph ph-user-plus"></i> O'quvchi qo'shish</button>
        </div>
        <div class="card">
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>O'quvchi</th>
                            <th>Yoshi</th>
                            <th>Guruh</th>
                            <th>Telefon</th>
                            <th>Abonement</th>
                            <th>Qolgan dars</th>
                            <th>Holat</th>
                            <th>Amal</th>
                        </tr>
                    </thead>
                    <tbody id="studentsTableBody">
                        ${renderStudentsRows(crmData.students)}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderStudentsRows(list) {
    return list.map(st => {
        const badgeClass = st.status === "Faol" ? "badge-green" : (st.status === "Tugamoqda" ? "badge-amber" : "badge-red");
        return `
            <tr>
                <td>
                    <div class="person-row">
                        <img src="${st.avatar}" alt="${st.name}">
                        <strong>${st.name}</strong>
                    </div>
                </td>
                <td>${st.age} yosh</td>
                <td>${st.group}</td>
                <td>${st.phone}</td>
                <td>${st.sub}</td>
                <td><strong>${st.remaining} ta</strong></td>
                <td><span class="${badgeClass}">${st.status}</span></td>
                <td>
                    <button class="btn-soft" onclick="markAttendance(${st.id})" title="Davomat belgilash (-1 dars)">Davomat</button>
                </td>
            </tr>
        `;
    }).join("");
}

function filterStudents() {
    const q = document.getElementById("studentSearch").value.toLowerCase();
    const filtered = crmData.students.filter(s =>
        s.name.toLowerCase().includes(q) || s.group.toLowerCase().includes(q) || s.phone.includes(q)
    );
    document.getElementById("studentsTableBody").innerHTML = renderStudentsRows(filtered);
}

function markAttendance(id) {
    const st = crmData.students.find(s => s.id === id);
    if (!st) return;
    if (st.remaining > 0) {
        st.remaining -= 1;
        st.status = st.remaining === 0 ? "Qarzdor" : (st.remaining <= 2 ? "Tugamoqda" : "Faol");
        saveState();
        renderStudents(document.getElementById("appView"));
        showToast(`${st.name}: davomat belgilandi. Qoldi: ${st.remaining} ta dars`);
    } else {
        showToast(`${st.name} abonementida dars qolmagan!`);
    }
}

function openAddStudentModal() {
    openModal("Yangi o'quvchini ro'yxatga olish", `
        <form onsubmit="submitNewStudent(event)">
            <div class="form-group">
                <label>F.I.Sh.</label>
                <input type="text" id="stName" required placeholder="Masalan: Rustamov Sardor">
            </div>
            <div class="form-group">
                <label>Yoshi</label>
                <input type="number" id="stAge" required min="4" max="65" value="12">
            </div>
            <div class="form-group">
                <label>Guruh</label>
                <select id="stGroup">
                    ${crmData.groups.map(g => `<option>${g.name}</option>`).join("")}
                </select>
            </div>
            <div class="form-group">
                <label>Telefon</label>
                <input type="text" id="stPhone" required value="+998 90 ">
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Saqlash</button>
        </form>
    `);
}

function submitNewStudent(e) {
    e.preventDefault();
    const name = document.getElementById("stName").value;
    crmData.students.unshift({
        id: Date.now(),
        name,
        age: Number(document.getElementById("stAge").value),
        group: document.getElementById("stGroup").value,
        phone: document.getElementById("stPhone").value,
        sub: "8 ta mashg'ulot",
        remaining: 8,
        status: "Faol",
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=10b981&color=fff`
    });
    saveState();
    closeModal();
    renderStudents(document.getElementById("appView"));
    showToast("Yangi o'quvchi ro'yxatga olindi");
}

/* ================= 5. GURUHLAR ================= */
function renderGroups(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Sport guruhlari va to'lish darajasi</strong>
            <button class="btn-primary" onclick="openAddGroupModal()"><i class="ph ph-plus"></i> Yangi guruh</button>
        </div>
        <div class="cards-3-grid">
            ${crmData.groups.map(g => {
                const pct = Math.round((g.enrolled / g.capacity) * 100);
                return `
                    <div class="card">
                        <div class="card-header">
                            <span class="card-title">${g.name}</span>
                            <span class="hall-pill">${g.hall}</span>
                        </div>
                        <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:6px;">
                            <div><i class="ph ph-user"></i> Murabbiy: <strong>${g.coach}</strong></div>
                            <div><i class="ph ph-clock"></i> Jadval: ${g.schedule}</div>
                        </div>
                        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                        <div style="display:flex;justify-content:space-between;font-size:12px;">
                            <span>O'quvchilar: <strong>${g.enrolled} / ${g.capacity}</strong></span>
                            <span class="badge-blue">${pct}% to'lgan</span>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

function openAddGroupModal() {
    openModal("Yangi guruh ochish", `
        <form onsubmit="submitNewGroup(event)">
            <div class="form-group"><label>Guruh nomi</label><input type="text" id="grName" required placeholder="Masalan: Suzish, 2016"></div>
            <div class="form-group"><label>Murabbiy</label><input type="text" id="grCoach" required value="Ivanov I."></div>
            <div class="form-group"><label>Zal</label><input type="text" id="grHall" required value="1-zal"></div>
            <div class="form-group"><label>Maksimal o'rinlar soni</label><input type="number" id="grCap" required value="20"></div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Guruhni yaratish</button>
        </form>
    `);
}

function submitNewGroup(e) {
    e.preventDefault();
    crmData.groups.push({
        id: Date.now(),
        name: document.getElementById("grName").value,
        coach: document.getElementById("grCoach").value,
        hall: document.getElementById("grHall").value,
        schedule: "Du, Cho • 15:00",
        enrolled: 1,
        capacity: Number(document.getElementById("grCap").value),
        status: "Kam"
    });
    saveState();
    closeModal();
    renderGroups(document.getElementById("appView"));
    showToast("Yangi guruh ochildi");
}

/* ================= 6. XODIMLAR ================= */
function renderStaff(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Murabbiylar va ma'muriyat xodimlari</strong>
            <button class="btn-primary" onclick="showToast('Yangi xodim qo\'shish formasi ochildi')"><i class="ph ph-plus"></i> Xodim qo'shish</button>
        </div>
        <div class="card">
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr><th>F.I.Sh.</th><th>Lavozimi</th><th>Telefon</th><th>Biriktirilgan guruhlar</th><th>Oylik maosh</th><th>Holati</th></tr>
                    </thead>
                    <tbody>
                        ${crmData.staff.map(s => `
                            <tr>
                                <td><strong>${s.name}</strong></td>
                                <td>${s.role}</td>
                                <td>${s.phone}</td>
                                <td>${s.groupsCount}</td>
                                <td>${s.salary}</td>
                                <td><span class="${s.status === 'Ishda' ? 'badge-green' : 'badge-amber'}">${s.status}</span></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

/* ================= 7. MAYDONCHALAR ================= */
function renderVenues(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Sport zallari va maydonchalar</strong>
            <button class="btn-primary" onclick="showToast('Zal bron qilish oynasi faollashtirildi')"><i class="ph ph-calendar-plus"></i> Zalni bron qilish</button>
        </div>
        <div class="cards-3-grid">
            ${crmData.venues.map(v => `
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">${v.name}</span>
                    </div>
                    <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">
                        Maydoni: <strong>${v.area}</strong> • Sig'imi: <strong>${v.capacity}</strong><br>
                        Ijara narxi: <strong>${v.priceHour}</strong>
                    </p>
                    <div><span class="${v.status.includes("Bo'sh") ? 'badge-green' : 'badge-amber'}">${v.status}</span></div>
                </div>
            `).join("")}
        </div>
    `;
}

/* ================= 8. ABONEMENTLAR ================= */
function renderSubscriptions(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Abonement tariflari</strong>
            <button class="btn-primary" onclick="openAddSubModal()"><i class="ph ph-plus"></i> Yangi tarif</button>
        </div>
        <div class="cards-3-grid">
            ${crmData.subscriptions.map(s => `
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">${s.name}</span>
                        <span class="badge-blue">${s.days} kun</span>
                    </div>
                    <div style="font-size:22px;font-weight:800;margin:8px 0;color:var(--primary);">${formatSum(s.price)}</div>
                    <div style="font-size:12.5px;color:var(--text-muted);">
                        Mashg'ulotlar soni: <strong>${s.lessons} ta</strong><br>
                        Faol foydalanuvchilar: <strong>${s.activeUsers} nafar</strong>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

function openAddSubModal() {
    openModal("Yangi abonement tarifi", `
        <form onsubmit="submitNewSub(event)">
            <div class="form-group"><label>Tarif nomi</label><input type="text" id="subName" required placeholder="Masalan: Individual (10 ta dars)"></div>
            <div class="form-group"><label>Mashg'ulotlar soni</label><input type="number" id="subLessons" required value="10"></div>
            <div class="form-group"><label>Narxi (so'm)</label><input type="number" id="subPrice" required value="1200000"></div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">Tarifni saqlash</button>
        </form>
    `);
}

function submitNewSub(e) {
    e.preventDefault();
    crmData.subscriptions.push({
        id: Date.now(),
        name: document.getElementById("subName").value,
        lessons: Number(document.getElementById("subLessons").value),
        days: 30,
        price: Number(document.getElementById("subPrice").value),
        activeUsers: 1
    });
    saveState();
    closeModal();
    renderSubscriptions(document.getElementById("appView"));
    showToast("Yangi abonement tarifi yaratildi");
}

/* ================= 9. IMTIYOZLAR ================= */
function renderDiscounts(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Chegirmalar va imtiyozlar tizimi</strong>
            <button class="btn-primary" onclick="showToast('Yangi imtiyoz shabloni qo\'shildi')"><i class="ph ph-percent"></i> Imtiyoz yaratish</button>
        </div>
        <div class="card">
            <div class="table-responsive">
                <table class="data-table">
                    <thead><tr><th>Imtiyoz nomi</th><th>Chegirma miqdori</th><th>Taqdim etish sharti</th><th>Foydalanuvchilar</th></tr></thead>
                    <tbody>
                        ${crmData.discounts.map(d => `
                            <tr>
                                <td><strong>${d.name}</strong></td>
                                <td><span class="badge-green">${d.percent}</span></td>
                                <td>${d.condition}</td>
                                <td>${d.usedCount} nafar o'quvchi</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

/* ================= 10. MOLIYA ================= */
function renderFinances(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <div>
                <strong>Kassa va to'lovlar tarixi</strong>
                <span style="margin-left:12px;" class="badge-green">Tushum: ${formatSum(crmData.incomeMonth)}</span>
            </div>
            <div style="display:flex;gap:8px;">
                <button class="btn-outline" onclick="openTopUpModal()">Balansni to'ldirish</button>
                <button class="btn-primary" onclick="openAddPaymentModal()"><i class="ph ph-plus"></i> To'lov qabul qilish</button>
            </div>
        </div>
        <div class="card">
            <div class="table-responsive">
                <table class="data-table">
                    <thead><tr><th>Mijoz</th><th>Abonement</th><th>To'lov usuli</th><th>Sana</th><th>Summa</th><th>Holat</th></tr></thead>
                    <tbody>
                        ${crmData.payments.map(p => `
                            <tr>
                                <td><strong>${p.client}</strong></td>
                                <td>${p.sub}</td>
                                <td>${p.method}</td>
                                <td>${p.date}</td>
                                <td><strong>${formatSum(p.amount)}</strong></td>
                                <td><span class="${p.status === "To'langan" ? 'badge-green' : 'badge-amber'}">${p.status}</span></td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function openAddPaymentModal() {
    openModal("Mijozdan to'lov qabul qilish", `
        <form onsubmit="submitNewPayment(event)">
            <div class="form-group"><label>Mijoz F.I.Sh.</label><input type="text" id="payClient" required placeholder="Masalan: Karimov Jasur"></div>
            <div class="form-group"><label>Abonement</label><input type="text" id="paySub" required value="12 ta mashg'ulotlik abonement"></div>
            <div class="form-group"><label>Summa (so'm)</label><input type="number" id="payAmount" required value="950000"></div>
            <div class="form-group">
                <label>To'lov usuli</label>
                <select id="payMethod"><option>Payme</option><option>Click</option><option>Uzum Bank</option><option>Naqd</option></select>
            </div>
            <button type="submit" class="btn-primary" style="width:100%;justify-content:center;">To'lovni tasdiqlash</button>
        </form>
    `);
}

function submitNewPayment(e) {
    e.preventDefault();
    const client = document.getElementById("payClient").value;
    const amount = Number(document.getElementById("payAmount").value);
    crmData.payments.unshift({
        id: Date.now(),
        client,
        sub: document.getElementById("paySub").value,
        amount,
        status: "To'langan",
        date: "Hozirgina",
        method: document.getElementById("payMethod").value,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(client)}&background=10b981&color=fff`
    });
    crmData.balance += amount;
    crmData.incomeMonth += amount;
    saveState();
    closeModal();
    renderFinances(document.getElementById("appView"));
    showToast(`${client} dan ${formatSum(amount)} to'lov qabul qilindi`);
}

/* ================= 11. ANALITIKA ================= */
function renderAnalytics(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Sport maktabi samaradorlik ko'rsatkichlari</strong>
            <span class="badge-blue">2026-yil 2-chorak tahlili</span>
        </div>
        <div class="dashboard-mid-grid" style="grid-template-columns: 1fr 1fr;">
            <div class="card">
                <div class="card-header"><span class="card-title">Sport yo'nalishlari bo'yicha daromad</span></div>
                <div class="chart-wrapper" style="height:240px;"><canvas id="sportBarChart"></canvas></div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Yangi o'quvchilar o'sishi (oylar kesimida)</span></div>
                <div class="chart-wrapper" style="height:240px;"><canvas id="growthLineChart"></canvas></div>
            </div>
        </div>
    `;

    const barCtx = document.getElementById("sportBarChart");
    if (barCtx) {
        chartInstances.push(new Chart(barCtx, {
            type: "bar",
            data: {
                labels: ["Futbol", "Basketbol", "Gimnastika", "Yoga", "Boks", "UMJ"],
                datasets: [{
                    label: "Daromad (mln so'm)",
                    data: [48, 26, 22, 14, 9, 6],
                    backgroundColor: ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"],
                    borderRadius: 6
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        }));
    }

    const growthCtx = document.getElementById("growthLineChart");
    if (growthCtx) {
        chartInstances.push(new Chart(growthCtx, {
            type: "line",
            data: {
                labels: ["Yanvar", "Fevral", "Mart", "Aprel", "May"],
                datasets: [{
                    label: "O'quvchilar soni",
                    data: [980, 1045, 1120, 1210, 1280],
                    borderColor: "#10b981",
                    backgroundColor: "rgba(16, 185, 129, 0.12)",
                    fill: true,
                    tension: 0.35
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        }));
    }
}

/* ================= 12. HISOBOTLAR ================= */
function renderReports(view) {
    const reports = [
        { title: "Oylik moliyaviy hisobot (May 2026)", desc: "Barcha kirim-chiqimlar, kassa va bank o'tkazmalari", size: "245 KB" },
        { title: "O'quvchilar davomati hisoboti", desc: "Guruhlar va murabbiylar kesimida qatnashish ko'rsatkichi", size: "180 KB" },
        { title: "Qarzdor mijozlar ro'yxati", desc: "Abonement muddati tugagan va to'lov kutilayotgan mijozlar", size: "95 KB" },
        { title: "Murabbiylar KPI va ish soatlari", desc: "O'tkazilgan mashg'ulotlar soni bo'yicha hisob-kitob", size: "130 KB" }
    ];
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Tayyor hisobotlarni eksport qilish</strong>
            <button class="btn-primary" onclick="downloadCsvReport()"><i class="ph ph-download-simple"></i> Umumiy CSV yuklab olish</button>
        </div>
        <div class="cards-3-grid" style="grid-template-columns:repeat(2,1fr);">
            ${reports.map(r => `
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">${r.title}</span>
                        <span class="badge-blue">${r.size}</span>
                    </div>
                    <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:14px;">${r.desc}</p>
                    <div>
                        <button class="btn-outline" onclick="downloadCsvReport()"><i class="ph ph-file-csv"></i> Excel / CSV yuklash</button>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

function downloadCsvReport() {
    const rows = [
        ["O'quvchi", "Guruh", "Telefon", "Abonement", "Qolgan dars", "Holat"],
        ...crmData.students.map(s => [s.name, s.group, s.phone, s.sub, s.remaining, s.status])
    ];
    const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "sportf-41-hisobot.csv");
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast("Hisobot CSV formatida yuklab olindi!");
}

/* ================= 13. BILDIRISHNOMALAR ================= */
function renderNotifications(view) {
    view.innerHTML = `
        <div class="page-toolbar">
            <strong>Tizim bildirishnomalari</strong>
            <button class="btn-outline" onclick="markAllNotifsRead()">Barchasini o'qilgan deb belgilash</button>
        </div>
        <div class="card">
            <div class="list-stack">
                ${crmData.notifications.map(n => `
                    <div class="schedule-row" style="background:${n.unread ? '#eef2ff' : '#f9fafb'}">
                        <div class="sched-info">
                            <strong>${n.title}</strong>
                            <span>${n.text}</span>
                        </div>
                        <span style="font-size:11.5px;color:var(--text-muted);">${n.time}</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function markAllNotifsRead() {
    crmData.notifications.forEach(n => n.unread = false);
    document.getElementById("sidebarNotifBadge").textContent = "0";
    saveState();
    renderNotifications(document.getElementById("appView"));
    showToast("Barcha bildirishnomalar o'qildi");
}

/* ================= 14. YORDAM ================= */
function renderHelp(view) {
    view.innerHTML = `
        <div class="card">
            <div class="card-header"><span class="card-title">Sportf-41 CRM bo'yicha qo'llanma</span></div>
            <div class="list-stack">
                <div class="schedule-row"><div class="sched-info"><strong>1. Yangi o'quvchi va lidlarni boshqarish</strong><span>«Mijozlar va bitimlar» bo'limida yangi arizalarni bosqichma-bosqich o'quvchilar ro'yxatiga o'tkazishingiz mumkin.</span></div></div>
                <div class="schedule-row"><div class="sched-info"><strong>2. Davomat va abonement nazorati</strong><span>«O'quvchilar» sahifasida «Davomat» tugmasini bosish orqali qolgan mashg'ulotlar soni avtomatik kamayadi.</span></div></div>
                <div class="schedule-row"><div class="sched-info"><strong>3. Moliya va to'lovlar</strong><span>«Moliya» bo'limida Payme, Click yoki naqd to'lovlarni kiritish balansni darhol yangilaydi.</span></div></div>
            </div>
        </div>
    `;
}

/* ================= 15. QO'LLAB-QUVVATLASH CHATI ================= */
function renderSupport(view) {
    view.innerHTML = `
        <div class="card chat-box">
            <div class="card-header">
                <span class="card-title">Sportf-41 Texnik yordam xizmati (24/7)</span>
                <span class="badge-green">Operator onlayn</span>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="msg-bubble bot">Assalomu alaykum! <strong>Sportf-41</strong> qo'llab-quvvatlash markaziga xush kelibsiz. Sizga qanday yordam bera olamiz?</div>
            </div>
            <form class="chat-input-row" onsubmit="sendSupportMessage(event)">
                <input type="text" id="chatInput" required placeholder="Savolingizni yozing...">
                <button type="submit" class="btn-primary"><i class="ph ph-paper-plane-right"></i> Yuborish</button>
            </form>
        </div>
    `;
}

function sendSupportMessage(e) {
    e.preventDefault();
    const input = document.getElementById("chatInput");
    const box = document.getElementById("chatMessages");
    const text = input.value.trim();
    if (!text) return;

    box.innerHTML += `<div class="msg-bubble user">${text}</div>`;
    input.value = "";
    box.scrollTop = box.scrollHeight;

    setTimeout(() => {
        box.innerHTML += `<div class="msg-bubble bot">Murojaatingiz qabul qilindi! Sportf-41 mutaxassisi tez orada javob beradi.</div>`;
        box.scrollTop = box.scrollHeight;
    }, 600);
}

/* ================= INITIALIZATION ================= */
document.addEventListener("DOMContentLoaded", () => {
    updateTopBalance();

    // Sidebar navigatsiya
    document.querySelectorAll(".nav-item").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            navigateTo(link.dataset.page);
        });
    });

    // Tezkor o'tish tugmalari
    document.querySelectorAll("[data-page-jump]").forEach(btn => {
        btn.addEventListener("click", () => navigateTo(btn.dataset.pageJump));
    });

    // Sidebar yig'ish
    document.getElementById("toggleSidebar").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("collapsed");
    });

    // Mobil menyu
    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("mobile-open");
    });

    // Tashkilot almashtirish
    document.getElementById("orgSelector").addEventListener("change", (e) => {
        const name = e.target.options[e.target.selectedIndex].text;
        showToast(`Faol tashkilot almashtirildi: ${name}`);
    });

    // Top balans tugmasi
    document.getElementById("topBalanceBtn").addEventListener("click", openTopUpModal);

    // Sana filtri
    document.getElementById("dateRangeSelect").addEventListener("change", (e) => {
        const label = e.target.options[e.target.selectedIndex].text;
        showToast(`Davr tanlandi: ${label}`);
    });

    // Modal yopish
    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    document.getElementById("modalBackdrop").addEventListener("click", (e) => {
        if (e.target.id === "modalBackdrop") closeModal();
    });

    // Boshlang'ich sahifani yuklash
    navigateTo("dashboard");
});
