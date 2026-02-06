
let doctors = [
    {
        id: 1,
        firstName: "احمد",
        lastName: "محمدی",
        fullName: "دکتر احمد محمدی",
        specialty: "جراح لثه",
        medicalNumber: "123456",
        phone: "09121234567",
        email: "ahmad.mohammadi@dentallink.ir",
        status: "active",
        avatar: "👨‍⚕️",
        appointmentCount: 142,
        rating: 4.8,
        joinDate: "1402/01/15"
    },
    {
        id: 2,
        firstName: "مریم",
        lastName: "صالحی",
        fullName: "دکتر مریم صالحی",
        specialty: "ارتدنسی",
        medicalNumber: "789012",
        phone: "09131234567",
        email: "maryam.salehi@dentallink.ir",
        status: "active",
        avatar: "👩‍⚕️",
        appointmentCount: 156,
        rating: 4.9,
        joinDate: "1402/03/22"
    },
    {
        id: 3,
        firstName: "رضا",
        lastName: "کریمی",
        fullName: "دکتر رضا کریمی",
        specialty: "درمان ریشه",
        medicalNumber: "345678",
        phone: "09141234567",
        email: "reza.karimi@dentallink.ir",
        status: "active",
        avatar: "👨‍⚕️",
        appointmentCount: 128,
        rating: 4.7,
        joinDate: "1402/05/10"
    },
    {
        id: 4,
        firstName: "فاطمه",
        lastName: "احمدی",
        fullName: "دکتر فاطمه احمدی",
        specialty: "پروتز",
        medicalNumber: "901234",
        phone: "09151234567",
        email: "fatemeh.ahmadi@dentallink.ir",
        status: "active",
        avatar: "👩‍⚕️",
        appointmentCount: 98,
        rating: 4.6,
        joinDate: "1402/07/05"
    },
    {
        id: 5,
        firstName: "محمد",
        lastName: "حسینی",
        fullName: "دکتر محمد حسینی",
        specialty: "جراح لثه",
        medicalNumber: "567890",
        phone: "09161234567",
        email: "mohammad.hosseini@dentallink.ir",
        status: "vacation",
        avatar: "👨‍⚕️",
        appointmentCount: 112,
        rating: 4.8,
        joinDate: "1402/09/18"
    },
    {
        id: 6,
        firstName: "سارا",
        lastName: "رضایی",
        fullName: "دکتر سارا رضایی",
        specialty: "کودکان",
        medicalNumber: "234567",
        phone: "09171234567",
        email: "sara.rezaei@dentallink.ir",
        status: "active",
        avatar: "👩‍⚕️",
        appointmentCount: 134,
        rating: 4.9,
        joinDate: "1402/11/30"
    }
];

// متغیرهای صفحه‌بندی
let currentPage = 1;
const itemsPerPage = 5;
let filteredDoctors = [...doctors];

// =====================
// رندر KPI Cards
// =====================
function renderKPICards() {
    const totalDoctors = doctors.length;
    const activeDoctors = doctors.filter(d => d.status === 'active').length;
    const specialties = [...new Set(doctors.map(d => d.specialty))];
    
    // آپدیت KPI Cards
    document.getElementById('doctors-count').textContent = totalDoctors;
    document.getElementById('active-doctors').textContent = activeDoctors;
    document.getElementById('specialties-count').textContent = specialties.length;
    
    // پیدا کردن متداول‌ترین تخصص
    const specialtyCounts = {};
    doctors.forEach(d => {
        specialtyCounts[d.specialty] = (specialtyCounts[d.specialty] || 0) + 1;
    });
    const mostCommonSpecialty = Object.keys(specialtyCounts).reduce((a, b) => 
        specialtyCounts[a] > specialtyCounts[b] ? a : b
    );
    document.getElementById('common-specialty').textContent = mostCommonSpecialty;
}

