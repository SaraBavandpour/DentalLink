
let patientData = {
    name: "علی موسوی",
    id: "BN-001",
    upcomingAppointments: 2,
    pastAppointments: 8,
    activePrescriptions: 1,
    pendingPayments: 0,
    pendingAmount: "0 تومان",
    nextAppointment: "فردا",
    lastAppointment: "۱ هفته پیش",
    prescriptionExpiry: "۲ هفته دیگر"
};

let selectedService = null;
let selectedDoctor = null;
let selectedDate = null;
let selectedTime = null;
let appointmentStep = 1;

// داده‌های نمونه خدمات
const servicesData = {
    1: {
        id: 1,
        name: "جرم‌گیری کامل",
        price: "800,000 تومان",
        duration: "۴۵ دقیقه",
        category: "پیشگیری",
        description: "جرم‌گیری حرفه‌ای تمام دندان‌ها به همراه بروساژ و پالیش"
    },
    2: {
        id: 2,
        name: "درمان ریشه (عصب‌کشی)",
        price: "1,500,000 تومان",
        duration: "۹۰ دقیقه",
        category: "درمانی",
        description: "عصب‌کشی دندان با تجهیزات مدرن روتاری و تضمین کیفیت"
    },
    3: {
        id: 3,
        name: "کشیدن دندان عقل",
        price: "750,000 تومان",
        duration: "۲۰ دقیقه",
        category: "جراحی",
        description: "کشیدن دندان عقل با بی‌حسی موضعی و مراقبت کامل بعد از عمل"
    },
    4: {
        id: 4,
        name: "لمینت سرامیکی",
        price: "3,500,000 تومان",
        duration: "۶۰ دقیقه",
        category: "زیبایی",
        description: "لمینت سرامیکی برای اصلاح طرح لبخند و زیبایی دندان‌ها"
    },
    5: {
        id: 5,
        name: "فلورایدتراپی کودکان",
        price: "300,000 تومان",
        duration: "۲۰ دقیقه",
        category: "کودکان",
        description: "فلورایدتراپی مخصوص دندان‌های شیری برای پیشگیری از پوسیدگی"
    },
    6: {
        id: 6,
        name: "بلیچینگ (سفید کردن)",
        price: "2,500,000 تومان",
        duration: "۴۵ دقیقه",
        category: "سفید کردن",
        description: "سفید کردن دندان با لیزر و مواد مخصوص برای لبخند درخشان"
    }
};

// داده‌های نمونه پزشکان
const doctorsData = [
    {
        id: 1,
        name: "دکتر رضایی",
        specialty: "جراح لثه",
        description: "تخصص در جراحی لثه و ایمپلنت",
        rating: 4.8,
        availableToday: 3,
        color: "blue"
    },
    {
        id: 2,
        name: "دکتر صالحی",
        specialty: "ارتدنسی",
        description: "متخصص ارتدنسی و زیبایی دندان",
        rating: 4.9,
        availableTomorrow: 4,
        color: "emerald"
    },
    {
        id: 3,
        name: "دکتر محمدی",
        specialty: "درمان ریشه",
        description: "تخصص در درمان ریشه و اندودانتیکس",
        rating: 4.7,
        availableAfterTomorrow: 5,
        color: "amber"
    }
];

// داده‌های نمونه نوبت‌ها
const appointmentsData = [
    {
        id: "AP-001",
        service: "جرم‌گیری کامل",
        doctor: "دکتر صالحی",
        date: "۱۴۰۲/۱۲/۲۰",
        time: "۱۰:۳۰",
        status: "آینده",
        color: "blue"
    },
    {
        id: "AP-002",
        service: "معاینه دوره‌ای",
        doctor: "دکتر رضایی",
        date: "۱۴۰۲/۱۲/۲۵",
        time: "۱۴:۰۰",
        status: "آینده",
        color: "blue"
    },
    {
        id: "AP-003",
        service: "درمان عفونت",
        doctor: "دکتر رضایی",
        date: "۱۴۰۲/۱۲/۱۰",
        time: "۰۹:۰۰",
        status: "انجام شده",
        color: "emerald"
    },
    {
        id: "AP-004",
        service: "کشیدن دندان عقل",
        doctor: "دکتر محمدی",
        date: "۱۴۰۲/۱۰/۱۵",
        time: "۱۱:۳۰",
        status: "انجام شده",
        color: "emerald"
    }
];

// ============================================
// توابع اصلی مدیریت تب‌ها
// ============================================

/**
 * تغییر تب اصلی
 */
