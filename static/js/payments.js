
const payments = [
    {
        id: 1,
        patientId: 101,
        patientName: "علی موسوی",
        patientPhone: "09121234567",
        services: ["جرم‌گیری کامل", "معاینه"],
        amount: 980000,
        date: "1402/12/10",
        time: "۱۴:۳۰",
        paymentMethod: "کارت بانکی",
        status: "paid",
        invoiceNumber: "INV-2024-001",
        description: "ویزیت و جرم‌گیری",
        discount: 20000,
        finalAmount: 960000,
        doctor: "دکتر رضایی",
        paymentProof: "شماره تراکنش: 123456"
    },
    {
        id: 2,
        patientId: 102,
        patientName: "مریم احمدی",
        patientPhone: "09131234567",
        services: ["درمان ریشه"],
        amount: 1500000,
        date: "1402/12/11",
        time: "۱۰:۱۵",
        paymentMethod: "نقدی",
        status: "paid",
        invoiceNumber: "INV-2024-002",
        description: "درمان ریشه دندان ۷",
        discount: 0,
        finalAmount: 1500000,
        doctor: "دکتر صالحی",
        paymentProof: "رسید نقدی"
    },
    {
        id: 3,
        patientId: 103,
        patientName: "محمد حسینی",
        patientPhone: "09141234567",
        services: ["ایمپلنت دندان"],
        amount: 8500000,
        date: "1402/12/12",
        time: "۱۱:۰۰",
        paymentMethod: "قسطی",
        status: "partial",
        invoiceNumber: "INV-2024-003",
        description: "ایمپلنت مرحله اول",
        discount: 500000,
        finalAmount: 8000000,
        paidAmount: 4000000,
        remainingAmount: 4000000,
        doctor: "دکتر محمدی",
        installments: 4,
        paymentProof: "چک ۴ فقره"
    },
    {
        id: 4,
        patientId: 104,
        patientName: "فاطمه کریمی",
        patientPhone: "09151234567",
        services: ["لمینت سرامیکی"],
        amount: 3500000,
        date: "1402/12/13",
        time: "۱۶:۴۵",
        paymentMethod: "آنلاین",
        status: "pending",
        invoiceNumber: "INV-2024-004",
        description: "لمینت ۲ دندان جلو",
        discount: 525000,
        finalAmount: 2975000,
        doctor: "دکتر رضایی",
        paymentProof: "در انتظار پرداخت"
    },
    {
        id: 5,
        patientId: 105,
        patientName: "سارا محمدی",
        patientPhone: "09161234567",
        services: ["بلیچینگ", "جرم‌گیری"],
        amount: 3300000,
        date: "1402/12/14",
        time: "۰۹:۳۰",
        paymentMethod: "کارت بانکی",
        status: "failed",
        invoiceNumber: "INV-2024-005",
        description: "بلیچینگ + جرم‌گیری",
        discount: 300000,
        finalAmount: 3000000,
        doctor: "دکتر صالحی",
        paymentProof: "تراکنش ناموفق"
    },
    {
        id: 6,
        patientId: 106,
        patientName: "رضا صالحی",
        patientPhone: "09171234567",
        services: ["کشیدن دندان عقل"],
        amount: 750000,
        date: "1402/12/15",
        time: "۱۳:۲۰",
        paymentMethod: "نقدی",
        status: "paid",
        invoiceNumber: "INV-2024-006",
        description: "کشیدن دندان عقل جراحی",
        discount: 0,
        finalAmount: 750000,
        doctor: "دکتر محمدی",
        paymentProof: "رسید نقدی"
    },
    {
        id: 7,
        patientId: 107,
        patientName: "نازنین رضایی",
        patientPhone: "09181234567",
        services: ["پرکردن دندان", "معاینه"],
        amount: 850000,
        date: "1402/12/16",
        time: "۱۵:۱۰",
        paymentMethod: "کارت بانکی",
        status: "paid",
        invoiceNumber: "INV-2024-007",
        description: "پرکردن ۲ دندان",
        discount: 50000,
        finalAmount: 800000,
        doctor: "دکتر رضایی",
        paymentProof: "شماره تراکنش: 123457"
    },
    {
        id: 8,
        patientId: 108,
        patientName: "حسین اکبری",
        patientPhone: "09191234567",
        services: ["جراحی لثه"],
        amount: 2500000,
        date: "1402/12/17",
        time: "۱۱:۴۵",
        paymentMethod: "قسطی",
        status: "partial",
        invoiceNumber: "INV-2024-008",
        description: "جراحی لثه پیشرفته",
        discount: 250000,
        finalAmount: 2250000,
        paidAmount: 1125000,
        remainingAmount: 1125000,
        doctor: "دکتر حسینی",
        installments: 2,
        paymentProof: "چک ۲ فقره"
    }
];

