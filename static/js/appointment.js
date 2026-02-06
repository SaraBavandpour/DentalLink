
let appointments = [
    {
        id: 1,
        patient: "علی موسوی",
        patientPhone: "0912***1234",
        doctor: "دکتر رضایی",
        specialty: "درمان ریشه",
        date: "امروز • ۱۵:۳۰",
        timeLeft: "5 دقیقه دیگر",
        status: "در انتظار",
        duration: "45 دقیقه",
        statusBadge: "pending"
    },
    {
        id: 2,
        patient: "مریم احمدی",
        patientPhone: "0918***5678",
        doctor: "دکتر صالحی",
        specialty: "جرم‌گیری",
        date: "فردا • ۱۰:۰۰",
        timeLeft: "جلسه دوم",
        status: "تأیید شده",
        duration: "30 دقیقه",
        statusBadge: "confirmed"
    },
    {
        id: 3,
        patient: "محمد حسینی",
        patientPhone: "0913***9012",
        doctor: "دکتر محمدی",
        specialty: "کشیدن دندان",
        date: "دیروز • ۱۱:۰۰",
        timeLeft: "تکمیل شده",
        status: "تکمیل شده",
        duration: "60 دقیقه",
        statusBadge: "completed"
    },
    {
        id: 4,
        patient: "فاطمه کریمی",
        patientPhone: "0910***3456",
        doctor: "دکتر رضایی",
        specialty: "معاینه اولیه",
        date: "۲ روز پیش • ۱۴:۰۰",
        timeLeft: "لغو توسط بیمار",
        status: "لغو شده",
        duration: "20 دقیقه",
        statusBadge: "cancelled"
    },
    {
        id: 5,
        patient: "سارا محمدی",
        patientPhone: "0915***7890",
        doctor: "دکتر صالحی",
        specialty: "معاینه",
        date: "امروز • ۱۶:۱۵",
        timeLeft: "50 دقیقه دیگر",
        status: "تأیید شده",
        duration: "25 دقیقه",
        statusBadge: "confirmed"
    },
    {
        id: 6,
        patient: "رضا کریمی",
        patientPhone: "0917***2345",
        doctor: "دکتر محمدی",
        specialty: "جرم‌گیری",
        date: "امروز • ۱۷:۰۰",
        timeLeft: "1:35 بعد",
        status: "در انتظار",
        duration: "30 دقیقه",
        statusBadge: "pending"
    }
];

// آمار KPI Cards
const stats = {
    today: 18,
    pendingToday: 5,
    upcoming: 42,
    tomorrow: 8,
    completed: 156,
    completedChange: "+18%",
    cancelled: 7,
    cancelledThisMonth: 3
};

// =====================
// رندر KPI Cards
// =====================
function renderKPICards() {
    // اگر کانتینر KPI وجود دارد، آن را آپدیت کن
    const kpiCards = document.querySelectorAll('.dl-kpi-value, .text-2xl.font-bold.text-slate-900');
    if (kpiCards.length >= 4) {
        // امروز
        if (document.querySelector('.dl-kpi-value')) {
            kpiCards[0].textContent = stats.today.toString();
        }
        
        // آینده
        kpiCards[1].textContent = stats.upcoming.toString();
        
        // تکمیل شده
        kpiCards[2].textContent = stats.completed.toString();
        
        // لغو شده
        kpiCards[3].textContent = stats.cancelled.toString();
    }
}