function switchPatientTab(tabName) {
    // مخفی کردن همه تب‌ها
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
        tab.classList.add('hidden');
    });
    
    // غیرفعال کردن همه دکمه‌های تب
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active', 'border-blue-600', 'text-blue-600');
        button.classList.add('border-transparent', 'text-slate-500');
    });
    
    // فعال کردن تب انتخاب شده
    const contentElement = document.getElementById(`${tabName}-content`);
    const buttonElement = document.getElementById(`tab-${tabName}`);
    
    if (contentElement) {
        contentElement.classList.remove('hidden');
        contentElement.classList.add('active');
    }
    
    if (buttonElement) {
        buttonElement.classList.add('active', 'border-blue-600', 'text-blue-600');
        buttonElement.classList.remove('border-transparent', 'text-slate-500');
    }
    
    // بارگذاری داده‌های مربوط به تب
    switch(tabName) {
        case 'services':
            initServicesTab();
            break;
        case 'book-appointment':
            initBookAppointmentTab();
            break;
        case 'my-appointments':
            loadAppointments();
            break;
        case 'medical-records':
            loadMedicalRecords();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

/**
 * تغییر تب فرعی پرونده پزشکی
 */
function switchMedicalSubTab(subTabName) {
    // مخفی کردن همه تب‌های فرعی
    document.querySelectorAll('.subtab-content').forEach(tab => {
        tab.classList.remove('active');
        tab.classList.add('hidden');
    });
    
    // غیرفعال کردن همه دکمه‌های تب فرعی
    document.querySelectorAll('.subtab-button').forEach(button => {
        button.classList.remove('active', 'border-blue-600', 'text-blue-600');
        button.classList.add('border-transparent', 'text-slate-500');
    });
    
    // فعال کردن تب فرعی انتخاب شده
    const contentElement = document.getElementById(`${subTabName}-content`);
    const buttonElement = document.getElementById(`subtab-${subTabName}`);
    
    if (contentElement) {
        contentElement.classList.remove('hidden');
        contentElement.classList.add('active');
    }
    
    if (buttonElement) {
        buttonElement.classList.add('active', 'border-blue-600', 'text-blue-600');
        buttonElement.classList.remove('border-transparent', 'text-slate-500');
    }
}

// ============================================
// مدیریت تب خدمات
// ============================================

/**
 * مقداردهی اولیه تب خدمات
 */
function initServicesTab() {
    setupServiceSearch();
    setupServiceRating();
    setupServiceFilters();
}

/**
 * انتخاب یک خدمت
 */
function selectService(serviceId) {
    selectedService = servicesData[serviceId];
    
    if (!selectedService) {
        console.error('خدمت مورد نظر یافت نشد:', serviceId);
        return;
    }
    
    // نمایش کارت خدمات انتخاب شده
    const card = document.getElementById('selected-service-card');
    if (card) {
        card.classList.remove('hidden');
        document.getElementById('selected-service-name').textContent = selectedService.name;
        document.getElementById('selected-service-price').textContent = selectedService.price;
        document.getElementById('selected-service-duration').textContent = selectedService.duration;
        document.getElementById('selected-service-category').textContent = selectedService.category;
    }
    
    // برجسته کردن سرویس انتخاب شده
    document.querySelectorAll('.border').forEach(card => {
        card.classList.remove('border-blue-500', 'ring-2', 'ring-blue-100');
    });
    
    const selectedCard = document.querySelector(`[onclick="selectService(${serviceId})"]`)?.closest('.border');
    if (selectedCard) {
        selectedCard.classList.add('border-blue-500', 'ring-2', 'ring-blue-100');
    }
}

/**
 * رزرو خدمت انتخاب شده
 */
function bookSelectedService() {
    if (!selectedService) {
        showNotification('لطفا ابتدا یک خدمت انتخاب کنید', 'error');
        return;
    }
    
    switchPatientTab('book-appointment');
    
    // تنظیم خودکار خدمت در فرم رزرو
    const serviceSelect = document.getElementById('appointment-service');
    if (serviceSelect) {
        serviceSelect.value = selectedService.id;
    }
}

/**
 * راه‌اندازی جستجوی خدمات
 */
function setupServiceSearch() {
    const searchInput = document.getElementById('service-search');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.trim().toLowerCase();
        const serviceCards = document.querySelectorAll('#services-content .border');
        
        serviceCards.forEach(card => {
            const serviceName = card.querySelector('h4')?.textContent.toLowerCase() || '';
            const serviceDesc = card.querySelector('p')?.textContent.toLowerCase() || '';
            
            if (serviceName.includes(searchTerm) || serviceDesc.includes(searchTerm) || !searchTerm) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
}

/**
 * راه‌اندازی فیلترهای خدمات
 */
function setupServiceFilters() {
    const categoryFilter = document.getElementById('service-category');
    if (!categoryFilter) return;
    
    categoryFilter.addEventListener('change', function() {
        const selectedCategory = this.value;
        const serviceCards = document.querySelectorAll('#services-content .border');
        
        serviceCards.forEach(card => {
            const categoryElement = card.querySelector('span.bg-blue-50, span.bg-emerald-50, span.bg-rose-50, span.bg-purple-50, span.bg-amber-50, span.bg-indigo-50');
            const categoryText = categoryElement?.textContent.toLowerCase() || '';
            
            if (selectedCategory === 'all' || categoryText.includes(selectedCategory)) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(10px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
}

/**
 * راه‌اندازی سیستم امتیازدهی خدمات
 */
function setupServiceRating() {
    const serviceCards = document.querySelectorAll('#services-content .border');
    
    serviceCards.forEach(card => {
        // اگر قبلاً رتبه‌بندی اضافه شده، از اضافه کردن مجدد خودداری کن
        if (card.querySelector('.rating-stars')) return;
        
        const ratingContainer = document.createElement('div');
        ratingContainer.className = 'rating-stars flex items-center gap-1 mt-2';
        ratingContainer.innerHTML = `
            <div class="flex">
                ${[1,2,3,4,5].map(i => `
                    <span class="text-xs text-amber-400 cursor-pointer hover:text-amber-500 transition-colors" 
                          data-rating="${i}"
                          onmouseover="highlightStars(this, ${i})"
                          onmouseout="resetStars(this)"
                          onclick="rateService(${i}, this.closest('.border'))">★</span>
                `).join('')}
            </div>
            <span class="text-xs text-slate-500">(۰ نظر)</span>
        `;
        
        const infoContainer = card.querySelector('.flex.items-center.justify-between')?.parentElement;
        if (infoContainer) {
            infoContainer.appendChild(ratingContainer);
        }
    });
}

/**
 * برجسته کردن ستاره‌ها هنگام هاور
 */
function highlightStars(element, rating) {
    const stars = element.parentElement.querySelectorAll('span[data-rating]');
    stars.forEach(star => {
        const starRating = parseInt(star.getAttribute('data-rating'));
        if (starRating <= rating) {
            star.classList.add('text-amber-500');
            star.classList.remove('text-amber-400');
        } else {
            star.classList.add('text-slate-300');
            star.classList.remove('text-amber-400');
        }
    });
}

/**
 * بازنشانی حالت ستاره‌ها
 */
function resetStars(element) {
    const stars = element.parentElement.querySelectorAll('span[data-rating]');
    stars.forEach(star => {
        star.classList.remove('text-amber-500', 'text-slate-300');
        star.classList.add('text-amber-400');
    });
}

/**
 * امتیازدهی به یک خدمت
 */
function rateService(rating, serviceCard) {
    const serviceName = serviceCard.querySelector('h4')?.textContent || 'خدمت';
    showNotification(`از اینکه به "${serviceName}" ${rating} ستاره دادید متشکریم!`, 'success');
    
    // ذخیره رتبه در localStorage
    const serviceId = serviceCard.querySelector('button[onclick^="selectService"]')?.getAttribute('onclick')?.match(/\d+/)?.[0];
    if (serviceId) {
        const ratings = JSON.parse(localStorage.getItem('serviceRatings') || '{}');
        ratings[serviceId] = rating;
        localStorage.setItem('serviceRatings', JSON.stringify(ratings));
    }
}

// ============================================
// مدیریت رزرو نوبت
// ============================================

/**
 * مقداردهی اولیه تب رزرو نوبت
 */
function initBookAppointmentTab() {
    setupCalendar();
    setupTimeSlots();
    setupDoctorSelection();
    loadAvailableServices();
}

/**
 * رفتن به مرحله بعدی رزرو
 */
function nextStep(step) {
    // اعتبارسنجی مرحله قبل
    if (!validateStep(step - 1)) {
        return;
    }
    
    // مخفی کردن همه مراحل
    for (let i = 1; i <= 4; i++) {
        const stepElement = document.getElementById(`step${i}`);
        if (stepElement) {
            stepElement.classList.add('hidden');
        }
    }
    
    // نمایش مرحله جدید
    const currentStep = document.getElementById(`step${step}`);
    if (currentStep) {
        currentStep.classList.remove('hidden');
        appointmentStep = step;
        
        // بروزرسانی خلاصه در مرحله ۴
        if (step === 4) {
            updateAppointmentSummary();
        }
        
        // اسکرول به بالای مرحله
        currentStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * بازگشت به مرحله قبل
 */
function prevStep(step) {
    nextStep(step);
}

/**
 * اعتبارسنجی هر مرحله
 */
function validateStep(step) {
    switch(step) {
        case 1:
            const service = document.getElementById('appointment-service');
            if (!service || !service.value) {
                showNotification('لطفا نوع خدمت را انتخاب کنید', 'error');
                return false;
            }
            return true;
            
        case 2:
            if (!selectedDoctor) {
                showNotification('لطفا پزشک را انتخاب کنید', 'error');
                return false;
            }
            return true;
            
        case 3:
            if (!selectedDate || !selectedTime) {
                showNotification('لطفا تاریخ و ساعت مراجعه را انتخاب کنید', 'error');
                return false;
            }
            return true;
            
        default:
            return true;
    }
}

/**
 * راه‌اندازی انتخاب پزشک
 */
function setupDoctorSelection() {
    document.querySelectorAll('.doctor-card').forEach(card => {
        card.addEventListener('click', function() {
            // حذف انتخاب قبلی
            document.querySelectorAll('.doctor-card').forEach(c => {
                c.classList.remove('border-blue-500', 'bg-blue-50');
            });
            
            // انتخاب جدید
            this.classList.add('border-blue-500', 'bg-blue-50');
            selectedDoctor = this.getAttribute('data-doctor');
            
            // ذخیره نام پزشک برای نمایش
            const doctorName = this.querySelector('.font-semibold')?.textContent;
            if (doctorName) {
                selectedDoctor = doctorName;
            }
        });
    });
}

/**
 * راه‌اندازی تقویم
 */
function setupCalendar() {
    const currentMonthElement = document.getElementById('current-month');
    const calendarDaysElement = document.getElementById('calendar-days');
    
    if (!currentMonthElement || !calendarDaysElement) return;
    
    const today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();
    
    // تبدیل به تاریخ شمسی (ساده شده)
    const persianMonths = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 
                          'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    
    function renderCalendar() {
        // نمایش ماه و سال
        currentMonthElement.textContent = `${persianMonths[currentMonth]} ${currentYear + 578}`;
        
        // پاک کردن روزهای قبلی
        calendarDaysElement.innerHTML = '';
        
        // روزهای هفته
        const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
        weekDays.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'text-center text-sm text-slate-500 py-2';
            dayElement.textContent = day;
            calendarDaysElement.appendChild(dayElement);
        });
        
        // روزهای ماه
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        
        // روزهای خالی قبل از شروع ماه
        for (let i = 0; i < (firstDay + 1) % 7; i++) {
            const emptyDay = document.createElement('div');
            calendarDaysElement.appendChild(emptyDay);
        }
        
        // روزهای ماه
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = `text-center py-2 rounded-lg cursor-pointer hover:bg-slate-100 transition-colors ${
                day === today.getDate() && currentMonth === today.getMonth() 
                    ? 'bg-blue-100 text-blue-600 font-semibold' 
                    : 'text-slate-900'
            }`;
            dayElement.textContent = day;
            dayElement.addEventListener('click', () => selectDate(day));
            calendarDaysElement.appendChild(dayElement);
        }
    }
    
    // تابع انتخاب تاریخ
    window.selectDate = function(day) {
        selectedDate = `${currentYear + 578}/${(currentMonth + 1).toString().padStart(2, '0')}/${day.toString().padStart(2, '0')}`;
        
        // حذف انتخاب قبلی
        document.querySelectorAll('#calendar-days > div').forEach(element => {
            element.classList.remove('bg-blue-600', 'text-white');
        });
        
        // برجسته کردن روز انتخاب شده
        const selectedElement = Array.from(document.querySelectorAll('#calendar-days > div'))
            .find(el => el.textContent === day.toString());
        if (selectedElement) {
            selectedElement.classList.add('bg-blue-600', 'text-white');
            selectedElement.classList.remove('bg-blue-100', 'text-blue-600', 'hover:bg-slate-100');
        }
        
        // بارگذاری ساعات خالی برای تاریخ انتخاب شده
        updateTimeSlots();
    };
    
    // توابع تغییر ماه
    window.prevMonth = function() {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    };
    
    window.nextMonth = function() {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    };
    
    // رندر اولیه
    renderCalendar();
}

/**
 * راه‌اندازی انتخاب ساعت
 */
function setupTimeSlots() {
    const timeSlotsContainer = document.getElementById('time-slots');
    if (!timeSlotsContainer) return;
    
    // ساعات نمونه
    const sampleTimes = ['۰۹:۰۰', '۱۰:۳۰', '۱۲:۰۰', '۱۴:۰۰', '۱۵:۳۰', '۱۷:۰۰'];
    
    timeSlotsContainer.innerHTML = '';
    sampleTimes.forEach(time => {
        const timeElement = document.createElement('div');
        timeElement.className = 'text-center py-2 border border-slate-200 rounded-lg text-sm hover:bg-slate-50 cursor-pointer time-slot';
        timeElement.textContent = time;
        timeElement.addEventListener('click', () => selectTime(time));
        timeSlotsContainer.appendChild(timeElement);
    });
}

/**
 * به‌روزرسانی ساعات خالی
 */
function updateTimeSlots() {
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('bg-blue-600', 'text-white');
    });
    selectedTime = null;
}

/**
 * انتخاب ساعت
 */
function selectTime(time) {
    selectedTime = time;
    
    // حذف انتخاب قبلی
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('bg-blue-600', 'text-white');
        slot.classList.add('border-slate-200', 'text-slate-900');
    });
    
    // برجسته کردن ساعت انتخاب شده
    const selectedSlot = Array.from(document.querySelectorAll('.time-slot'))
        .find(slot => slot.textContent === time);
    if (selectedSlot) {
        selectedSlot.classList.remove('border-slate-200', 'text-slate-900');
        selectedSlot.classList.add('bg-blue-600', 'text-white');
    }
}

/**
 * بارگذاری خدمات قابل رزرو
 */
function loadAvailableServices() {
    const serviceSelect = document.getElementById('appointment-service');
    if (!serviceSelect) return;
    
    // پاک کردن گزینه‌های قبلی (به جز گزینه اول)
    while (serviceSelect.options.length > 1) {
        serviceSelect.remove(1);
    }
    
    // اضافه کردن خدمات
    Object.values(servicesData).forEach(service => {
        const option = document.createElement('option');
        option.value = service.id;
        option.textContent = service.name;
        serviceSelect.appendChild(option);
    });
}

/**
 * بروزرسانی خلاصه نوبت
 */
function updateAppointmentSummary() {
    const serviceSelect = document.getElementById('appointment-service');
    const selectedOption = serviceSelect?.options[serviceSelect.selectedIndex];
    
    if (!selectedOption) return;
    
    // اطلاعات خدمت
    document.getElementById('summary-service').textContent = selectedOption.text;
    document.getElementById('summary-doctor').textContent = selectedDoctor || 'انتخاب نشده';
    document.getElementById('summary-date').textContent = selectedDate || 'انتخاب نشده';
    document.getElementById('summary-time').textContent = selectedTime || 'انتخاب نشده';
    
    // مدت زمان
    const service = servicesData[selectedOption.value];
    document.getElementById('summary-duration').textContent = service?.duration || '۳۰ دقیقه';
    
    // قیمت
    document.getElementById('summary-price').textContent = service?.price || '500,000 تومان';
}

/**
 * تأیید نهایی نوبت
 */
function confirmAppointment() {
    // بررسی اتصال اینترنت
    if (!navigator.onLine) {
        showNotification('اتصال اینترنت برقرار نیست. نوبت به صورت آفلاین ذخیره شد.', 'warning');
        saveOfflineAppointment();
        return;
    }
    
    const service = document.getElementById('summary-service').textContent;
    const doctor = document.getElementById('summary-doctor').textContent;
    const date = document.getElementById('summary-date').textContent;
    const time = document.getElementById('summary-time').textContent;
    const notes = document.getElementById('final-notes').value;
    
    // ایجاد کد پیگیری
    const trackingCode = `AP-${Date.now().toString().slice(-6)}`;
    
    // نمایش پیام موفقیت
    showNotification(`
        ✅ نوبت شما با موفقیت ثبت شد!
        
        خدمت: ${service}
        پزشک: ${doctor}
        تاریخ: ${date}
        ساعت: ${time}
        
        کد پیگیری: ${trackingCode}
    `, 'success');
    
    // افزودن به لیست نوبت‌ها
    addNewAppointment({
        id: trackingCode,
        service: service,
        doctor: doctor,
        date: date,
        time: time,
        status: 'آینده',
        color: 'blue',
        notes: notes
    });
    
    // بازنشانی فرم
    resetAppointmentForm();
    
    // تغییر به تب نوبت‌های من
    switchPatientTab('my-appointments');
}

/**
 * ذخیره نوبت در حالت آفلاین
 */
function saveOfflineAppointment() {
    const service = document.getElementById('summary-service').textContent;
    const doctor = document.getElementById('summary-doctor').textContent;
    const date = document.getElementById('summary-date').textContent;
    const time = document.getElementById('summary-time').textContent;
    const notes = document.getElementById('final-notes').value;
    
    const offlineAppointments = JSON.parse(localStorage.getItem('offlineAppointments') || '[]');
    offlineAppointments.push({
        service,
        doctor,
        date,
        time,
        notes,
        createdAt: new Date().toISOString()
    });
    
    localStorage.setItem('offlineAppointments', JSON.stringify(offlineAppointments));
    resetAppointmentForm();
    switchPatientTab('my-appointments');
}

/**
 * همگام‌سازی نوبت‌های آفلاین
 */
async function syncOfflineAppointments() {
    const offlineAppointments = JSON.parse(localStorage.getItem('offlineAppointments') || '[]');
    
    if (offlineAppointments.length === 0) return;
    
    showNotification('در حال همگام‌سازی نوبت‌های آفلاین...', 'info');
    
    try {
        // شبیه‌سازی ارسال به سرور
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // افزودن به لیست نوبت‌ها
        offlineAppointments.forEach((appointment, index) => {
            const trackingCode = `AP-OFF-${Date.now().toString().slice(-6)}-${index}`;
            addNewAppointment({
                id: trackingCode,
                service: appointment.service,
                doctor: appointment.doctor,
                date: appointment.date,
                time: appointment.time,
                status: 'آینده',
                color: 'blue',
                notes: appointment.notes
            });
        });
        
        // پاک کردن از localStorage
        localStorage.removeItem('offlineAppointments');
        
        showNotification('نوبت‌های آفلاین با موفقیت همگام شدند.', 'success');
    } catch (error) {
        console.error('خطا در همگام‌سازی:', error);
        showNotification('خطا در همگام‌سازی نوبت‌های آفلاین', 'error');
    }
}

/**
 * افزودن نوبت جدید به لیست
 */
function addNewAppointment(appointment) {
    appointmentsData.unshift(appointment);
    loadAppointments();
    
    // به‌روزرسانی تعداد نوبت‌های آینده
    patientData.upcomingAppointments = appointmentsData.filter(a => a.status === 'آینده').length;
    document.getElementById('upcoming-appointments').textContent = patientData.upcomingAppointments;
}

/**
 * بازنشانی فرم رزرو
 */
function resetAppointmentForm() {
    selectedService = null;
    selectedDoctor = null;
    selectedDate = null;
    selectedTime = null;
    appointmentStep = 1;
    
    // پاک کردن فیلدها
    const fields = ['appointment-service', 'appointment-notes', 'final-notes'];
    fields.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.value = '';
    });
    
    // بازنشانی انتخاب پزشک
    document.querySelectorAll('.doctor-card').forEach(c => {
        c.classList.remove('border-blue-500', 'bg-blue-50');
    });
    
    // بازنشانی انتخاب زمان
    document.querySelectorAll('.time-slot').forEach(s => {
        s.classList.remove('bg-blue-600', 'text-white');
        s.classList.add('border-slate-200', 'text-slate-900');
    });
    
    // نمایش مرحله اول
    document.getElementById('step1').classList.remove('hidden');
    for (let i = 2; i <= 4; i++) {
        const stepElement = document.getElementById(`step${i}`);
        if (stepElement) {
            stepElement.classList.add('hidden');
        }
    }
    
    // مخفی کردن کارت خدمات انتخاب شده
    const serviceCard = document.getElementById('selected-service-card');
    if (serviceCard) {
        serviceCard.classList.add('hidden');
    }
}

// ============================================
// مدیریت نوبت‌های من
// ============================================

/**
 * بارگذاری نوبت‌ها
 */
function loadAppointments(filter = 'all') {
    const container = document.getElementById('appointments-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    // فیلتر کردن نوبت‌ها
    let filteredAppointments = appointmentsData;
    if (filter !== 'all') {
        filteredAppointments = appointmentsData.filter(app => {
            if (filter === 'upcoming') return app.status === 'آینده';
            if (filter === 'past') return app.status === 'انجام شده';
            if (filter === 'cancelled') return app.status === 'لغو شده';
            return true;
        });
    }
    
    // نمایش پیام عدم وجود نوبت
    if (filteredAppointments.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 text-slate-500">
                <div class="text-4xl mb-4">📅</div>
                <div class="text-sm">هیچ نوبتی یافت نشد</div>
            </div>
        `;
        return;
    }
    
    // نمایش نوبت‌ها
    filteredAppointments.forEach(app => {
        const colors = {
            blue: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
            emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200' },
            amber: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
            rose: { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200' }
        };
        
        const color = colors[app.color] || colors.blue;
        
        const html = `
            <div class="border border-slate-200 rounded-xl p-4 hover:shadow-sm transition-all hover-lift ${color.border}">
                <div class="flex items-center justify-between mb-3">
                    <div>
                        <div class="text-sm font-semibold text-slate-900">${app.service}</div>
                        <div class="text-[12px] text-slate-500">${app.doctor}</div>
                    </div>
                    <span class="px-2 py-1 text-xs rounded-full ${color.bg} ${color.text}">
                        ${app.status}
                    </span>
                </div>
                <div class="flex items-center justify-between text-sm">
                    <div class="flex items-center gap-4 flex-wrap">
                        <span class="text-slate-600 flex items-center gap-1">
                            <span>📅</span>
                            <span>${app.date}</span>
                        </span>
                        <span class="text-slate-600 flex items-center gap-1">
                            <span>⏰</span>
                            <span>${app.time}</span>
                        </span>
                        <span class="text-slate-600 flex items-center gap-1">
                            <span>🆔</span>
                            <span>${app.id}</span>
                        </span>
                    </div>
                    <div class="flex items-center gap-2 mt-2 sm:mt-0">
                        <button onclick="viewAppointment('${app.id}')" 
                                class="text-xs px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50">
                            مشاهده
                        </button>
                        ${app.status === 'آینده' ? `
                        <button onclick="cancelAppointment('${app.id}')" 
                                class="text-xs px-3 py-1.5 border border-rose-200 text-rose-600 rounded-lg hover:bg-rose-50">
                            لغو نوبت
                        </button>` : ''}
                        ${app.status === 'انجام شده' ? `
                        <button onclick="printAppointment('${app.id}')" 
                                class="text-xs px-3 py-1.5 border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50">
                            چاپ رسید
                        </button>` : ''}
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += html;
    });
}

/**
 * مشاهده جزییات نوبت
 */
function viewAppointment(appointmentId) {
    const appointment = appointmentsData.find(a => a.id === appointmentId);
    if (!appointment) {
        showNotification('نوبت مورد نظر یافت نشد', 'error');
        return;
    }
    
    showModal(`
        <div class="p-6">
            <h3 class="text-lg font-bold text-slate-900 mb-4">📋 جزییات نوبت</h3>
            <div class="space-y-4">
                <div class="flex justify-between border-b pb-3">
                    <span class="text-slate-600">کد نوبت:</span>
                    <span class="font-semibold">${appointment.id}</span>
                </div>
                <div class="flex justify-between border-b pb-3">
                    <span class="text-slate-600">خدمت:</span>
                    <span class="font-semibold">${appointment.service}</span>
                </div>
                <div class="flex justify-between border-b pb-3">
                    <span class="text-slate-600">پزشک:</span>
                    <span class="font-semibold">${appointment.doctor}</span>
                </div>
                <div class="flex justify-between border-b pb-3">
                    <span class="text-slate-600">تاریخ:</span>
                    <span class="font-semibold">${appointment.date}</span>
                </div>
                <div class="flex justify-between border-b pb-3">
                    <span class="text-slate-600">ساعت:</span>
                    <span class="font-semibold">${appointment.time}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-slate-600">وضعیت:</span>
                    <span class="font-semibold px-2 py-1 rounded-full ${getStatusColor(appointment.status)}">
                        ${appointment.status}
                    </span>
                </div>
            </div>
        </div>
    `, 'جزییات نوبت');
}

/**
 * دریافت رنگ وضعیت
 */
function getStatusColor(status) {
    const colors = {
        'آینده': 'bg-blue-100 text-blue-700',
        'انجام شده': 'bg-emerald-100 text-emerald-700',
        'لغو شده': 'bg-rose-100 text-rose-700'
    };
    return colors[status] || 'bg-slate-100 text-slate-700';
}

/**
 * لغو نوبت
 */
function cancelAppointment(appointmentId) {
    const appointment = appointmentsData.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    showConfirmationModal(
        `آیا از لغو نوبت "${appointment.service}" در تاریخ ${appointment.date} ساعت ${appointment.time} اطمینان دارید؟`,
        () => {
            // بروزرسانی وضعیت نوبت
            appointment.status = 'لغو شده';
            appointment.color = 'rose';
            
            // به‌روزرسانی لیست
            loadAppointments();
            
            // به‌روزرسانی آمار
            patientData.upcomingAppointments = appointmentsData.filter(a => a.status === 'آینده').length;
            document.getElementById('upcoming-appointments').textContent = patientData.upcomingAppointments;
            
            showNotification('نوبت با موفقیت لغو شد', 'success');
        },
        'لغو نوبت'
    );
}

/**
 * چاپ رسید نوبت
 */
function printAppointment(appointmentId) {
    const appointment = appointmentsData.find(a => a.id === appointmentId);
    if (!appointment) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>رسید نوبت ${appointment.id}</title>
            <style>
                body { font-family: Tahoma, sans-serif; direction: rtl; padding: 20px; }
                .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
                .info { margin: 20px 0; }
                .info-row { display: flex; justify-content: space-between; margin: 10px 0; }
                .footer { margin-top: 50px; text-align: center; color: #666; font-size: 12px; }
                @media print { body { padding: 0; } }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>کلینیک دندانپزشکی دکتر رضایی</h1>
                <h3>رسید نوبت شماره: ${appointment.id}</h3>
            </div>
            <div class="info">
                <div class="info-row"><strong>بیمار:</strong> ${patientData.name}</div>
                <div class="info-row"><strong>خدمت:</strong> ${appointment.service}</div>
                <div class="info-row"><strong>پزشک:</strong> ${appointment.doctor}</div>
                <div class="info-row"><strong>تاریخ:</strong> ${appointment.date}</div>
                <div class="info-row"><strong>ساعت:</strong> ${appointment.time}</div>
                <div class="info-row"><strong>وضعیت:</strong> ${appointment.status}</div>
            </div>
            <div class="footer">
                <p>آدرس: تهران، خیابان ولیعصر</p>
                <p>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</p>
                <p>این رسید را هنگام مراجعه همراه داشته باشید.</p>
            </div>
            <script>window.print();</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// ============================================
// مدیریت پرونده پزشکی
// ============================================

/**
 * بارگذاری اطلاعات پرونده پزشکی
 */
function loadMedicalRecords() {
    setupProgressChart();
    setupRadiologyGallery();
    setupAllergiesManagement();
}

/**
 * راه‌اندازی نمودار آماری
 */
function setupProgressChart() {
    // داده‌های نمونه برای نمودار
    const monthlyData = [
        { month: 'بهمن', visits: 8 },
        { month: 'اسفند', visits: 6 },
        { month: 'فروردین', visits: 9 },
        { month: 'اردیبهشت', visits: 7 },
        { month: 'خرداد', visits: 10 },
        { month: 'تیر', visits: 8 }
    ];
    
    const serviceDistribution = [
        { category: 'درمانی', count: 12, color: 'bg-blue-500' },
        { category: 'پیشگیری', count: 8, color: 'bg-emerald-500' },
        { category: 'زیبایی', count: 5, color: 'bg-purple-500' },
        { category: 'جراحی', count: 3, color: 'bg-amber-500' }
    ];
    
    // به‌روزرسانی HTML نمودار
    const chartContainer = document.getElementById('progress-chart-container');
    if (chartContainer) {
        chartContainer.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <div class="text-sm text-slate-600 mb-3">تعداد مراجعات در ۶ ماه اخیر</div>
                    <div class="space-y-2">
                        ${monthlyData.map(item => `
                            <div class="flex items-center gap-3">
                                <div class="text-xs text-slate-600 w-16">${item.month}</div>
                                <div class="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                                    <div class="h-full bg-blue-500 rounded-full transition-all duration-500" 
                                         style="width: ${(item.visits / 10) * 100}%"></div>
                                </div>
                                <div class="text-xs text-slate-900 w-8">${item.visits}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div>
                    <div class="text-sm text-slate-600 mb-3">توزیع خدمات دریافتی</div>
                    <div class="space-y-3">
                        ${serviceDistribution.map(item => `
                            <div class="flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 rounded-full ${item.color}"></div>
                                    <div class="text-sm text-slate-900">${item.category}</div>
                                </div>
                                <div class="text-sm text-slate-600">${item.count} بار</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }
}

/**
 * راه‌اندازی گالری تصاویر رادیولوژی
 */
function setupRadiologyGallery() {
    const images = [
        { id: 1, name: 'OPG کامل', date: '۱۴۰۲/۱۱/۱۰', type: 'opg' },
        { id: 2, name: 'پری‌اپیکال دندان ۷', date: '۱۴۰۲/۱۲/۱۰', type: 'pa' },
        { id: 3, name: 'سی‌تی اسکن فک', date: '۱۴۰۲/۰۹/۱۵', type: 'ct' }
    ];
    
    images.forEach(image => {
        const viewBtn = document.querySelector(`[onclick="viewImage('${image.type}-${image.name.split(' ')[0].toLowerCase()}')"]`);
        if (viewBtn) {
            viewBtn.addEventListener('click', () => {
                showRadiologyImage(image);
            });
        }
    });
}

/**
 * نمایش تصویر رادیولوژی
 */
function showRadiologyImage(image) {
    showModal(`
        <div class="p-6">
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-slate-900">${image.name}</h3>
                <span class="text-sm text-slate-500">${image.date}</span>
            </div>
            <div class="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-8 flex items-center justify-center min-h-[400px]">
                <div class="text-center">
                    <div class="text-6xl mb-4">🦷</div>
                    <div class="text-lg text-slate-700">${image.name}</div>
                    <div class="text-sm text-slate-500 mt-2">برای مشاهده تصویر واقعی با پزشک خود مشورت کنید</div>
                </div>
            </div>
            <div class="mt-6 flex gap-3">
                <button onclick="downloadImage(${image.id})" 
                        class="flex-1 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50">
                    دانلود
                </button>
                <button onclick="shareImage(${image.id})" 
                        class="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                    اشتراک‌گذاری
                </button>
            </div>
        </div>
    `, image.name);
}

/**
 * دانلود تصویر
 */
function downloadImage(imageId) {
    showNotification('در حال دانلود تصویر...', 'info');
    // شبیه‌سازی دانلود
    setTimeout(() => {
        showNotification('تصویر با موفقیت دانلود شد', 'success');
    }, 1500);
}

/**
 * اشتراک‌گذاری تصویر
 */
function shareImage(imageId) {
    if (navigator.share) {
        navigator.share({
            title: 'تصویر رادیولوژی دندان',
            text: 'تصویر رادیولوژی دندان از کلینیک دکتر رضایی',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showNotification('لینک تصویر در کلیپ‌بورد کپی شد', 'success');
        });
    }
}

/**
 * راه‌اندازی مدیریت حساسیت‌ها
 */
function setupAllergiesManagement() {
    const addBtn = document.querySelector('[onclick="addNewAllergy()"]');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            showAllergyForm();
        });
    }
}

/**
 * نمایش فرم افزودن حساسیت جدید
 */
function showAllergyForm() {
    showModal(`
        <div class="p-6">
            <h3 class="text-lg font-bold text-slate-900 mb-4">⚠️ افزودن حساسیت جدید</h3>
            <div class="space-y-4">
                <div>
                    <label class="block text-sm text-slate-600 mb-2">نام ماده حساسیت‌زا</label>
                    <input type="text" id="allergy-name" 
                           class="w-full px-4 py-2.5 border border-slate-200 rounded-xl">
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-2">نوع واکنش</label>
                    <select id="allergy-reaction" class="w-full px-4 py-2.5 border border-slate-200 rounded-xl">
                        <option value="mild">خفیف</option>
                        <option value="moderate">متوسط</option>
                        <option value="severe">شدید</option>
                        <option value="dangerous">خطرناک</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm text-slate-600 mb-2">توضیحات</label>
                    <textarea id="allergy-notes" rows="3"
                              class="w-full px-4 py-2.5 border border-slate-200 rounded-xl"></textarea>
                </div>
            </div>
            <div class="mt-6 flex gap-3">
                <button onclick="closeModal()" 
                        class="flex-1 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="submitAllergy()" 
                        class="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700">
                    ثبت حساسیت
                </button>
            </div>
        </div>
    `, 'افزودن حساسیت');
}

/**
 * ثبت حساسیت جدید
 */
function submitAllergy() {
    const name = document.getElementById('allergy-name').value;
    const reaction = document.getElementById('allergy-reaction').value;
    const notes = document.getElementById('allergy-notes').value;
    
    if (!name) {
        showNotification('لطفا نام ماده حساسیت‌زا را وارد کنید', 'error');
        return;
    }
    
    // ذخیره در localStorage (در حالت واقعی به سرور ارسال می‌شود)
    const allergies = JSON.parse(localStorage.getItem('patientAllergies') || '[]');
    allergies.push({
        name,
        reaction,
        notes,
        date: new Date().toLocaleDateString('fa-IR'),
        doctor: 'دکتر رضایی'
    });
    
    localStorage.setItem('patientAllergies', JSON.stringify(allergies));
    
    showNotification('حساسیت جدید با موفقیت ثبت شد', 'success');
    closeModal();
    
    // به‌روزرسانی لیست حساسیت‌ها
    switchMedicalSubTab('allergies');
}

// ============================================
// مدیریت تنظیمات
// ============================================

/**
 * بارگذاری تنظیمات کاربر
 */
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('patientSettings') || '{}');
    
    // تنظیم مقادیر پیش‌فرض
    const defaultSettings = {
        firstName: "علی",
        lastName: "موسوی",
        nationalId: "0012345678",
        birthdate: "۱۳۷۵/۰۵/۲۰",
        phone: "09123456789",
        email: "ali.mousavi@email.com",
        address: "تهران، خیابان ولیعصر، پلاک ۱۲۳",
        notifications: {
            appointments: true,
            sms: true,
            email: false,
            promo: false
        }
    };
    
    const finalSettings = { ...defaultSettings, ...settings };
    
    // پر کردن فرم
    document.getElementById('settings-first-name').value = finalSettings.firstName;
    document.getElementById('settings-last-name').value = finalSettings.lastName;
    document.getElementById('settings-national-id').value = finalSettings.nationalId;
    document.getElementById('settings-birthdate').value = finalSettings.birthdate;
    document.getElementById('settings-phone').value = finalSettings.phone;
    document.getElementById('settings-email').value = finalSettings.email;
    document.getElementById('settings-address').value = finalSettings.address;
    
    // تنظیمات اعلان‌ها
    document.getElementById('notif-appointments').checked = finalSettings.notifications.appointments;
    document.getElementById('notif-sms').checked = finalSettings.notifications.sms;
    document.getElementById('notif-email').checked = finalSettings.notifications.email;
    document.getElementById('notif-promo').checked = finalSettings.notifications.promo;
    
    // راه‌اندازی اعتبارسنجی
    setupFormValidation();
}