// داده‌های حقوق پرسنل
const salaries = [
    {
        id: 1,
        employeeId: "EMP-001",
        employeeName: "مریم احمدی",
        position: "منشی",
        baseSalary: 3500000,
        overtime: 420000,
        bonus: 280000,
        deductions: 350000,
        netSalary: 3850000,
        status: "paid",
        paymentDate: "1402/12/05",
        month: "1402/11",
        workingDays: 26,
        extraHours: 18,
        performanceScore: 92,
        notes: "عملکرد عالی، رضایت بیماران بالا"
    },
    {
        id: 2,
        employeeId: "EMP-002",
        employeeName: "علی رضایی",
        position: "کمک دندانپزشک",
        baseSalary: 4200000,
        overtime: 560000,
        bonus: 350000,
        deductions: 420000,
        netSalary: 4690000,
        status: "paid",
        paymentDate: "1402/12/05",
        month: "1402/11",
        workingDays: 27,
        extraHours: 22,
        performanceScore: 88,
        notes: "حضور منظم، مهارت فنی خوب"
    },
    {
        id: 3,
        employeeId: "EMP-003",
        employeeName: "سارا محمدی",
        position: "استریلیزاسیون",
        baseSalary: 2800000,
        overtime: 210000,
        bonus: 140000,
        deductions: 280000,
        netSalary: 2870000,
        status: "paid",
        paymentDate: "1402/12/05",
        month: "1402/11",
        workingDays: 25,
        extraHours: 12,
        performanceScore: 85,
        notes: "دقت بالا در استریلیزاسیون"
    },
    {
        id: 4,
        employeeId: "EMP-004",
        employeeName: "رضا کریمی",
        position: "حسابدار",
        baseSalary: 3800000,
        overtime: 190000,
        bonus: 190000,
        deductions: 380000,
        netSalary: 3800000,
        status: "pending",
        paymentDate: "1402/12/10",
        month: "1402/11",
        workingDays: 26,
        extraHours: 8,
        performanceScore: 90,
        notes: "منتظر تایید مدیریت"
    },
    {
        id: 5,
        employeeId: "EMP-005",
        employeeName: "فاطمه صالحی",
        position: "پذیرش",
        baseSalary: 3200000,
        overtime: 256000,
        bonus: 160000,
        deductions: 320000,
        netSalary: 3296000,
        status: "draft",
        paymentDate: null,
        month: "1402/11",
        workingDays: 24,
        extraHours: 16,
        performanceScore: 87,
        notes: "نیاز به بررسی نهایی"
    }
];

// آمار KPI Cards
const stats = {
    todayIncome: 4200000,
    todayPayments: 18,
    pendingPayments: 3,
    pendingAmount: 2100000,
    monthlySalary: 48500000,
    paidSalary: 42300000,
    accountBalance: 156800000,
    netBalance: 156800000,
    
    // آمار ماهانه
    monthlySummary: {
        totalPayments: 85300000,
        successfulPayments: 82100000,
        pendingPayments: 3200000,
        avgPayment: 475000
    },
    
    // توزیع روش‌های پرداخت
    paymentMethods: {
        card: 65,
        cash: 25,
        online: 8,
        installment: 2
    }
};

// متغیرهای صفحه‌بندی
let currentPage = 1;
const itemsPerPage = 6;
let filteredPayments = [...payments];
let currentTab = 'patients';

