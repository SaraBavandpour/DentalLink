
let services = [
    {
        id: 1,
        code: "SER-001",
        name: "جرم‌گیری کامل",
        description: "جرم‌گیری حرفه‌ای تمام دندان‌ها به همراه بروساژ و پالیش",
        category: "prevention",
        categoryName: "پیشگیری",
        price: 800000,
        duration: 45, // دقیقه
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 800000,
        popularity: 142,
        monthlyRevenue: 113600000,
        lastUpdated: "1402/12/25",
        icon: "🦷"
    },
    {
        id: 2,
        code: "SER-002",
        name: "پرکردن دندان (آمالگام)",
        description: "پرکردن دندان پوسیده با مواد آمالگام نقره‌ای",
        category: "treatment",
        categoryName: "درمانی",
        price: 650000,
        duration: 30,
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 650000,
        popularity: 98,
        monthlyRevenue: 63700000,
        lastUpdated: "1402/12/20",
        icon: "🔧"
    },
    {
        id: 3,
        code: "SER-003",
        name: "درمان ریشه (عصب‌کشی)",
        description: "عصب‌کشی دندان با تجهیزات مدرن روتاری",
        category: "treatment",
        categoryName: "درمانی",
        price: 1500000,
        duration: 90,
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 1500000,
        popularity: 76,
        monthlyRevenue: 114000000,
        lastUpdated: "1402/12/15",
        icon: "🩺"
    },
    {
        id: 4,
        code: "SER-004",
        name: "کشیدن دندان ساده",
        description: "کشیدن دندان غیرعقب‌مانده و بدون عارضه",
        category: "surgery",
        categoryName: "جراحی",
        price: 750000,
        duration: 20,
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 750000,
        popularity: 45,
        monthlyRevenue: 33750000,
        lastUpdated: "1402/12/10",
        icon: "🦷"
    },
    {
        id: 5,
        code: "SER-005",
        name: "ایمپلنت دندان",
        description: "کاشت دندان با ایمپلنت تیتانیوم",
        category: "surgery",
        categoryName: "جراحی",
        price: 8500000,
        duration: 120,
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 8500000,
        popularity: 12,
        monthlyRevenue: 102000000,
        lastUpdated: "1402/12/05",
        icon: "⚙️"
    },
    {
        id: 6,
        code: "SER-006",
        name: "لمینت سرامیکی",
        description: "لمینت سرامیکی برای اصلاح طرح لبخند",
        category: "cosmetic",
        categoryName: "زیبایی",
        price: 3500000,
        duration: 60,
        status: "active",
        isPromotion: true,
        discount: 15,
        finalPrice: 2975000,
        popularity: 28,
        monthlyRevenue: 83300000,
        lastUpdated: "1402/12/01",
        icon: "✨"
    },
    {
        id: 7,
        code: "SER-007",
        name: "بلیچینگ (سفید کردن)",
        description: "سفید کردن دندان با لیزر و مواد مخصوص",
        category: "cosmetic",
        categoryName: "زیبایی",
        price: 2500000,
        duration: 45,
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 2500000,
        popularity: 32,
        monthlyRevenue: 80000000,
        lastUpdated: "1402/11/28",
        icon: "⭐"
    },
    {
        id: 8,
        code: "SER-008",
        name: "معاینه اولیه",
        description: "معاینه کامل دهان و دندان توسط دندانپزشک",
        category: "prevention",
        categoryName: "پیشگیری",
        price: 200000,
        duration: 15,
        status: "active",
        isPromotion: true,
        discount: 10,
        finalPrice: 180000,
        popularity: 156,
        monthlyRevenue: 28080000,
        lastUpdated: "1402/11/25",
        icon: "👁️"
    },
    {
        id: 9,
        code: "SER-009",
        name: "فلورایدتراپی کودکان",
        description: "فلورایدتراپی مخصوص دندان‌های شیری",
        category: "children",
        categoryName: "کودکان",
        price: 300000,
        duration: 20,
        status: "active",
        isPromotion: false,
        discount: 0,
        finalPrice: 300000,
        popularity: 64,
        monthlyRevenue: 19200000,
        lastUpdated: "1402/11/20",
        icon: "👶"
    },
    {
        id: 10,
        code: "SER-010",
        name: "فیشور سیلانت",
        description: "شیارپوش دندان‌های آسیاب کودکان",
        category: "children",
        categoryName: "کودکان",
        price: 400000,
        duration: 25,
        status: "inactive",
        isPromotion: false,
        discount: 0,
        finalPrice: 400000,
        popularity: 38,
        monthlyRevenue: 15200000,
        lastUpdated: "1402/11/15",
        icon: "🛡️"
    }
];