/**
 * ذخیره تنظیمات
 */
function saveSettings() {
    // اعتبارسنجی فرم
    if (!validateSettingsForm()) {
        return;
    }
    
    // جمع‌آوری داده‌ها
    const settings = {
        firstName: document.getElementById('settings-first-name').value,
        lastName: document.getElementById('settings-last-name').value,
        nationalId: document.getElementById('settings-national-id').value,
        birthdate: document.getElementById('settings-birthdate').value,
        phone: document.getElementById('settings-phone').value,
        email: document.getElementById('settings-email').value,
        address: document.getElementById('settings-address').value,
        notifications: {
            appointments: document.getElementById('notif-appointments').checked,
            sms: document.getElementById('notif-sms').checked,
            email: document.getElementById('notif-email').checked,
            promo: document.getElementById('notif-promo').checked
        }
    };
    
    // ذخیره در localStorage
    localStorage.setItem('patientSettings', JSON.stringify(settings));
    
    // به‌روزرسانی اطلاعات در صفحه
    patientData.name = `${settings.firstName} ${settings.lastName}`;
    document.getElementById('patient-name').textContent = patientData.name;
    
    showNotification('تنظیمات با موفقیت ذخیره شد', 'success');
}

/**
 * راه‌اندازی اعتبارسنجی فرم
 */