// =====================
// رندر KPI Cards
// =====================
function renderKPICards() {
    // آپدیت KPI Cards
    document.getElementById('today-income').textContent = (stats.todayIncome / 1000000).toFixed(1) + 'M';
    document.getElementById('today-payments').textContent = stats.todayPayments;
    document.getElementById('pending-payments').textContent = stats.pendingPayments;
    document.getElementById('pending-amount').textContent = (stats.pendingAmount / 1000000).toFixed(1) + 'M';
    document.getElementById('monthly-salary').textContent = (stats.monthlySalary / 1000000).toFixed(1) + 'M';
    document.getElementById('paid-salary').textContent = (stats.paidSalary / 1000000).toFixed(1) + 'M';
    document.getElementById('account-balance').textContent = (stats.accountBalance / 1000000).toFixed(1) + 'M';
    
    // آپدیت خلاصه ماه
    document.getElementById('total-salary').textContent = (stats.monthlySalary / 1000000).toFixed(1) + 'M';
    document.getElementById('paid-total').textContent = (stats.paidSalary / 1000000).toFixed(1) + 'M';
    document.getElementById('pending-total').textContent = ((stats.monthlySalary - stats.paidSalary) / 1000000).toFixed(1) + 'M';
    document.getElementById('avg-salary').textContent = (stats.monthlySalary / salaries.length / 1000000).toFixed(1) + 'M';
}

// =====================
// مدیریت تب‌ها
// =====================
function switchTab(tabName) {
    currentTab = tabName;
    
    // غیرفعال کردن همه تب‌ها
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active', 'border-blue-600', 'text-blue-600');
        btn.classList.add('border-transparent', 'text-slate-500');
    });
    
    // فعال کردن تب انتخاب شده
    const activeTab = document.getElementById(`tab-${tabName}`);
    if (activeTab) {
        activeTab.classList.add('active', 'border-blue-600', 'text-blue-600');
        activeTab.classList.remove('border-transparent', 'text-slate-500');
    }
    
    // نمایش محتوای تب انتخاب شده
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
        content.classList.remove('active');
    });
    
    const activeContent = document.getElementById(`${tabName}-content`);
    if (activeContent) {
        activeContent.classList.remove('hidden');
        activeContent.classList.add('active');
    }
    
    // بارگذاری محتوای تب
    switch(tabName) {
        case 'patients':
            renderPaymentsTable();
            break;
        case 'salaries':
            renderSalariesTable();
            break;
        case 'invoices':
            // اینجا می‌توانید جدول فاکتورها را رندر کنید
            break;
        case 'expenses':
            // اینجا می‌توانید جدول هزینه‌ها را رندر کنید
            break;
    }
}