// دسته‌بندی‌ها
const categories = [
    { id: "prevention", name: "پیشگیری", icon: "🛡️", count: 8, color: "blue" },
    { id: "treatment", name: "درمانی", icon: "🏥", count: 7, color: "emerald" },
    { id: "surgery", name: "جراحی", icon: "🔪", count: 6, color: "rose" },
    { id: "cosmetic", name: "زیبایی", icon: "✨", count: 5, color: "purple" },
    { id: "children", name: "کودکان", icon: "👶", count: 2, color: "amber" }
];

// آمار KPI Cards
const stats = {
    totalServices: 28,
    activeServices: 26,
    avgPrice: 850000,
    popularService: "جرم‌گیری",
    popularCount: 142,
    monthlyRevenue: 42500000,
    revenueChange: "+12%"
};

// متغیرهای صفحه‌بندی
let currentPage = 1;
const itemsPerPage = 8;
let filteredServices = [...services];

// =====================
// رندر KPI Cards
// =====================
function renderKPICards() {
    // محاسبه آمار به روز
    const activeServicesCount = services.filter(s => s.status === 'active').length;
    const totalPrice = services.filter(s => s.status === 'active').reduce((sum, s) => sum + s.finalPrice, 0);
    const avgPrice = Math.round(totalPrice / activeServicesCount);
    
    // پیدا کردن پرطرفدارترین خدمات
    let popularService = "";
    let popularCount = 0;
    services.forEach(s => {
        if (s.popularity > popularCount) {
            popularCount = s.popularity;
            popularService = s.name;
        }
    });
    
    // محاسبه درآمد کل
    const monthlyRevenue = services.reduce((sum, s) => sum + s.monthlyRevenue, 0);
    
    // آپدیت KPI Cards
    document.getElementById('total-services').textContent = services.length;
    document.getElementById('active-services').textContent = activeServicesCount;
    document.getElementById('avg-price').textContent = avgPrice.toLocaleString();
    document.getElementById('popular-service').textContent = popularService;
    document.getElementById('popular-count').textContent = popularCount.toLocaleString();
    document.getElementById('monthly-revenue').textContent = (monthlyRevenue / 1000000).toFixed(1) + 'M';
    document.getElementById('revenue-change').textContent = stats.revenueChange;
}