function setupFormValidation() {
    const form = document.getElementById('settings-content');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
}

/**
 * اعتبارسنجی یک فیلد
 */
function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // حذف خطای قبلی
    clearFieldError({ target: field });
    
    if (!value && field.required) {
        showFieldError(field, 'این فیلد الزامی است');
        return false;
    }
    
    // اعتبارسنجی ویژه
    if (field.id === 'settings-email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'لطفا یک ایمیل معتبر وارد کنید');
            return false;
        }
    }
    
    if (field.id === 'settings-phone' && value) {
        const phoneRegex = /^09[0-9]{9}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'شماره موبایل باید ۱۱ رقمی و با ۰۹ شروع شود');
            return false;
        }
    }
    
    if (field.id === 'settings-national-id' && value) {
        if (!/^\d{10}$/.test(value)) {
            showFieldError(field, 'کد ملی باید ۱۰ رقم باشد');
            return false;
        }
    }
    
    return true;
}

/**
 * نمایش خطای فیلد
 */
function showFieldError(field, message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message text-xs text-rose-600 mt-1';
    errorElement.textContent = message;
    
    const parent = field.parentElement;
    parent.appendChild(errorElement);
    field.classList.add('border-rose-500');
}

/**
 * پاک کردن خطای فیلد
 */