// =====================
// رندر جدول نوبت‌ها
// =====================
function renderAppointmentsTable() {
    const tableBody = document.querySelector('table tbody');
    if (!tableBody) {
        console.warn("جدول نوبت‌ها پیدا نشد!");
        return;
    }

    tableBody.innerHTML = "";

    if (appointments.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="px-4 py-8 text-center text-slate-500">
                    <div class="text-center py-8">
                        <div class="w-8 h-8 border-3 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                        هیچ نوبتی ثبت نشده است
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    appointments.forEach((ap) => {
        // تعیین کلاس badge بر اساس وضعیت
        let badgeClass, badgeText;
        switch(ap.statusBadge) {
            case "confirmed":
                badgeClass = "bg-emerald-50 text-emerald-700 ring-emerald-200";
                badgeText = "● تأیید شده";
                break;
            case "completed":
                badgeClass = "bg-blue-50 text-blue-700 ring-blue-200";
                badgeText = "● تکمیل شده";
                break;
            case "cancelled":
                badgeClass = "bg-rose-50 text-rose-700 ring-rose-200";
                badgeText = "● لغو شده";
                break;
            case "pending":
            default:
                badgeClass = "bg-amber-50 text-amber-700 ring-amber-200";
                badgeText = "● در انتظار";
        }

        const row = document.createElement('tr');
        row.className = "border-b border-slate-100 hover:bg-slate-50";
        row.innerHTML = `
            <td class="p-4">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                        👤
                    </div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">${ap.patient}</div>
                        <div class="text-[11px] text-slate-500">${ap.patientPhone}</div>
                    </div>
                </div>
            </td>
            <td class="p-4 text-sm text-slate-700">${ap.doctor}</td>
            <td class="p-4">
                <div class="text-sm text-slate-900">${ap.date}</div>
                <div class="text-[11px] text-slate-500">${ap.timeLeft}</div>
            </td>
            <td class="p-4">
                <div class="text-sm text-slate-700">${ap.specialty}</div>
                <div class="text-[11px] text-slate-500">${ap.duration}</div>
            </td>
            <td class="p-4">
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${badgeClass}">
                    ${badgeText}
                </span>
            </td>
            <td class="p-4">
                <button onclick="editAppointment(${ap.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 mr-2">
                    ویرایش
                </button>
                ${ap.statusBadge === 'cancelled' ? 
                    `<button onclick="deleteAppointment(${ap.id})" 
                            class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-rose-600 hover:text-rose-800">
                        حذف
                    </button>` : 
                    `<button onclick="cancelAppointment(${ap.id})" 
                            class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-amber-600 hover:text-amber-800">
                        لغو
                    </button>`
                }
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// =====================
// رندر نوبت‌های نزدیک
// =====================
function renderUpcomingAppointments() {
    const upcomingContainer = document.querySelector('.space-y-3');
    if (!upcomingContainer) return;

    const todayAppointments = appointments.filter(ap => 
        ap.date.includes('امروز') && 
        ['pending', 'confirmed'].includes(ap.statusBadge)
    ).slice(0, 3);

    upcomingContainer.innerHTML = "";

    todayAppointments.forEach((ap) => {
        let timeBadgeClass, timeBadgeText;
        if (ap.timeLeft.includes('دقیقه')) {
            timeBadgeClass = "bg-amber-50 text-amber-700 ring-amber-200";
        } else {
            timeBadgeClass = "bg-blue-50 text-blue-700 ring-blue-200";
        }
        timeBadgeText = `● ${ap.timeLeft}`;

        const item = document.createElement('div');
        item.className = "flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-slate-50 transition border border-slate-200";
        item.innerHTML = `
            <div class="min-w-0">
                <div class="flex items-center gap-2">
                    <span class="text-sm font-semibold text-slate-900 truncate">${ap.patient}</span>
                    <span class="text-[11px] text-slate-500">•</span>
                    <span class="text-[11px] text-slate-500">${ap.doctor}</span>
                </div>
                <div class="mt-1 text-[12px] text-slate-500">${ap.date} • ${ap.specialty}</div>
            </div>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${timeBadgeClass}">
                ${timeBadgeText}
            </span>
        `;
        upcomingContainer.appendChild(item);
    });
}

// =====================
// توابع عملیاتی
// =====================
function editAppointment(id) {
    const appointment = appointments.find(ap => ap.id === id);
    if (appointment) {
        showModal('ویرایش نوبت', `
            <form id="editAppointmentForm" class="space-y-4">
                <div>
                    <label class="block text-sm text-slate-600 mb-1">بیمار</label>
                    <input type="text" value="${appointment.patient}" 
                           class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-1">پزشک</label>
                    <select class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                        <option ${appointment.doctor === 'دکتر رضایی' ? 'selected' : ''}>دکتر رضایی</option>
                        <option ${appointment.doctor === 'دکتر صالحی' ? 'selected' : ''}>دکتر صالحی</option>
                        <option ${appointment.doctor === 'دکتر محمدی' ? 'selected' : ''}>دکتر محمدی</option>
                    </select>
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">تاریخ</label>
                        <input type="date" class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">زمان</label>
                        <input type="time" class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                    </div>
                </div>
            </form>
        `, 'ذخیره تغییرات', () => {
            showToast('نوبت با موفقیت ویرایش شد', 'success');
        });
    }
}

function deleteAppointment(id) {
    if (confirm('آیا از حذف این نوبت مطمئن هستید؟')) {
        appointments = appointments.filter(ap => ap.id !== id);
        renderAppointmentsTable();
        renderUpcomingAppointments();
        updateStats();
        showToast('نوبت با موفقیت حذف شد', 'success');
    }
}

function cancelAppointment(id) {
    if (confirm('آیا از لغو این نوبت مطمئن هستید؟')) {
        const appointmentIndex = appointments.findIndex(ap => ap.id === id);
        if (appointmentIndex !== -1) {
            appointments[appointmentIndex].status = "لغو شده";
            appointments[appointmentIndex].statusBadge = "cancelled";
            appointments[appointmentIndex].timeLeft = "لغو شده";
            
            renderAppointmentsTable();
            renderUpcomingAppointments();
            updateStats();
            showToast('نوبت با موفقیت لغو شد', 'success');
        }
    }
}

function addNewAppointment() {
    showModal('افزودن نوبت جدید', `
        <form id="addAppointmentForm" class="space-y-4">
            <div>
                <label class="block text-sm text-slate-600 mb-1">نام بیمار</label>
                <input type="text" placeholder="نام و نام خانوادگی بیمار" 
                       class="w-full px-3 py-2 border border-slate-200 rounded-lg">
            </div>
            <div>
                <label class="block text-sm text-slate-600 mb-1">شماره تماس</label>
                <input type="tel" placeholder="0912XXXXXXX" 
                       class="w-full px-3 py-2 border border-slate-200 rounded-lg">
            </div>
            <div>
                <label class="block text-sm text-slate-600 mb-1">پزشک</label>
                <select class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                    <option>دکتر رضایی</option>
                    <option>دکتر صالحی</option>
                    <option>دکتر محمدی</option>
                </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm text-slate-600 mb-1">تاریخ</label>
                    <input type="date" class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-1">زمان</label>
                    <input type="time" class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                </div>
            </div>
            <div>
                <label class="block text-sm text-slate-600 mb-1">خدمات</label>
                <select class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                    <option>معاینه اولیه</option>
                    <option>جرم‌گیری</option>
                    <option>درمان ریشه</option>
                    <option>کشیدن دندان</option>
                    <option>لمینت</option>
                </select>
            </div>
        </form>
    `, 'ثبت نوبت', () => {
        // اضافه کردن نوبت جدید
        const newId = appointments.length > 0 ? Math.max(...appointments.map(ap => ap.id)) + 1 : 1;
        const newAppointment = {
            id: newId,
            patient: "بیمار جدید",
            patientPhone: "0910***0000",
            doctor: "دکتر رضایی",
            specialty: "معاینه اولیه",
            date: "فردا • ۰۹:۰۰",
            timeLeft: "جدید",
            status: "در انتظار",
            duration: "30 دقیقه",
            statusBadge: "pending"
        };
        
        appointments.push(newAppointment);
        renderAppointmentsTable();
        renderUpcomingAppointments();
        updateStats();
        showToast('نوبت جدید با موفقیت ثبت شد', 'success');
    });
}

// =====================
// آپدیت آمار
// =====================
function updateStats() {
    stats.today = appointments.filter(ap => ap.date.includes('امروز')).length;
    stats.pendingToday = appointments.filter(ap => 
        ap.date.includes('امروز') && ap.statusBadge === 'pending'
    ).length;
    
    stats.completed = appointments.filter(ap => ap.statusBadge === 'completed').length;
    stats.cancelled = appointments.filter(ap => ap.statusBadge === 'cancelled').length;
    
    renderKPICards();
}

// =====================
// فیلتر کردن نوبت‌ها
// =====================
function setupFilters() {
    const filterDate = document.getElementById('filterDate');
    const filterDoctor = document.getElementById('filterDoctor');
    const filterStatus = document.getElementById('filterStatus');
    const searchButton = document.querySelector('button:contains("جستجو")');

    if (searchButton) {
        searchButton.addEventListener('click', applyFilters);
    }

    if (filterDate) filterDate.addEventListener('change', applyFilters);
    if (filterDoctor) filterDoctor.addEventListener('change', applyFilters);
    if (filterStatus) filterStatus.addEventListener('change', applyFilters);
}

function applyFilters() {
    const dateFilter = document.getElementById('filterDate')?.value;
    const doctorFilter = document.getElementById('filterDoctor')?.value;
    const statusFilter = document.getElementById('filterStatus')?.value;

    // اینجا می‌توانید منطق فیلتر کردن را پیاده‌سازی کنید
    console.log('فیلترها:', { dateFilter, doctorFilter, statusFilter });
    // فعلاً فقط پیام نشان می‌دهیم
    showToast('فیلترها اعمال شدند', 'info');
}

// =====================
// Modal Helper
// =====================
function showModal(title, content, confirmText, confirmCallback) {
    // ایجاد modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-md">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">${title}</h3>
            </div>
            <div class="p-6">
                ${content}
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="this.closest('.fixed').remove()" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="confirmModal()" 
                        class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                    ${confirmText}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // ذخیره callback
    window.confirmModal = () => {
        if (confirmCallback) confirmCallback();
        modal.remove();
        delete window.confirmModal;
    };
}

// =====================
// تابع کمکی برای نوتیفیکیشن
// =====================
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 left-4 px-6 py-3 rounded-xl shadow-lg text-white z-50 transition-all ${
        type === 'success' ? 'bg-emerald-600' : 
        type === 'error' ? 'bg-rose-600' : 'bg-blue-600'
    }`;
    toast.textContent = message;
    toast.style.transform = 'translateX(-120%)';
    
    document.body.appendChild(toast);
    
    // انیمیشن ورود
    setTimeout(() => {
        toast.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-120%)';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// =====================
// تابع مقداردهی اولیه صفحه
// =====================
function initAppointmentsPage() {
    console.log("📅 صفحه نوبت‌ها بارگذاری شد");
    
    // رندر اولیه
    renderKPICards();
    renderAppointmentsTable();
    renderUpcomingAppointments();
    setupFilters();
    
    // اضافه کردن event listener برای دکمه‌ها
    setTimeout(() => {
        // دکمه "نوبت جدید"
        const addButtons = document.querySelectorAll('button');
        addButtons.forEach(button => {
            if (button.textContent.includes('نوبت جدید') || 
                button.textContent.includes('+ نوبت')) {
                button.addEventListener('click', addNewAppointment);
            }
        });
        
        // دکمه "خروجی"
        const exportButtons = document.querySelectorAll('button');
        exportButtons.forEach(button => {
            if (button.textContent.includes('خروجی')) {
                button.addEventListener('click', () => {
                    showToast('خروجی با فرمت CSV آماده شد', 'success');
                });
            }
        });
        
        // دکمه‌های pagination
        const paginationButtons = document.querySelectorAll('.rounded-lg.border');
        paginationButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('صفحه تغییر کرد', 'info');
            });
        });
    }, 100);
}

// =====================
// خودکار اجرا شدن وقتی صفحه بارگذاری شد
// =====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('section[data-script="appointment"]')) {
        initAppointmentsPage();
    }
});

// برای استفاده از app.js مرکزی
if (typeof window.pageInit === 'function') {
    window.pageInit.appointments = initAppointmentsPage;
}