// =====================
// رندر جدول پرداخت‌ها
// =====================
function renderPaymentsTable() {
    const tableBody = document.getElementById('payments-table-body');
    if (!tableBody) return;

    // محاسبه شروع و پایان برای صفحه‌بندی
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pagePayments = filteredPayments.slice(startIndex, endIndex);

    if (pagePayments.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="p-8 text-center text-slate-500">
                    هیچ پرداختی یافت نشد
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = '';

    pagePayments.forEach((payment) => {
        // تعیین کلاس وضعیت
        let statusClass, statusText, statusIcon;
        switch(payment.status) {
            case 'paid':
                statusClass = 'bg-emerald-50 text-emerald-700 ring-emerald-200';
                statusText = 'پرداخت شده';
                statusIcon = '✅';
                break;
            case 'pending':
                statusClass = 'bg-amber-50 text-amber-700 ring-amber-200';
                statusText = 'در انتظار';
                statusIcon = '⏳';
                break;
            case 'failed':
                statusClass = 'bg-rose-50 text-rose-700 ring-rose-200';
                statusText = 'ناموفق';
                statusIcon = '❌';
                break;
            case 'partial':
                statusClass = 'bg-blue-50 text-blue-700 ring-blue-200';
                statusText = 'قسطی';
                statusIcon = '📋';
                break;
            default:
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = 'نامشخص';
                statusIcon = '❓';
        }

        // نمایش خدمات (مختصر)
        const servicesShort = payment.services.length > 1 
            ? `${payment.services[0]} + ${payment.services.length - 1} بیشتر`
            : payment.services[0];

        const row = document.createElement('tr');
        row.className = "border-b border-slate-100 hover:bg-slate-50";
        row.innerHTML = `
            <td class="p-4">
                <div>
                    <div class="text-sm font-semibold text-slate-900">${payment.patientName}</div>
                    <div class="text-[11px] text-slate-500">${payment.patientPhone}</div>
                </div>
            </td>
            <td class="p-4 text-sm text-slate-700">
                <div class="truncate max-w-[150px]" title="${payment.services.join(', ')}">
                    ${servicesShort}
                </div>
            </td>
            <td class="p-4">
                <div class="text-sm font-semibold text-slate-900">${payment.finalAmount.toLocaleString()}</div>
                <div class="text-[11px] text-slate-500">تومان</div>
            </td>
            <td class="p-4 text-sm text-slate-700">
                <div>${payment.date}</div>
                <div class="text-[11px] text-slate-500">${payment.time}</div>
            </td>
            <td class="p-4 text-sm text-slate-700">${payment.paymentMethod}</td>
            <td class="p-4">
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusClass}">
                    ${statusIcon} ${statusText}
                </span>
            </td>
            <td class="p-4">
                <button onclick="viewPaymentDetail(${payment.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 mr-2">
                    جزئیات
                </button>
                ${payment.status === 'pending' ? `
                <button onclick="markAsPaid(${payment.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">
                    تأیید پرداخت
                </button>
                ` : ''}
            </td>
        `;
        tableBody.appendChild(row);
    });

    // آپدیت خلاصه
    updatePaymentsSummary();
}

// =====================
// رندر جدول حقوق
// =====================
function renderSalariesTable() {
    const tableBody = document.getElementById('salaries-table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    salaries.forEach((salary) => {
        // تعیین کلاس وضعیت
        let statusClass, statusText;
        switch(salary.status) {
            case 'paid':
                statusClass = 'bg-emerald-50 text-emerald-700 ring-emerald-200';
                statusText = 'پرداخت شده';
                break;
            case 'pending':
                statusClass = 'bg-amber-50 text-amber-700 ring-amber-200';
                statusText = 'در انتظار';
                break;
            case 'draft':
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = 'پیش‌نویس';
                break;
            default:
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = 'نامشخص';
        }

        const row = document.createElement('tr');
        row.className = "border-b border-slate-100 hover:bg-slate-50";
        row.innerHTML = `
            <td class="p-4">
                <div>
                    <div class="text-sm font-semibold text-slate-900">${salary.employeeName}</div>
                    <div class="text-[11px] text-slate-500">${salary.position}</div>
                </div>
            </td>
            <td class="p-4 text-sm text-slate-700">${salary.baseSalary.toLocaleString()}</td>
            <td class="p-4 text-sm text-slate-700">${salary.overtime.toLocaleString()}</td>
            <td class="p-4 text-sm text-slate-700">${salary.bonus.toLocaleString()}</td>
            <td class="p-4 text-sm text-slate-700">${salary.deductions.toLocaleString()}</td>
            <td class="p-4 text-sm font-semibold text-slate-900">${salary.netSalary.toLocaleString()}</td>
            <td class="p-4">
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusClass}">
                    ● ${statusText}
                </span>
            </td>
            <td class="p-4">
                <button onclick="viewSalaryDetail(${salary.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 mr-2">
                    جزئیات
                </button>
                ${salary.status === 'pending' ? `
                <button onclick="paySalary(${salary.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700">
                    پرداخت
                </button>
                ` : ''}
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// =====================
// فیلتر کردن پرداخت‌ها
// =====================
function filterPayments() {
    const searchTerm = document.getElementById('search-payments')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('filter-payment-status')?.value || '';
    const fromDate = document.getElementById('filter-payment-from')?.value || '';

    filteredPayments = payments.filter(payment => {
        const matchesSearch = !searchTerm || 
            payment.patientName.toLowerCase().includes(searchTerm) ||
            payment.invoiceNumber.toLowerCase().includes(searchTerm) ||
            payment.patientPhone.includes(searchTerm);
        
        const matchesStatus = !statusFilter || payment.status === statusFilter;
        
        // فیلتر بر اساس تاریخ (شبیه‌سازی)
        const matchesDate = !fromDate || true; // در پیاده‌سازی واقعی باید تاریخ را بررسی کرد
        
        return matchesSearch && matchesStatus && matchesDate;
    });

    currentPage = 1;
    renderPaymentsTable();
    showToast(`${filteredPayments.length} پرداخت یافت شد`, 'success');
}

function filterSalaries() {
    // اینجا می‌توانید منطق فیلتر کردن حقوق را پیاده‌سازی کنید
    showToast('فیلترها اعمال شدند', 'info');
}

// =====================
// عملیات پرداخت‌ها
// =====================
function recordPayment() {
    const modal = document.getElementById('paymentModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-lg">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">💰 ثبت پرداخت جدید</h3>
            </div>
            <div class="p-6 space-y-4">
                <div>
                    <label class="block text-sm text-slate-600 mb-1">بیمار</label>
                    <select id="payment-patient" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                        <option value="">انتخاب بیمار</option>
                        <option value="101">علی موسوی (09121234567)</option>
                        <option value="102">مریم احمدی (09131234567)</option>
                        <option value="103">محمد حسینی (09141234567)</option>
                        <option value="104">فاطمه کریمی (09151234567)</option>
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">خدمات</label>
                    <select id="payment-service" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                        <option value="">انتخاب خدمات</option>
                        <option value="cleaning">جرم‌گیری کامل - 800,000 تومان</option>
                        <option value="root-canal">درمان ریشه - 1,500,000 تومان</option>
                        <option value="implant">ایمپلنت دندان - 8,500,000 تومان</option>
                        <option value="laminate">لمینت سرامیکی - 3,500,000 تومان</option>
                        <option value="bleaching">بلیچینگ - 2,500,000 تومان</option>
                    </select>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">مبلغ (تومان)</label>
                        <input type="number" id="payment-amount" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="1000000">
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">تخفیف (تومان)</label>
                        <input type="number" id="payment-discount" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="0">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">روش پرداخت</label>
                    <select id="payment-method" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                        <option value="cash">نقدی</option>
                        <option value="card">کارت بانکی</option>
                        <option value="online">آنلاین</option>
                        <option value="installment">قسطی</option>
                    </select>
                </div>
                
                <div id="installment-details" class="hidden">
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                            <label class="block text-sm text-slate-600 mb-1">تعداد اقساط</label>
                            <input type="number" id="installment-count" 
                                   class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                                   placeholder="4">
                        </div>
                        <div>
                            <label class="block text-sm text-slate-600 mb-1">پیش‌پرداخت</label>
                            <input type="number" id="down-payment" 
                                   class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                                   placeholder="0">
                        </div>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">توضیحات</label>
                    <textarea id="payment-notes" 
                              rows="2"
                              class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                              placeholder="توضیحات اضافی"></textarea>
                </div>
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="closeModal('paymentModal')" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="savePayment()" 
                        class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                    ثبت پرداخت
                </button>
            </div>
        </div>
    `;
    
    // مدیریت نمایش جزئیات قسط
    const methodSelect = document.getElementById('payment-method');
    const installmentDetails = document.getElementById('installment-details');
    
    methodSelect.addEventListener('change', function() {
        if (this.value === 'installment') {
            installmentDetails.classList.remove('hidden');
        } else {
            installmentDetails.classList.add('hidden');
        }
    });
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function savePayment() {
    const patient = document.getElementById('payment-patient')?.value;
    const amount = parseInt(document.getElementById('payment-amount')?.value) || 0;
    const method = document.getElementById('payment-method')?.value;
    
    if (!patient || amount <= 0) {
        showToast('لطفاً اطلاعات ضروری را وارد کنید', 'error');
        return;
    }
    
    // پیدا کردن اطلاعات بیمار
    const patientInfo = payments.find(p => p.patientId === parseInt(patient));
    
    const newPayment = {
        id: payments.length + 1,
        patientId: parseInt(patient),
        patientName: patientInfo ? patientInfo.patientName : 'بیمار جدید',
        patientPhone: patientInfo ? patientInfo.patientPhone : '09120000000',
        services: ['خدمات جدید'],
        amount: amount,
        date: new Date().toLocaleDateString('fa-IR'),
        time: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
        paymentMethod: method === 'cash' ? 'نقدی' : 
                      method === 'card' ? 'کارت بانکی' :
                      method === 'online' ? 'آنلاین' : 'قسطی',
        status: method === 'installment' ? 'partial' : 'paid',
        invoiceNumber: `INV-2024-${String(payments.length + 1).padStart(3, '0')}`,
        description: 'پرداخت جدید',
        discount: 0,
        finalAmount: amount,
        doctor: 'دکتر رضایی',
        paymentProof: method === 'cash' ? 'رسید نقدی' : 'شماره تراکنش جدید'
    };
    
    payments.unshift(newPayment);
    filteredPayments = [...payments];
    
    // آپدیت آمار
    stats.todayIncome += amount;
    stats.todayPayments += 1;
    stats.accountBalance += amount;
    
    closeModal('paymentModal');
    renderKPICards();
    renderPaymentsTable();
    showToast('پرداخت جدید با موفقیت ثبت شد', 'success');
}

function markAsPaid(paymentId) {
    const paymentIndex = payments.findIndex(p => p.id === paymentId);
    if (paymentIndex === -1) return;
    
    payments[paymentIndex].status = 'paid';
    payments[paymentIndex].paymentProof = `تأیید شده - ${new Date().toLocaleString('fa-IR')}`;
    
    // آپدیت آمار
    stats.pendingPayments = Math.max(0, stats.pendingPayments - 1);
    stats.pendingAmount = Math.max(0, stats.pendingAmount - payments[paymentIndex].finalAmount);
    stats.todayIncome += payments[paymentIndex].finalAmount;
    stats.accountBalance += payments[paymentIndex].finalAmount;
    
    filteredPayments = [...payments];
    
    renderKPICards();
    renderPaymentsTable();
    showToast('پرداخت با موفقیت تأیید شد', 'success');
}

// =====================
// عملیات حقوق
// =====================
function processPayroll() {
    showToast('پرداخت حقوق در حال انجام است...', 'info');
    
    setTimeout(() => {
        // شبیه‌سازی پرداخت حقوق
        let paidCount = 0;
        salaries.forEach(salary => {
            if (salary.status === 'pending') {
                salary.status = 'paid';
                salary.paymentDate = new Date().toLocaleDateString('fa-IR');
                paidCount++;
            }
        });
        
        // آپدیت آمار
        stats.paidSalary = stats.monthlySalary;
        
        renderKPICards();
        renderSalariesTable();
        showToast(`${paidCount} حقوق با موفقیت پرداخت شد`, 'success');
    }, 1500);
}

function paySalary(salaryId) {
    const salaryIndex = salaries.findIndex(s => s.id === salaryId);
    if (salaryIndex === -1) return;
    
    salaries[salaryIndex].status = 'paid';
    salaries[salaryIndex].paymentDate = new Date().toLocaleDateString('fa-IR');
    
    // آپدیت آمار
    stats.paidSalary += salaries[salaryIndex].netSalary;
    
    renderKPICards();
    renderSalariesTable();
    showToast(`حقوق ${salaries[salaryIndex].employeeName} پرداخت شد`, 'success');
}

// =====================
// نمایش جزئیات
// =====================
function viewPaymentDetail(paymentId) {
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) return;
    
    const modal = document.getElementById('paymentModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-lg">
            <div class="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 class="text-lg font-bold text-slate-900">🧾 جزئیات پرداخت</h3>
                <button onclick="closeModal('paymentModal')" class="text-slate-500 hover:text-slate-700">
                    ✕
                </button>
            </div>
            <div class="p-6 space-y-4">
                <div class="flex items-center justify-between">
                    <div>
                        <div class="text-sm text-slate-500">شماره فاکتور</div>
                        <div class="text-base font-semibold text-slate-900">${payment.invoiceNumber}</div>
                    </div>
                    <div class="text-right">
                        <div class="text-sm text-slate-500">تاریخ</div>
                        <div class="text-base font-semibold text-slate-900">${payment.date} ${payment.time}</div>
                    </div>
                </div>
                
                <div class="bg-slate-50 rounded-xl p-4">
                    <div class="mb-3">
                        <div class="text-sm text-slate-500">بیمار</div>
                        <div class="text-base font-semibold text-slate-900">${payment.patientName}</div>
                        <div class="text-sm text-slate-600">${payment.patientPhone}</div>
                    </div>
                    
                    <div>
                        <div class="text-sm text-slate-500">پزشک معالج</div>
                        <div class="text-base font-semibold text-slate-900">${payment.doctor}</div>
                    </div>
                </div>
                
                <div>
                    <div class="text-sm text-slate-500 mb-2">خدمات دریافتی</div>
                    <div class="space-y-1">
                        ${payment.services.map(service => `
                            <div class="flex items-center justify-between text-sm">
                                <span class="text-slate-700">${service}</span>
                                <span class="font-semibold text-slate-900">${payment.amount.toLocaleString()}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="border-t border-slate-200 pt-4 space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-slate-600">مبلغ کل</span>
                        <span class="text-sm font-semibold text-slate-900">${payment.amount.toLocaleString()} تومان</span>
                    </div>
                    ${payment.discount > 0 ? `
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-slate-600">تخفیف</span>
                        <span class="text-sm font-semibold text-emerald-700">${payment.discount.toLocaleString()} تومان</span>
                    </div>
                    ` : ''}
                    <div class="flex items-center justify-between border-t border-slate-200 pt-2">
                        <span class="text-base font-semibold text-slate-900">مبلغ قابل پرداخت</span>
                        <span class="text-lg font-bold text-slate-900">${payment.finalAmount.toLocaleString()} تومان</span>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <div class="text-sm text-slate-500 mb-1">روش پرداخت</div>
                        <div class="text-sm font-semibold text-slate-900">${payment.paymentMethod}</div>
                    </div>
                    <div>
                        <div class="text-sm text-slate-500 mb-1">وضعیت</div>
                        <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            payment.status === 'paid' ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' :
                            payment.status === 'pending' ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' :
                            'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                        }">
                            ${payment.status === 'paid' ? '✅ پرداخت شده' :
                              payment.status === 'pending' ? '⏳ در انتظار' : '❌ ناموفق'}
                        </span>
                    </div>
                </div>
                
                ${payment.paymentProof ? `
                <div class="bg-blue-50 border border-blue-200 rounded-xl p-3">
                    <div class="text-sm text-blue-700">${payment.paymentProof}</div>
                </div>
                ` : ''}
            </div>
            <div class="p-6 border-t border-slate-200">
                <button onclick="closeModal('paymentModal')" 
                        class="w-full px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    بستن
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function viewSalaryDetail(salaryId) {
    const salary = salaries.find(s => s.id === salaryId);
    if (!salary) return;
    
    const modal = document.getElementById('salaryDetailModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-md">
            <div class="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 class="text-lg font-bold text-slate-900">💼 جزئیات حقوق</h3>
                <button onclick="closeModal('salaryDetailModal')" class="text-slate-500 hover:text-slate-700">
                    ✕
                </button>
            </div>
            <div class="p-6 space-y-4">
                <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 text-white">
                    <div class="text-sm opacity-90">${salary.employeeName}</div>
                    <div class="text-xl font-bold mt-1">${salary.position}</div>
                    <div class="text-sm opacity-90 mt-2">کد: ${salary.employeeId}</div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <div class="text-sm text-slate-500 mb-1">ماه</div>
                        <div class="text-base font-semibold text-slate-900">${salary.month}</div>
                    </div>
                    <div>
                        <div class="text-sm text-slate-500 mb-1">روزهای کاری</div>
                        <div class="text-base font-semibold text-slate-900">${salary.workingDays} روز</div>
                    </div>
                </div>
                
                <div class="space-y-3">
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-slate-600">حقوق پایه</span>
                        <span class="text-sm font-semibold text-slate-900">${salary.baseSalary.toLocaleString()}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-slate-600">اضافه کاری (${salary.extraHours} ساعت)</span>
                        <span class="text-sm font-semibold text-slate-900">${salary.overtime.toLocaleString()}</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-sm text-slate-600">پاداش (امتیاز: ${salary.performanceScore})</span>
                        <span class="text-sm font-semibold text-slate-900">${salary.bonus.toLocaleString()}</span>
                    </div>
                    <div class="flex items-center justify-between border-t border-slate-200 pt-2">
                        <span class="text-sm text-slate-600">کسورات</span>
                        <span class="text-sm font-semibold text-rose-700">${salary.deductions.toLocaleString()}</span>
                    </div>
                    <div class="flex items-center justify-between border-t border-slate-200 pt-2">
                        <span class="text-base font-semibold text-slate-900">خالص دریافتی</span>
                        <span class="text-lg font-bold text-slate-900">${salary.netSalary.toLocaleString()} تومان</span>
                    </div>
                </div>
                
                <div>
                    <div class="text-sm text-slate-500 mb-1">وضعیت پرداخت</div>
                    <span class="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold ${
                        salary.status === 'paid' ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200' :
                        salary.status === 'pending' ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-200' :
                        'bg-slate-50 text-slate-700 ring-1 ring-slate-200'
                    }">
                        ${salary.status === 'paid' ? `● پرداخت شده (${salary.paymentDate})` :
                          salary.status === 'pending' ? '● در انتظار پرداخت' : '● پیش‌نویس'}
                    </span>
                </div>
                
                ${salary.notes ? `
                <div class="bg-slate-50 rounded-xl p-3">
                    <div class="text-sm text-slate-700">${salary.notes}</div>
                </div>
                ` : ''}
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="closeModal('salaryDetailModal')" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    بستن
                </button>
                ${salary.status !== 'paid' ? `
                <button onclick="paySalary(${salary.id})" 
                        class="px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700">
                    پرداخت حقوق
                </button>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// =====================
// توابع کمکی
// =====================
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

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

function updatePaymentsSummary() {
    const summaryElement = document.getElementById('payments-summary');
    const currentPageElement = document.getElementById('current-payment-page');
    
    if (summaryElement) {
        const start = (currentPage - 1) * itemsPerPage + 1;
        const end = Math.min(start + itemsPerPage - 1, filteredPayments.length);
        const totalAmount = filteredPayments.reduce((sum, p) => sum + p.finalAmount, 0);
        
        summaryElement.textContent = `نمایش ${start}-${end} از ${filteredPayments.length} پرداخت • مجموع: ${(totalAmount / 1000000).toFixed(1)}M تومان`;
    }
    
    if (currentPageElement) {
        currentPageElement.textContent = currentPage;
    }
}

function nextPaymentsPage() {
    const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderPaymentsTable();
    }
}

function previousPaymentsPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPaymentsTable();
    }
}

function exportPayments() {
    const csvContent = payments.map(p => 
        `${p.invoiceNumber},${p.patientName},${p.patientPhone},${p.services.join(';')},${p.finalAmount},${p.date},${p.paymentMethod},${p.status}`
    ).join('\n');
    
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'payments-report.csv';
    a.click();
    
    showToast('گزارش پرداخت‌ها صادر شد', 'success');
}

function quickPayment() {
    showToast('پرداخت سریع ثبت شد', 'success');
}

function createInvoice() {
    showToast('سیستم فاکتورگذاری', 'info');
}

function generateSampleInvoices() {
    showToast('نمونه فاکتورها نمایش داده شد', 'info');
}

function addExpense() {
    showToast('سیستم هزینه‌ها', 'info');
}

function viewExpenseReport() {
    showToast('گزارش هزینه‌ها', 'info');
}

// =====================
// تابع مقداردهی اولیه
// =====================
function initPaymentsPage() {
    console.log("💳 صفحه پرداخت‌ها بارگذاری شد");
    
    // رندر اولیه
    renderKPICards();
    renderPaymentsTable();
    
    // تنظیم تاریخ پیش‌فرض
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('filter-payment-from');
    if (dateInput) {
        dateInput.value = today;
    }
    
    // اضافه کردن event listeners
    setTimeout(() => {
        const searchInput = document.getElementById('search-payments');
        if (searchInput) {
            searchInput.addEventListener('input', filterPayments);
        }
        
        const statusFilter = document.getElementById('filter-payment-status');
        if (statusFilter) {
            statusFilter.addEventListener('change', filterPayments);
        }
    }, 100);
}

// =====================
// خودکار اجرا شدن
// =====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('section[data-script="payments"]')) {
        initPaymentsPage();
    }
});

// برای استفاده در app.js مرکزی
if (typeof window.pageInit === 'function') {
    window.pageInit.payments = initPaymentsPage;
}