function clearFieldError(event) {
    const field = event.target;
    const parent = field.parentElement;
    const errorElement = parent.querySelector('.error-message');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    field.classList.remove('border-rose-500');
    field.classList.add('border-slate-200');
}

/**
 * اعتبارسنجی کلی فرم
 */
function validateSettingsForm() {
    let isValid = true;
    const form = document.getElementById('settings-content');
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    return isValid;
}

/**
 * تغییر رمز عبور
 */
function changePassword() {
    const currentPass = document.getElementById('current-password').value;
    const newPass = document.getElementById('new-password').value;
    const confirmPass = document.getElementById('confirm-password').value;
    
    if (!currentPass || !newPass || !confirmPass) {
        showNotification('لطفا تمام فیلدها را پر کنید', 'error');
        return;
    }
    
    if (newPass.length < 6) {
        showNotification('رمز عبور جدید باید حداقل ۶ کاراکتر باشد', 'error');
        return;
    }
    
    if (newPass !== confirmPass) {
        showNotification('رمز عبور جدید با تکرار آن مطابقت ندارد', 'error');
        return;
    }
    
    // شبیه‌سازی تغییر رمز عبور
    showNotification('رمز عبور شما با موفقیت تغییر کرد', 'success');
    
    // پاک کردن فیلدها
    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
}