// =====================
// رندر جدول پزشکان
// =====================
function renderDoctorsTable() {
    const tableBody = document.getElementById('doctors-table-body');
    if (!tableBody) return;

    // محاسبه شروع و پایان برای صفحه‌بندی
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageDoctors = filteredDoctors.slice(startIndex, endIndex);

    if (pageDoctors.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="p-8 text-center text-slate-500">
                    هیچ پزشکی یافت نشد
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = '';

    pageDoctors.forEach((doctor) => {
        // تعیین کلاس وضعیت
        let statusClass, statusText;
        switch(doctor.status) {
            case 'active':
                statusClass = 'bg-emerald-50 text-emerald-700 ring-emerald-200';
                statusText = '● فعال';
                break;
            case 'inactive':
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = '● غیرفعال';
                break;
            case 'vacation':
                statusClass = 'bg-amber-50 text-amber-700 ring-amber-200';
                statusText = '● مرخصی';
                break;
            default:
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = '● نامشخص';
        }

        const row = document.createElement('tr');
        row.className = 'border-b border-slate-100 hover:bg-slate-50';
        row.innerHTML = `
            <td class="p-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center text-lg">
                        ${doctor.avatar}
                    </div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">${doctor.fullName}</div>
                        <div class="text-[11px] text-slate-500">${doctor.email}</div>
                    </div>
                </div>
            </td>
            <td class="p-4 text-sm text-slate-700">${doctor.specialty}</td>
            <td class="p-4 text-sm text-slate-700 font-mono">${doctor.medicalNumber}</td>
            <td class="p-4">
                <div class="text-sm text-slate-900">${doctor.phone}</div>
                <div class="text-[11px] text-slate-500">${doctor.appointmentCount} نوبت</div>
            </td>
            <td class="p-4">
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusClass}">
                    ${statusText}
                </span>
            </td>
            <td class="p-4">
                <button onclick="editDoctor(${doctor.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 mr-2">
                    ویرایش
                </button>
                <button onclick="toggleDoctorStatus(${doctor.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 text-amber-600 hover:text-amber-800">
                    ${doctor.status === 'active' ? 'غیرفعال' : 'فعال'}
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // آپدیت خلاصه
    updateDoctorsSummary();
}

// =====================
// آپدیت خلاصه جدول
// =====================
function updateDoctorsSummary() {
    const summaryElement = document.getElementById('doctors-summary');
    const currentPageElement = document.getElementById('current-page');
    
    if (summaryElement) {
        const start = (currentPage - 1) * itemsPerPage + 1;
        const end = Math.min(start + itemsPerPage - 1, filteredDoctors.length);
        summaryElement.textContent = `نمایش ${start}-${end} از ${filteredDoctors.length} پزشک`;
    }
    
    if (currentPageElement) {
        currentPageElement.textContent = currentPage;
    }
}

// =====================
// فیلتر کردن پزشکان
// =====================
function filterDoctors() {
    const searchTerm = document.getElementById('searchDoctors')?.value.toLowerCase() || '';
    const specialtyFilter = document.getElementById('filterSpecialty')?.value || '';
    const statusFilter = document.getElementById('filterStatus')?.value || '';

    filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = !searchTerm || 
            doctor.fullName.toLowerCase().includes(searchTerm) ||
            doctor.specialty.toLowerCase().includes(searchTerm) ||
            doctor.medicalNumber.includes(searchTerm) ||
            doctor.phone.includes(searchTerm);
        
        const matchesSpecialty = !specialtyFilter || doctor.specialty === specialtyFilter;
        const matchesStatus = !statusFilter || doctor.status === statusFilter;
        
        return matchesSearch && matchesSpecialty && matchesStatus;
    });

    currentPage = 1; // برگشت به صفحه اول
    renderDoctorsTable();
    showToast(`${filteredDoctors.length} پزشک یافت شد`, 'success');
}

// =====================
// توابع عملیاتی
// =====================
function openAddDoctorModal() {
    const modal = document.getElementById('addDoctorModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-md">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">➕ افزودن پزشک جدید</h3>
            </div>
            <div class="p-6 space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">نام</label>
                        <input type="text" id="newDoctorFirstName" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="نام">
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">نام خانوادگی</label>
                        <input type="text" id="newDoctorLastName" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="نام خانوادگی">
                    </div>
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-1">تخصص</label>
                    <select id="newDoctorSpecialty" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                        <option value="">انتخاب تخصص</option>
                        <option value="جراح لثه">جراح لثه</option>
                        <option value="ارتدنسی">ارتدنسی</option>
                        <option value="درمان ریشه">درمان ریشه</option>
                        <option value="پروتز">پروتز</option>
                        <option value="کودکان">کودکان</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-1">شماره نظام پزشکی</label>
                    <input type="text" id="newDoctorMedicalNumber" 
                           class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                           placeholder="123456">
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-1">تلفن</label>
                    <input type="tel" id="newDoctorPhone" 
                           class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                           placeholder="09121234567">
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-1">ایمیل</label>
                    <input type="email" id="newDoctorEmail" 
                           class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                           placeholder="email@dentallink.ir">
                </div>
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="closeModal()" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="addDoctor()" 
                        class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                    ثبت پزشک
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('addDoctorModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function addDoctor() {
    const firstName = document.getElementById('newDoctorFirstName')?.value;
    const lastName = document.getElementById('newDoctorLastName')?.value;
    const specialty = document.getElementById('newDoctorSpecialty')?.value;
    const medicalNumber = document.getElementById('newDoctorMedicalNumber')?.value;
    const phone = document.getElementById('newDoctorPhone')?.value;
    const email = document.getElementById('newDoctorEmail')?.value;

    if (!firstName || !lastName || !specialty || !medicalNumber || !phone) {
        showToast('لطفاً تمام فیلدهای ضروری را پر کنید', 'error');
        return;
    }

    const newDoctor = {
        id: doctors.length > 0 ? Math.max(...doctors.map(d => d.id)) + 1 : 1,
        firstName,
        lastName,
        fullName: `دکتر ${firstName} ${lastName}`,
        specialty,
        medicalNumber,
        phone,
        email: email || `${firstName.toLowerCase()}.${lastName.toLowerCase()}@dentallink.ir`,
        status: 'active',
        avatar: '👨‍⚕️',
        appointmentCount: 0,
        rating: 4.5,
        joinDate: new Date().toLocaleDateString('fa-IR')
    };

    doctors.push(newDoctor);
    filteredDoctors = [...doctors];
    
    closeModal();
    renderKPICards();
    renderDoctorsTable();
    showToast('پزشک جدید با موفقیت اضافه شد', 'success');
}

function editDoctor(id) {
    const doctor = doctors.find(d => d.id === id);
    if (!doctor) return;

    showToast(`ویرایش پزشک: ${doctor.fullName}`, 'info');
    // اینجا می‌توانید modal ویرایش باز کنید
}

function toggleDoctorStatus(id) {
    const doctorIndex = doctors.findIndex(d => d.id === id);
    if (doctorIndex === -1) return;

    const doctor = doctors[doctorIndex];
    const newStatus = doctor.status === 'active' ? 'inactive' : 'active';
    
    doctors[doctorIndex].status = newStatus;
    filteredDoctors = [...doctors];
    
    renderDoctorsTable();
    renderKPICards();
    showToast(`وضعیت ${doctor.fullName} به ${newStatus === 'active' ? 'فعال' : 'غیرفعال'} تغییر یافت`, 'success');
}

function exportDoctors() {
    // شبیه‌سازی خروجی CSV
    const csvContent = doctors.map(d => 
        `${d.fullName},${d.specialty},${d.medicalNumber},${d.phone},${d.email}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'doctors-list.csv';
    a.click();
    
    showToast('فایل CSV آماده شد', 'success');
}

// =====================
// صفحه‌بندی
// =====================
function nextPage() {
    const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderDoctorsTable();
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderDoctorsTable();
    }
}

// =====================
// توابع کمکی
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

function viewDoctorsReport() {
    showToast('گزارش پزشکان آماده شد', 'info');
}

function viewSpecialties() {
    showToast('صفحه مدیریت تخصص‌ها', 'info');
}

// =====================
// تابع مقداردهی اولیه
// =====================
function initDoctorsPage() {
    console.log("👨‍⚕️ صفحه پزشکان بارگذاری شد");
    
    // رندر اولیه
    renderKPICards();
    renderDoctorsTable();
    
    // اضافه کردن event listeners
    setTimeout(() => {
        const searchInput = document.getElementById('searchDoctors');
        if (searchInput) {
            searchInput.addEventListener('input', filterDoctors);
        }
        
        const specialtyFilter = document.getElementById('filterSpecialty');
        const statusFilter = document.getElementById('filterStatus');
        if (specialtyFilter) specialtyFilter.addEventListener('change', filterDoctors);
        if (statusFilter) statusFilter.addEventListener('change', filterDoctors);
    }, 100);
}

// =====================
// خودکار اجرا شدن
// =====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('section[data-script="doctor"]')) {
        initDoctorsPage();
    }
});

// برای استفاده در app.js مرکزی
if (typeof window.pageInit === 'function') {
    window.pageInit.doctors = initDoctorsPage;
}