// =====================
// رندر جدول خدمات
// =====================
function renderServicesTable() {
    const tableBody = document.getElementById('services-table-body');
    if (!tableBody) return;

    // محاسبه شروع و پایان برای صفحه‌بندی
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageServices = filteredServices.slice(startIndex, endIndex);

    if (pageServices.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="p-8 text-center text-slate-500">
                    هیچ خدمتی یافت نشد
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = '';

    pageServices.forEach((service) => {
        // تعیین کلاس وضعیت
        let statusClass, statusText;
        switch(service.status) {
            case 'active':
                statusClass = service.isPromotion ? 'bg-amber-50 text-amber-700 ring-amber-200' : 'bg-emerald-50 text-emerald-700 ring-emerald-200';
                statusText = service.isPromotion ? '● تخفیف دار' : '● فعال';
                break;
            case 'inactive':
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = '● غیرفعال';
                break;
            default:
                statusClass = 'bg-slate-50 text-slate-700 ring-slate-200';
                statusText = '● نامشخص';
        }

        // تعیین رنگ دسته‌بندی
        let categoryColorClass;
        switch(service.category) {
            case 'prevention': categoryColorClass = 'bg-blue-100 text-blue-800'; break;
            case 'treatment': categoryColorClass = 'bg-emerald-100 text-emerald-800'; break;
            case 'surgery': categoryColorClass = 'bg-rose-100 text-rose-800'; break;
            case 'cosmetic': categoryColorClass = 'bg-purple-100 text-purple-800'; break;
            case 'children': categoryColorClass = 'bg-amber-100 text-amber-800'; break;
            default: categoryColorClass = 'bg-slate-100 text-slate-800';
        }

        // نمایش قیمت با تخفیف
        const priceDisplay = service.isPromotion 
            ? `<div class="text-sm text-slate-900 font-semibold">${service.finalPrice.toLocaleString()} تومان</div>
               <div class="text-[11px] text-slate-500 line-through">${service.price.toLocaleString()} تومان</div>`
            : `<div class="text-sm text-slate-900 font-semibold">${service.price.toLocaleString()} تومان</div>`;

        const row = document.createElement('tr');
        row.className = "border-b border-slate-100 hover:bg-slate-50";
        row.innerHTML = `
            <td class="p-4">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center text-lg">
                        ${service.icon}
                    </div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">${service.name}</div>
                        <div class="text-[11px] text-slate-500">${service.code}</div>
                    </div>
                </div>
            </td>
            <td class="p-4">
                <span class="text-xs px-2 py-1 rounded-full ${categoryColorClass}">
                    ${service.categoryName}
                </span>
            </td>
            <td class="p-4">
                ${priceDisplay}
            </td>
            <td class="p-4 text-sm text-slate-700">${service.duration} دقیقه</td>
            <td class="p-4">
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${statusClass}">
                    ${statusText}
                </span>
            </td>
            <td class="p-4">
                <button onclick="editService(${service.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 mr-2">
                    ویرایش
                </button>
                <button onclick="toggleServiceStatus(${service.id})" 
                        class="text-[11px] px-3 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 ${
                            service.status === 'active' ? 'text-amber-600 hover:text-amber-800' : 'text-emerald-600 hover:text-emerald-800'
                        }">
                    ${service.status === 'active' ? 'غیرفعال' : 'فعال'}
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });

    // آپدیت خلاصه
    updateServicesSummary();
}

// =====================
// آپدیت خلاصه جدول
// =====================
function updateServicesSummary() {
    const summaryElement = document.getElementById('services-summary');
    const currentPageElement = document.getElementById('current-service-page');
    
    if (summaryElement) {
        const start = (currentPage - 1) * itemsPerPage + 1;
        const end = Math.min(start + itemsPerPage - 1, filteredServices.length);
        summaryElement.textContent = `نمایش ${start}-${end} از ${filteredServices.length} خدمات`;
    }
    
    if (currentPageElement) {
        currentPageElement.textContent = currentPage;
    }
}

// =====================
// فیلتر کردن خدمات
// =====================
function filterServices() {
    const searchTerm = document.getElementById('search-services')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('filter-category')?.value || '';
    const statusFilter = document.getElementById('filter-status')?.value || '';

    filteredServices = services.filter(service => {
        const matchesSearch = !searchTerm || 
            service.name.toLowerCase().includes(searchTerm) ||
            service.code.toLowerCase().includes(searchTerm) ||
            service.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !categoryFilter || service.category === categoryFilter;
        
        const matchesStatus = !statusFilter || 
            (statusFilter === 'active' && service.status === 'active') ||
            (statusFilter === 'inactive' && service.status === 'inactive') ||
            (statusFilter === 'promotion' && service.isPromotion);
        
        return matchesSearch && matchesCategory && matchesStatus;
    });

    currentPage = 1; // برگشت به صفحه اول
    renderServicesTable();
    showToast(`${filteredServices.length} خدمت یافت شد`, 'success');
}

// =====================
// Modal اضافه کردن خدمات
// =====================
function openAddServiceModal() {
    const modal = document.getElementById('addServiceModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-lg">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">➕ افزودن خدمات جدید</h3>
            </div>
            <div class="p-6 space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">کد خدمات</label>
                        <input type="text" id="new-service-code" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="SER-XXX">
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">نام خدمات</label>
                        <input type="text" id="new-service-name" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="نام خدمات">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">توضیحات</label>
                    <textarea id="new-service-desc" 
                              rows="2"
                              class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                              placeholder="توضیحات کامل خدمات"></textarea>
                </div>
                
                <div class="grid grid-cols-3 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">دسته‌بندی</label>
                        <select id="new-service-category" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                            <option value="prevention">پیشگیری</option>
                            <option value="treatment">درمانی</option>
                            <option value="surgery">جراحی</option>
                            <option value="cosmetic">زیبایی</option>
                            <option value="children">کودکان</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">قیمت (تومان)</label>
                        <input type="number" id="new-service-price" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="1000000">
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">مدت (دقیقه)</label>
                        <input type="number" id="new-service-duration" 
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               placeholder="45" min="1" max="240">
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" id="new-service-promotion" class="w-4 h-4 text-blue-600">
                            <span class="text-sm text-slate-700">تخفیف دار</span>
                        </label>
                    </div>
                    <div id="discount-container" class="hidden">
                        <label class="block text-sm text-slate-600 mb-1">درصد تخفیف</label>
                        <div class="flex items-center gap-2">
                            <input type="number" id="new-service-discount" 
                                   class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                                   placeholder="10" min="1" max="100">
                            <span class="text-sm text-slate-600">%</span>
                        </div>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">آیکون</label>
                    <div class="flex items-center gap-2">
                        <select id="new-service-icon" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                            <option value="🦷">🦷 دندان</option>
                            <option value="🔧">🔧 تعمیر</option>
                            <option value="🩺">🩺 پزشکی</option>
                            <option value="⚙️">⚙️ ایمپلنت</option>
                            <option value="✨">✨ زیبایی</option>
                            <option value="⭐">⭐ سفید کردن</option>
                            <option value="👁️">👁️ معاینه</option>
                            <option value="👶">👶 کودکان</option>
                            <option value="🛡️">🛡️ پیشگیری</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="closeModal('addServiceModal')" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="addNewService()" 
                        class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                    ثبت خدمات
                </button>
            </div>
        </div>
    `;
    
    // event listener برای نمایش/پنهان کردن تخفیف
    const promotionCheckbox = document.getElementById('new-service-promotion');
    const discountContainer = document.getElementById('discount-container');
    
    promotionCheckbox.addEventListener('change', function() {
        if (this.checked) {
            discountContainer.classList.remove('hidden');
        } else {
            discountContainer.classList.add('hidden');
        }
    });
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// =====================
// افزودن خدمات جدید
// =====================
function addNewService() {
    const code = document.getElementById('new-service-code')?.value;
    const name = document.getElementById('new-service-name')?.value;
    const description = document.getElementById('new-service-desc')?.value;
    const category = document.getElementById('new-service-category')?.value;
    const price = parseInt(document.getElementById('new-service-price')?.value) || 0;
    const duration = parseInt(document.getElementById('new-service-duration')?.value) || 30;
    const isPromotion = document.getElementById('new-service-promotion')?.checked || false;
    const discount = parseInt(document.getElementById('new-service-discount')?.value) || 0;
    const icon = document.getElementById('new-service-icon')?.value || '🦷';
    
    // اعتبارسنجی
    if (!code || !name || price <= 0) {
        showToast('لطفاً فیلدهای ضروری را پر کنید', 'error');
        return;
    }
    
    // نام دسته‌بندی فارسی
    const categoryNames = {
        'prevention': 'پیشگیری',
        'treatment': 'درمانی',
        'surgery': 'جراحی',
        'cosmetic': 'زیبایی',
        'children': 'کودکان'
    };
    
    const newService = {
        id: services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1,
        code,
        name,
        description: description || "بدون توضیحات",
        category,
        categoryName: categoryNames[category] || "عمومی",
        price,
        duration,
        status: "active",
        isPromotion,
        discount: isPromotion ? discount : 0,
        finalPrice: isPromotion ? Math.round(price * (100 - discount) / 100) : price,
        popularity: 0,
        monthlyRevenue: 0,
        lastUpdated: new Date().toLocaleDateString('fa-IR'),
        icon
    };
    
    services.push(newService);
    filteredServices = [...services];
    
    closeModal('addServiceModal');
    renderKPICards();
    renderServicesTable();
    updateCategoryCounts();
    showToast('خدمات جدید با موفقیت ثبت شد', 'success');
}

// =====================
// ویرایش خدمات
// =====================
function editService(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;
    
    const modal = document.getElementById('editServiceModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-lg">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">✏️ ویرایش خدمات</h3>
                <p class="text-sm text-slate-500 mt-1">${service.code} - ${service.name}</p>
            </div>
            <div class="p-6 space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">کد خدمات</label>
                        <input type="text" id="edit-service-code" 
                               value="${service.code}"
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               readonly>
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">نام خدمات</label>
                        <input type="text" id="edit-service-name" 
                               value="${service.name}"
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">توضیحات</label>
                    <textarea id="edit-service-desc" 
                              rows="2"
                              class="w-full px-3 py-2 border border-slate-200 rounded-xl">${service.description}</textarea>
                </div>
                
                <div class="grid grid-cols-3 gap-4">
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">دسته‌بندی</label>
                        <select id="edit-service-category" class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                            <option value="prevention" ${service.category === 'prevention' ? 'selected' : ''}>پیشگیری</option>
                            <option value="treatment" ${service.category === 'treatment' ? 'selected' : ''}>درمانی</option>
                            <option value="surgery" ${service.category === 'surgery' ? 'selected' : ''}>جراحی</option>
                            <option value="cosmetic" ${service.category === 'cosmetic' ? 'selected' : ''}>زیبایی</option>
                            <option value="children" ${service.category === 'children' ? 'selected' : ''}>کودکان</option>
                        </select>
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">قیمت (تومان)</label>
                        <input type="number" id="edit-service-price" 
                               value="${service.price}"
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl">
                    </div>
                    <div>
                        <label class="block text-sm text-slate-600 mb-1">مدت (دقیقه)</label>
                        <input type="number" id="edit-service-duration" 
                               value="${service.duration}"
                               class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                               min="1" max="240">
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" id="edit-service-promotion" 
                                   ${service.isPromotion ? 'checked' : ''}
                                   class="w-4 h-4 text-blue-600">
                            <span class="text-sm text-slate-700">تخفیف دار</span>
                        </label>
                    </div>
                    <div id="edit-discount-container" class="${service.isPromotion ? '' : 'hidden'}">
                        <label class="block text-sm text-slate-600 mb-1">درصد تخفیف</label>
                        <div class="flex items-center gap-2">
                            <input type="number" id="edit-service-discount" 
                                   value="${service.discount}"
                                   class="w-full px-3 py-2 border border-slate-200 rounded-xl" 
                                   min="1" max="100">
                            <span class="text-sm text-slate-600">%</span>
                        </div>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-1">وضعیت</label>
                    <div class="flex items-center gap-4">
                        <label class="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="edit-service-status" value="active" 
                                   ${service.status === 'active' ? 'checked' : ''}
                                   class="w-4 h-4 text-blue-600">
                            <span class="text-sm text-slate-700">فعال</span>
                        </label>
                        <label class="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="edit-service-status" value="inactive" 
                                   ${service.status === 'inactive' ? 'checked' : ''}
                                   class="w-4 h-4 text-blue-600">
                            <span class="text-sm text-slate-700">غیرفعال</span>
                        </label>
                    </div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="closeModal('editServiceModal')" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="updateService(${service.id})" 
                        class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                    ذخیره تغییرات
                </button>
            </div>
        </div>
    `;
    
    // event listener برای نمایش/پنهان کردن تخفیف
    const promotionCheckbox = document.getElementById('edit-service-promotion');
    const discountContainer = document.getElementById('edit-discount-container');
    
    promotionCheckbox.addEventListener('change', function() {
        if (this.checked) {
            discountContainer.classList.remove('hidden');
        } else {
            discountContainer.classList.add('hidden');
        }
    });
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function updateService(serviceId) {
    const serviceIndex = services.findIndex(s => s.id === serviceId);
    if (serviceIndex === -1) return;
    
    const name = document.getElementById('edit-service-name')?.value;
    const description = document.getElementById('edit-service-desc')?.value;
    const category = document.getElementById('edit-service-category')?.value;
    const price = parseInt(document.getElementById('edit-service-price')?.value) || 0;
    const duration = parseInt(document.getElementById('edit-service-duration')?.value) || 30;
    const isPromotion = document.getElementById('edit-service-promotion')?.checked || false;
    const discount = parseInt(document.getElementById('edit-service-discount')?.value) || 0;
    const status = document.querySelector('input[name="edit-service-status"]:checked')?.value || 'active';
    
    // نام دسته‌بندی فارسی
    const categoryNames = {
        'prevention': 'پیشگیری',
        'treatment': 'درمانی',
        'surgery': 'جراحی',
        'cosmetic': 'زیبایی',
        'children': 'کودکان'
    };
    
    services[serviceIndex] = {
        ...services[serviceIndex],
        name,
        description,
        category,
        categoryName: categoryNames[category] || "عمومی",
        price,
        duration,
        status,
        isPromotion,
        discount: isPromotion ? discount : 0,
        finalPrice: isPromotion ? Math.round(price * (100 - discount) / 100) : price,
        lastUpdated: new Date().toLocaleDateString('fa-IR')
    };
    
    filteredServices = [...services];
    
    closeModal('editServiceModal');
    renderKPICards();
    renderServicesTable();
    updateCategoryCounts();
    showToast('خدمات با موفقیت ویرایش شد', 'success');
}

// =====================
// تغییر وضعیت خدمات
// =====================
function toggleServiceStatus(serviceId) {
    const serviceIndex = services.findIndex(s => s.id === serviceId);
    if (serviceIndex === -1) return;
    
    const newStatus = services[serviceIndex].status === 'active' ? 'inactive' : 'active';
    services[serviceIndex].status = newStatus;
    services[serviceIndex].lastUpdated = new Date().toLocaleDateString('fa-IR');
    
    filteredServices = [...services];
    
    renderKPICards();
    renderServicesTable();
    showToast(`وضعیت خدمات به ${newStatus === 'active' ? 'فعال' : 'غیرفعال'} تغییر یافت`, 'success');
}

// =====================
// مدیریت دسته‌بندی‌ها
// =====================
function manageCategories() {
    const modal = document.getElementById('categoriesModal');
    if (!modal) return;

    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-md">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">🗂️ مدیریت دسته‌بندی‌ها</h3>
                <p class="text-sm text-slate-500 mt-1">ویرایش و حذف دسته‌بندی خدمات</p>
            </div>
            <div class="p-6 space-y-4">
                <div class="space-y-3">
                    ${categories.map(cat => `
                        <div class="flex items-center justify-between p-3 rounded-xl border border-slate-200">
                            <div class="flex items-center gap-3">
                                <div class="text-xl">${cat.icon}</div>
                                <div>
                                    <div class="font-semibold text-slate-900">${cat.name}</div>
                                    <div class="text-sm text-slate-500">${cat.count} خدمات</div>
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <button onclick="editCategory('${cat.id}')" 
                                        class="text-blue-600 hover:text-blue-800 text-sm">
                                    ویرایش
                                </button>
                                ${cat.count === 0 ? `
                                <button onclick="deleteCategory('${cat.id}')" 
                                        class="text-rose-600 hover:text-rose-800 text-sm">
                                    حذف
                                </button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="pt-4 border-t border-slate-200">
                    <h4 class="text-sm font-semibold text-slate-900 mb-3">اضافه کردن دسته‌بندی جدید</h4>
                    <div class="space-y-3">
                        <input type="text" id="new-category-name" 
                               placeholder="نام دسته‌بندی"
                               class="w-full px-3 py-2 border border-slate-200 rounded-lg">
                        <button onclick="addNewCategory()" 
                                class="w-full px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 text-sm">
                            اضافه کردن
                        </button>
                    </div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-200">
                <button onclick="closeModal('categoriesModal')" 
                        class="w-full px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    بستن
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function updateCategoryCounts() {
    // شمارش خدمات در هر دسته‌بندی
    categories.forEach(cat => {
        cat.count = services.filter(s => s.category === cat.id).length;
    });
}

// =====================
// اعمال افزایش قیمت
// =====================
function applyPriceIncrease() {
    const increasePercent = parseInt(document.getElementById('price-increase')?.value) || 0;
    const targetCategory = document.getElementById('target-category')?.value || 'all';
    
    if (increasePercent <= 0 || increasePercent > 100) {
        showToast('لطفا درصد معتبری وارد کنید (1-100)', 'error');
        return;
    }
    
    let affectedCount = 0;
    
    services.forEach(service => {
        if (service.status === 'active' && 
            (targetCategory === 'all' || service.category === targetCategory)) {
            // افزایش قیمت
            const increaseAmount = Math.round(service.price * increasePercent / 100);
            service.price += increaseAmount;
            
            // محاسبه مجدد قیمت نهایی در صورت تخفیف
            if (service.isPromotion) {
                service.finalPrice = Math.round(service.price * (100 - service.discount) / 100);
            } else {
                service.finalPrice = service.price;
            }
            
            service.lastUpdated = new Date().toLocaleDateString('fa-IR');
            affectedCount++;
        }
    });
    
    filteredServices = [...services];
    
    renderKPICards();
    renderServicesTable();
    showToast(`قیمت ${affectedCount} خدمات ${increasePercent}% افزایش یافت`, 'success');
    
    // ریست فیلدها
    document.getElementById('price-increase').value = '';
    document.getElementById('target-category').value = 'all';
}

// =====================
// صفحه‌بندی
// =====================
function nextServicesPage() {
    const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderServicesTable();
    }
}

function previousServicesPage() {
    if (currentPage > 1) {
        currentPage--;
        renderServicesTable();
    }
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

function exportServices() {
    // شبیه‌سازی خروجی CSV
    const csvContent = services.map(s => 
        `${s.code},${s.name},${s.categoryName},${s.price},${s.duration},${s.status}`
    ).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'services-list.csv';
    a.click();
    
    showToast('فایل CSV آماده شد', 'success');
}

function viewServicesReport() {
    showToast('گزارش فروش خدمات آماده شد', 'info');
}

// =====================
// تابع مقداردهی اولیه
// =====================
function initServicesPage() {
    console.log("🛠️ صفحه خدمات بارگذاری شد");
    
    // رندر اولیه
    renderKPICards();
    renderServicesTable();
    updateCategoryCounts();
    
    // اضافه کردن event listeners
    setTimeout(() => {
        const searchInput = document.getElementById('search-services');
        if (searchInput) {
            searchInput.addEventListener('input', filterServices);
        }
        
        const categoryFilter = document.getElementById('filter-category');
        const statusFilter = document.getElementById('filter-status');
        if (categoryFilter) categoryFilter.addEventListener('change', filterServices);
        if (statusFilter) statusFilter.addEventListener('change', filterServices);
    }, 100);
}

// =====================
// خودکار اجرا شدن
// =====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('section[data-script="services"]')) {
        initServicesPage();
    }
});

// برای استفاده در app.js مرکزی
if (typeof window.pageInit === 'function') {
    window.pageInit.services = initServicesPage;
}