// ============================================
// توابع کمکی و ابزارها
// ============================================

/**
 * نمایش نوتیفیکیشن
 */
function showNotification(message, type = 'info') {
    // حذف نوتیفیکیشن‌های قبلی
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // رنگ‌های مختلف برای انواع نوتیفیکیشن
    const colors = {
        success: { bg: 'bg-emerald-500', icon: '✅' },
        error: { bg: 'bg-rose-500', icon: '❌' },
        warning: { bg: 'bg-amber-500', icon: '⚠️' },
        info: { bg: 'bg-blue-500', icon: 'ℹ️' }
    };
    
    const color = colors[type] || colors.info;
    
    // ایجاد عنصر نوتیفیکیشن
    const notification = document.createElement('div');
    notification.className = `custom-notification fixed top-4 right-4 px-4 py-3 rounded-xl shadow-lg z-50 ${color.bg} text-white transform translate-x-full transition-transform duration-300`;
    notification.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="text-lg">${color.icon}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // نمایش با انیمیشن
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 10);
    
    // مخفی کردن بعد از ۳ ثانیه
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

/**
 * نمایش مودال
 */
function showModal(content, title = '') {
    // حذف مودال‌های قبلی
    const existingModal = document.getElementById('custom-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // ایجاد مودال
    const modal = document.createElement('div');
    modal.id = 'custom-modal';
    modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-modalIn">
            <div class="sticky top-0 bg-white z-10 border-b border-slate-200">
                <div class="flex items-center justify-between p-4">
                    <h3 class="text-lg font-bold text-slate-900">${title}</h3>
                    <button onclick="closeModal()" 
                            class="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500">
                        ✕
                    </button>
                </div>
            </div>
            ${content}
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // اضافه کردن استایل انیمیشن
    const style = document.createElement('style');
    style.textContent = `
        @keyframes modalIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-modalIn { animation: modalIn 0.2s ease-out; }
    `;
    document.head.appendChild(style);
}

/**
 * نمایش مودال تأیید
 */
function showConfirmationModal(message, onConfirm, title = 'تأیید') {
    showModal(`
        <div class="p-6">
            <div class="text-center mb-6">
                <div class="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                    ⚠️
                </div>
                <p class="text-sm text-slate-600">${message}</p>
            </div>
            <div class="flex gap-3">
                <button onclick="closeModal()" 
                        class="flex-1 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="closeModal(); ${onConfirm.name}()" 
                        class="flex-1 py-2.5 bg-rose-600 text-white rounded-xl hover:bg-rose-700">
                    تأیید
                </button>
            </div>
        </div>
    `, title);
}

/**
 * بستن مودال
 */
function closeModal() {
    const modal = document.getElementById('custom-modal');
    if (modal) {
        modal.classList.add('opacity-0');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 200);
    }
}

/**
 * دانلود گزارش پزشکی
 */
function downloadMedicalReport() {
    showNotification('در حال ایجاد گزارش پزشکی...', 'info');
    
    // شبیه‌سازی ایجاد گزارش
    setTimeout(() => {
        showNotification('گزارش پزشکی آماده شد. لینک دانلود به ایمیل شما ارسال شد.', 'success');
    }, 2000);
}

/**
 * تغییر عکس پروفایل
 */
function changeProfilePicture() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        // بررسی اندازه فایل
        if (file.size > 5 * 1024 * 1024) { // 5MB
            showNotification('حجم فایل نباید بیشتر از ۵ مگابایت باشد', 'error');
            return;
        }
        
        // نمایش پیش‌نمایش
        const reader = new FileReader();
        reader.onload = function(e) {
            const avatar = document.querySelector('.bg-gradient-to-br.from-blue-500.to-purple-600');
            if (avatar) {
                avatar.innerHTML = '';
                const img = document.createElement('img');
                img.src = e.target.result;
                img.className = 'w-full h-full object-cover rounded-full';
                avatar.appendChild(img);
            }
            
            showNotification('عکس پروفایل با موفقیت آپلود شد', 'success');
        };
        reader.readAsDataURL(file);
    };
    
    input.click();
}

// ============================================
// مدیریت رویدادها و مقداردهی اولیه
// ============================================

/**
 * مقداردهی اولیه صفحه
 */
function initializePage() {
    // بارگذاری اطلاعات اولیه
    updatePatientInfo();
    
    // تنظیم فیلتر نوبت‌ها
    const filterSelect = document.getElementById('appointment-filter');
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            loadAppointments(this.value);
        });
    }
    
    // تنظیم فیلتر خدمات
    const serviceFilter = document.getElementById('service-category');
    if (serviceFilter) {
        serviceFilter.addEventListener('change', function() {
            filterServices(this.value);
        });
    }
    
    // تنظیم ریدایرکت دکمه‌ها
    setupButtonRedirects();
    
    // بارگذاری تنظیمات از localStorage
    loadUserPreferences();
    
    // راه‌اندازی ویژگی‌های پیشرفته
    setupAdvancedFeatures();
    
    // بررسی وضعیت اتصال اینترنت
    setupConnectionMonitor();
    
    // بارگذاری نوبت‌های آفلاین
    syncOfflineAppointments();
}

/**
 * به‌روزرسانی اطلاعات بیمار
 */
function updatePatientInfo() {
    document.getElementById('patient-name').textContent = patientData.name;
    document.getElementById('patient-id').textContent = `کد بیمار: ${patientData.id}`;
    document.getElementById('upcoming-appointments').textContent = patientData.upcomingAppointments;
    document.getElementById('past-appointments').textContent = patientData.pastAppointments;
    document.getElementById('active-prescriptions').textContent = patientData.activePrescriptions;
    document.getElementById('pending-payments').textContent = patientData.pendingPayments;
    document.getElementById('pending-amount').textContent = patientData.pendingAmount;
    document.getElementById('next-appointment').textContent = patientData.nextAppointment;
    document.getElementById('last-appointment').textContent = patientData.lastAppointment;
    document.getElementById('prescription-expiry').textContent = patientData.prescriptionExpiry;
}

/**
 * راه‌اندازی ریدایرکت دکمه‌ها
 */
function setupButtonRedirects() {
    // دکمه‌های انتخاب خدمت
    document.querySelectorAll('[onclick^="selectService"]').forEach(button => {
        const originalOnClick = button.getAttribute('onclick');
        button.addEventListener('click', function() {
            eval(originalOnClick);
        });
    });
    
    // دکمه‌های تب‌ها
    document.querySelectorAll('.tab-button').forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('onclick')?.match(/switchPatientTab\('([^']+)'\)/)?.[1];
            if (tabName) {
                switchPatientTab(tabName);
            }
        });
    });
}

/**
 * بارگذاری تنظیمات کاربر
 */
function loadUserPreferences() {
    const preferences = JSON.parse(localStorage.getItem('userPreferences') || '{}');
    
    // تنظیم تم (در صورت وجود)
    if (preferences.theme === 'dark') {
        document.documentElement.classList.add('dark');
    }
    
    // تنظیمات اعلان‌ها
    if (preferences.notifications === false) {
        // غیرفعال کردن اعلان‌ها
        document.querySelectorAll('input[type="checkbox"][id^="notif-"]').forEach(checkbox => {
            checkbox.checked = false;
        });
    }
}

/**
 * راه‌اندازی ویژگی‌های پیشرفته
 */
function setupAdvancedFeatures() {
    // Service Worker برای حالت آفلاین
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw-patients.js').then(() => {
            console.log('Service Worker برای پنل بیماران ثبت شد');
        });
    }
    
    // Push Notifications
    if ('Notification' in window && Notification.permission === 'default') {
        setTimeout(() => {
            Notification.requestPermission();
        }, 5000);
    }
    
    // دسترسی سریع (شورتکات‌ها)
    document.addEventListener('keydown', function(e) {
        // Ctrl + S برای ذخیره
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            saveSettings();
        }
        
        // Ctrl + 1-5 برای تغییر تب‌ها
        if (e.ctrlKey && e.key >= '1' && e.key <= '5') {
            e.preventDefault();
            const tabs = ['services', 'book-appointment', 'my-appointments', 'medical-records', 'settings'];
            const index = parseInt(e.key) - 1;
            if (tabs[index]) {
                switchPatientTab(tabs[index]);
            }
        }
    });
}

/**
 * مانیتور اتصال اینترنت
 */
function setupConnectionMonitor() {
    window.addEventListener('online', () => {
        showNotification('اتصال اینترنت برقرار شد', 'success');
        syncOfflineAppointments();
    });
    
    window.addEventListener('offline', () => {
        showNotification('اتصال اینترنت قطع شد. در حالت آفلاین کار می‌کنید.', 'warning');
    });
}

/**
 * فیلتر خدمات
 */
function filterServices(category) {
    const serviceCards = document.querySelectorAll('#services-content .border');
    
    serviceCards.forEach(card => {
        const categoryElement = card.querySelector('span');
        const cardCategory = categoryElement?.textContent.toLowerCase() || '';
        
        if (category === 'all' || cardCategory.includes(category) || categoryElement?.className.includes(category)) {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// ============================================
// راه‌اندازی هنگام بارگذاری صفحه
// ============================================

// منتظر بارگذاری کامل DOM بمان
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializePage);
} else {
    initializePage();
}

// ایجاد تابع‌های global برای استفاده در HTML
window.switchPatientTab = switchPatientTab;
window.switchMedicalSubTab = switchMedicalSubTab;
window.selectService = selectService;
window.bookSelectedService = bookSelectedService;
window.nextStep = nextStep;
window.prevStep = prevStep;
window.prevMonth = prevMonth;
window.nextMonth = nextMonth;
window.selectDate = selectDate;
window.confirmAppointment = confirmAppointment;
window.viewAppointment = viewAppointment;
window.cancelAppointment = cancelAppointment;
window.printAppointment = printAppointment;
window.downloadMedicalReport = downloadMedicalReport;
window.changeProfilePicture = changeProfilePicture;
window.changePassword = changePassword;
window.saveSettings = saveSettings;
window.closeModal = closeModal;
window.addNewAllergy = addNewAllergy;

// اضافه کردن انیمیشن‌های CSS
const style = document.createElement('style');
style.textContent = `
    .hover-lift {
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .hover-lift:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }
    .fade-in {
        animation: fadeIn 0.3s ease-out;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .pulse {
        animation: pulse 2s infinite;
    }
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
    }
`;
document.head.appendChild(style);