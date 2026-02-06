
let patients = [
    {
        id: 1,
        name: "علی موسوی",
        phone: "09121234567",
        lastVisit: "1402/12/20",
        status: "active",
        hasAppointment: true,
        appointmentDate: "فردا",
        services: ["جرم‌گیری", "پرکردن"],
        selected: false
    },
    {
        id: 2,
        name: "مریم احمدی",
        phone: "09131234567",
        lastVisit: "1402/12/15",
        status: "active",
        hasAppointment: false,
        services: ["درمان ریشه"],
        selected: false
    },
    {
        id: 3,
        name: "محمد حسینی",
        phone: "09141234567",
        lastVisit: "1402/11/30",
        status: "active",
        hasAppointment: true,
        appointmentDate: "پس‌فردا",
        services: ["جراحی", "جرم‌گیری"],
        selected: false
    },
    {
        id: 4,
        name: "فاطمه کریمی",
        phone: "09151234567",
        lastVisit: "1402/11/10",
        status: "inactive",
        hasAppointment: false,
        services: ["معاینه"],
        selected: false
    },
    {
        id: 5,
        name: "سارا محمدی",
        phone: "09161234567",
        lastVisit: "1402/12/25",
        status: "active",
        hasAppointment: true,
        appointmentDate: "هفته آینده",
        services: ["پرکردن"],
        selected: false
    },
    {
        id: 6,
        name: "رضا صالحی",
        phone: "09171234567",
        lastVisit: "1402/10/15",
        status: "no-show",
        hasAppointment: false,
        services: ["جرم‌گیری"],
        selected: false
    },
    {
        id: 7,
        name: "نازنین رضایی",
        phone: "09181234567",
        lastVisit: "1402/12/28",
        status: "active",
        hasAppointment: false,
        services: ["معاینه", "جرم‌گیری"],
        selected: false
    },
    {
        id: 8,
        name: "حسین اکبری",
        phone: "09191234567",
        lastVisit: "1402/09/20",
        status: "inactive",
        hasAppointment: false,
        services: ["جراحی"],
        selected: false
    }
];

let doctors = [
    {
        id: 1,
        name: "دکتر رضایی",
        phone: "09101112233",
        specialty: "جراح لثه",
        available: true
    },
    {
        id: 2,
        name: "دکتر صالحی",
        phone: "09102223344",
        specialty: "ارتدنسی",
        available: true
    },
    {
        id: 3,
        name: "دکتر محمدی",
        phone: "09103334455",
        specialty: "درمان ریشه",
        available: false
    }
];

let messages = [
    {
        id: 1,
        type: "reminder",
        recipients: 5,
        content: "نوبت ویزیت شما برای فردا ساعت ۱۵:۳۰ تنظیم شده است. لطفا ۱۵ دقیقه قبل حضور داشته باشید.",
        sentDate: "امروز - ۰۹:۳۰",
        status: "delivered",
        cost: 5,
        deliveryRate: 100
    },
    {
        id: 2,
        type: "promotion",
        recipients: 12,
        content: "به مناسبت نوروز ۱۴۰۳، ۲۰٪ تخفیف ویژه بر روی خدمات دندانپزشکی. تا پایان فروردین ماه.",
        sentDate: "امروز - ۱۱:۴۵",
        status: "delivered",
        cost: 12,
        deliveryRate: 98.3
    },
    {
        id: 3,
        type: "announcement",
        recipients: 720,
        content: "کلینیک دندانلینک از ۲۹ اسفند تا ۴ فروردین تعطیل می‌باشد. از ۵ فروردین در خدمت شما هستیم.",
        sentDate: "دیروز - ۱۴:۲۰",
        status: "sending",
        cost: 720,
        deliveryRate: 85
    }
];

// آمار KPI Cards
const stats = {
    todaySent: 24,
    operatorName: "منشی کلینیک",
    activePatients: 720,
    receivablePatients: 715,
    activeDoctors: 8,
    availableDoctors: 7,
    creditBalance: 1250,
    creditExpiry: 15,
    todayCost: 24000,
    deliveryRate: 98.5,
    feedbackCount: 8
};

// متغیرهای فرم
let selectedMessageType = 'reminder';
let selectedPatients = [];
let sendToDoctors = false;
let saveTemplate = true;
let getReport = true;

// =====================
// رندر KPI Cards
// =====================
function renderKPICards() {
    // آپدیت تاریخ امروز
    const today = new Date().toLocaleDateString('fa-IR');
    document.getElementById('today-date').textContent = today;
    
    // آپدیت KPI Cards
    document.getElementById('today-sent').textContent = stats.todaySent;
    document.getElementById('operator-name').textContent = stats.operatorName;
    document.getElementById('active-patients').textContent = stats.activePatients.toLocaleString();
    document.getElementById('receivable').textContent = stats.receivablePatients.toLocaleString();
    document.getElementById('active-doctors').textContent = stats.activeDoctors;
    document.getElementById('available-doctors').textContent = stats.availableDoctors;
    document.getElementById('credit-balance').textContent = stats.creditBalance.toLocaleString();
    document.getElementById('credit-warning').textContent = stats.creditExpiry + ' روز';
}

// =====================
// رندر لیست بیماران
// =====================
function renderRecipientsList() {
    const container = document.getElementById('recipients-list');
    if (!container) return;

    container.innerHTML = '';

    patients.forEach(patient => {
        // تعیین کلاس وضعیت
        let statusClass, statusText;
        switch(patient.status) {
            case 'active':
                statusClass = 'bg-emerald-100 text-emerald-800';
                statusText = 'فعال';
                break;
            case 'inactive':
                statusClass = 'bg-slate-100 text-slate-800';
                statusText = 'غیرفعال';
                break;
            case 'no-show':
                statusClass = 'bg-amber-100 text-amber-800';
                statusText = 'عدم حضور';
                break;
            default:
                statusClass = 'bg-slate-100 text-slate-800';
                statusText = 'نامشخص';
        }

        const row = document.createElement('tr');
        row.className = 'border-b border-slate-100 hover:bg-slate-50';
        row.innerHTML = `
            <td class="p-3">
                <input type="checkbox" 
                       id="patient-${patient.id}" 
                       ${patient.selected ? 'checked' : ''}
                       class="patient-checkbox w-4 h-4"
                       data-id="${patient.id}">
            </td>
            <td class="p-3">
                <div class="font-medium text-slate-900">${patient.name}</div>
                ${patient.hasAppointment ? 
                    `<div class="text-[11px] text-blue-600">نوبت: ${patient.appointmentDate}</div>` : ''}
            </td>
            <td class="p-3 font-mono text-sm">${patient.phone}</td>
            <td class="p-3 text-sm text-slate-600">${patient.lastVisit}</td>
            <td class="p-3">
                <span class="text-xs px-2 py-1 rounded-full ${statusClass}">
                    ${statusText}
                </span>
            </td>
        `;
        container.appendChild(row);
    });

    // آپدیت تعداد کل
    document.getElementById('total-recipients').textContent = patients.length;
    updateSelectedCount();

    // اضافه کردن event listener به checkbox‌ها
    document.querySelectorAll('.patient-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const patientId = parseInt(this.dataset.id);
            const patient = patients.find(p => p.id === patientId);
            if (patient) {
                patient.selected = this.checked;
                updateSelectedCount();
            }
        });
    });

    // event listener برای انتخاب همه
    const selectAll = document.getElementById('select-all');
    if (selectAll) {
        selectAll.addEventListener('change', function() {
            const isChecked = this.checked;
            patients.forEach(patient => {
                patient.selected = isChecked;
            });
            
            // آپدیت UI
            document.querySelectorAll('.patient-checkbox').forEach(checkbox => {
                checkbox.checked = isChecked;
            });
            
            updateSelectedCount();
        });
    }
}

// =====================
// آپدیت تعداد انتخاب شده
// =====================
function updateSelectedCount() {
    selectedPatients = patients.filter(p => p.selected);
    const count = selectedPatients.length;
    
    document.getElementById('selected-count').textContent = count;
    
    // محاسبه هزینه و آپدیت UI
    const totalRecipients = count + (sendToDoctors ? doctors.filter(d => d.available).length : 0);
    const cost = totalRecipients; // هر پیام ۱ تومان
    const messageCount = Math.ceil(totalRecipients / 1); // در صورت نیاز به چند پیام
    
    document.getElementById('final-recipient-count').textContent = totalRecipients;
    document.getElementById('message-cost').textContent = cost.toLocaleString() + ' تومان';
    document.getElementById('message-count').textContent = messageCount;
}

// =====================
// انتخاب نوع پیام
// =====================
function selectMessageType(type) {
    selectedMessageType = type;
    
    // آپدیت UI - حذف active از همه
    document.querySelectorAll('[onclick^="selectMessageType"]').forEach(btn => {
        btn.classList.remove('border-blue-200', 'bg-blue-50', 
                           'border-emerald-200', 'bg-emerald-50',
                           'border-amber-200', 'bg-amber-50',
                           'border-rose-200', 'bg-rose-50');
        btn.classList.add('border-slate-200');
    });
    
    // اضافه کردن active به دکمه انتخاب شده
    const activeBtn = document.querySelector(`[onclick="selectMessageType('${type}')"]`);
    if (activeBtn) {
        let borderColor, bgColor;
        switch(type) {
            case 'reminder':
                borderColor = 'border-blue-200';
                bgColor = 'bg-blue-50';
                break;
            case 'promotion':
                borderColor = 'border-emerald-200';
                bgColor = 'bg-emerald-50';
                break;
            case 'announcement':
                borderColor = 'border-amber-200';
                bgColor = 'bg-amber-50';
                break;
            case 'birthday':
                borderColor = 'border-rose-200';
                bgColor = 'bg-rose-50';
                break;
        }
        activeBtn.classList.add(borderColor, bgColor);
        activeBtn.classList.remove('border-slate-200');
    }
    
    // بارگذاری قالب پیش‌فرض
    loadDefaultTemplate(type);
}

// =====================
// بارگذاری قالب پیش‌فرض
// =====================
function loadDefaultTemplate(type) {
    const templates = {
        'reminder': `نوبت ویزیت شما در کلینیک دندانلینک تنظیم شده است.

لطفا:
• ۱۵ دقیقه قبل از زمان مقرر حضور داشته باشید
• کارت شناسایی همراه داشته باشید
• در صورت عدم امکان حضور، حداقل ۲۴ ساعت قبل اطلاع دهید

تلفن: ۰۲۱-۸۸۸۸۸۸۸۸
آدرس: تهران، خیابان ولیعصر، پلاک ۱۰۰`,
        
        'promotion': `کلینیک دندانپزشکی دندانلینک، پیشنهاد ویژه برای شما:

۳۰٪ تخفیف بر روی خدمات جرم‌گیری حرفه‌ای
• جرم‌گیری کامل + بروساژ
• معاینه رایگان توسط متخصص
• مشاوره رایگان دندانپزشکی

فرصت محدود! تا پایان این هفته

رزرو: ۰۲۱-۸۸۸۸۸۸۸۸
کد تخفیف: PROMO30`,
        
        'announcement': `با احترام، به استحضار می‌رساند:

کلینیک دندانلینک از تاریخ ۲۹ اسفند ماه ۱۴۰۲ تا ۴ فروردین ماه ۱۴۰۳ به مناسبت تعطیلات نوروزی تعطیل می‌باشد.

از ۵ فروردین ماه، طبق برنامه معمول در خدمت شما عزیزان خواهیم بود.

با آرزوی سالی پر از سلامتی و شادی برای شما و خانواده محترمتان.`,
        
        'birthday': `با آرزوی بهترین‌ها برای شما عزیز،

به مناسبت سالگرد تولدتان، هدیه ویژه دندانلینک به شما:
• یک جلسه معاینه رایگان
• ۱۵٪ تخفیف بر روی خدمات دندانپزشکی
• مشاوره رایگان زیبایی دندان

کد هدیه: BIRTHDAY2024
تاریخ انقضا: ۱۴۰۳/۰۲/۳۰

تولدتان مبارک! 🎂`
    };
    
    const textarea = document.getElementById('message-text');
    if (textarea && templates[type]) {
        textarea.value = templates[type];
        updateCharCount();
    }
}

// =====================
// بارگذاری قالب ذخیره شده
// =====================
function loadSavedTemplate(templateId) {
    const savedTemplates = {
        1: {
            title: "یادآوری نوبت استاندارد",
            content: `نوبت ویزیت شما برای فردا ساعت ۱۵:۳۰ تنظیم شده است.

لطفا:
• ۱۵ دقیقه قبل از زمان مقرر حضور داشته باشید
• کارت شناسایی همراه داشته باشید
• در صورت عدم امکان حضور، حداقل ۲۴ ساعت قبل اطلاع دهید

تلفن: ۰۲۱-۸۸۸۸۸۸۸۸
آدرس: تهران، خیابان ولیعصر، پلاک ۱۰۰`
        },
        2: {
            title: "تخفیف نوروزی",
            content: `کلینیک دندانپزشکی دندانلینک، به مناسبت نوروز ۱۴۰۳، ۲۰٪ تخفیف ویژه بر روی تمام خدمات دندانپزشکی به شما عزیزان تقدیم می‌کند.

خدمات شامل:
• جرم‌گیری و بروساژ
• پرکردن دندان
• درمان ریشه
• جراحی دندان

فرصت تا پایان فروردین ماه ۱۴۰۳

رزرو: ۰۲۱-۸۸۸۸۸۸۸۸
کد تخفیف: NOROOZ20`
        },
        3: {
            title: "تعطیلی رسمی",
            content: `با احترام، به استحضار می‌رساند کلینیک دندانلینک در تاریخ‌های ذیل تعطیل می‌باشد:

• پنجشنبه ۲۹ اسفند ۱۴۰۲
• جمعه ۳۰ اسفند ۱۴۰۲
• شنبه ۱ فروردین ۱۴۰۳
• یکشنبه ۲ فروردین ۱۴۰۳
• دوشنبه ۳ فروردین ۱۴۰۳
• سه‌شنبه ۴ فروردین ۱۴۰۳

از روز چهارشنبه ۵ فروردین ماه ۱۴۰۳ طبق برنامه معمول در خدمت شما عزیزان خواهیم بود.

با تشکر`
        }
    };
    
    const template = savedTemplates[templateId];
    if (template) {
        const textarea = document.getElementById('message-text');
        if (textarea) {
            textarea.value = template.content;
            updateCharCount();
            showToast(`قالب "${template.title}" بارگذاری شد`, 'success');
        }
    }
}

// =====================
// مدیریت شمارش کاراکترها
// =====================
function updateCharCount() {
    const textarea = document.getElementById('message-text');
    const charCountElement = document.getElementById('char-count');
    
    if (!textarea || !charCountElement) return;
    
    const text = textarea.value;
    const charCount = text.length;
    const maxChars = 160;
    
    charCountElement.textContent = charCount;
    
    // تغییر رنگ بر اساس تعداد کاراکترها
    if (charCount > maxChars) {
        charCountElement.classList.add('text-rose-600');
        charCountElement.classList.remove('text-slate-500', 'text-amber-600');
    } else if (charCount > maxChars * 0.8) {
        charCountElement.classList.add('text-amber-600');
        charCountElement.classList.remove('text-slate-500', 'text-rose-600');
    } else {
        charCountElement.classList.add('text-slate-500');
        charCountElement.classList.remove('text-amber-600', 'text-rose-600');
    }
}

// =====================
// پیش‌نمایش پیام
// =====================
function previewMessage() {
    const textarea = document.getElementById('message-text');
    const messageText = textarea?.value.trim();
    
    if (!messageText) {
        showToast('لطفا متن پیام را وارد کنید', 'error');
        return;
    }
    
    if (selectedPatients.length === 0 && !sendToDoctors) {
        showToast('لطفا حداقل یک مخاطب انتخاب کنید', 'error');
        return;
    }
    
    const modal = document.getElementById('previewModal');
    if (!modal) return;
    
    const totalRecipients = selectedPatients.length + (sendToDoctors ? doctors.filter(d => d.available).length : 0);
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-lg">
            <div class="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 class="text-lg font-bold text-slate-900">👁️ پیش‌نمایش پیام</h3>
                <button onclick="closeModal('previewModal')" class="text-slate-500 hover:text-slate-700">
                    ✕
                </button>
            </div>
            <div class="p-6 space-y-4">
                <div>
                    <div class="text-sm text-slate-500 mb-1">گیرندگان</div>
                    <div class="text-base font-semibold text-slate-900">
                        ${totalRecipients.toLocaleString()} نفر
                        <span class="text-sm text-slate-500">
                            (${selectedPatients.length} بیمار + ${sendToDoctors ? doctors.filter(d => d.available).length : 0} پزشک)
                        </span>
                    </div>
                </div>
                
                <div>
                    <div class="text-sm text-slate-500 mb-1">متن پیام</div>
                    <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
                        <div class="text-sm text-slate-700 whitespace-pre-line">${messageText}</div>
                        <div class="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-500">
                            ${messageText.length} کاراکتر • ${Math.ceil(totalRecipients / 1)} پیامک
                        </div>
                    </div>
                </div>
                
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <div class="text-sm text-slate-500 mb-1">هزینه</div>
                        <div class="text-base font-semibold text-slate-900">${totalRecipients.toLocaleString()} تومان</div>
                    </div>
                    <div>
                        <div class="text-sm text-slate-500 mb-1">اعتبار باقی‌مانده</div>
                        <div class="text-base font-semibold text-slate-900">${(stats.creditBalance - totalRecipients).toLocaleString()} تومان</div>
                    </div>
                </div>
                
                <div class="bg-blue-50 border border-blue-200 rounded-xl p-3">
                    <div class="flex items-center gap-2 text-sm text-blue-700">
                        <span>ℹ️</span>
                        <span>پیام پس از ارسال در تاریخچه ذخیره خواهد شد.</span>
                    </div>
                </div>
            </div>
            <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                <button onclick="closeModal('previewModal')" 
                        class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    ویرایش
                </button>
                <button onclick="confirmSendMessage()" 
                        class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                    تأیید و ارسال
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// =====================
// ارسال پیام‌ها
// =====================
function confirmSendMessage() {
    const textarea = document.getElementById('message-text');
    const messageText = textarea?.value.trim();
    
    if (!messageText) {
        showToast('خطا: متن پیام خالی است', 'error');
        return;
    }
    
    closeModal('previewModal');
    sendMessages();
}

function sendMessages() {
    const textarea = document.getElementById('message-text');
    const messageText = textarea?.value.trim();
    const totalRecipients = selectedPatients.length + (sendToDoctors ? doctors.filter(d => d.available).length : 0);
    
    if (!messageText || totalRecipients === 0) {
        showToast('لطفا متن پیام و گیرندگان را انتخاب کنید', 'error');
        return;
    }
    
    // شبیه‌سازی ارسال
    showToast('در حال ارسال پیام‌ها...', 'info');
    
    setTimeout(() => {
        // ایجاد پیام جدید
        const newMessage = {
            id: messages.length + 1,
            type: selectedMessageType,
            recipients: totalRecipients,
            content: messageText,
            sentDate: new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
            status: 'sending',
            cost: totalRecipients,
            deliveryRate: 95
        };
        
        messages.unshift(newMessage);
        
        // آپدیت آمار
        stats.todaySent += 1;
        stats.todayCost += totalRecipients;
        stats.creditBalance -= totalRecipients;
        
        // ریست فرم
        resetForm();
        
        // نمایش پیام موفقیت
        showToast(`پیام به ${totalRecipients} نفر ارسال شد`, 'success');
        
        // شبیه‌سازی به‌روزرسانی وضعیت
        setTimeout(() => {
            const sentMessage = messages.find(m => m.id === newMessage.id);
            if (sentMessage) {
                sentMessage.status = 'delivered';
                sentMessage.deliveryRate = 98.5;
            }
        }, 3000);
        
    }, 1500);
}

// =====================
// ابزارهای سریع منشی
// =====================
function showQuickTools() {
    const modal = document.getElementById('quickToolsModal');
    if (!modal) return;
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-md">
            <div class="p-6 border-b border-slate-200">
                <h3 class="text-lg font-bold text-slate-900">⚡ ابزارهای سریع</h3>
                <p class="text-[12px] text-slate-500 mt-1">ارسال خودکار پیام‌های رایج</p>
            </div>
            <div class="p-6 space-y-4">
                <div class="space-y-3">
                    <button onclick="sendAppointmentReminders()" 
                            class="w-full p-4 border border-slate-200 rounded-xl hover:bg-blue-50 text-right flex items-center justify-between">
                        <div class="text-right">
                            <div class="font-semibold text-slate-900">یادآوری نوبت فردا</div>
                            <div class="text-sm text-slate-500">ارسال به بیماران دارای نوبت فردا</div>
                        </div>
                        <div class="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                            ⏰
                        </div>
                    </button>
                    
                    <button onclick="sendNoShowFollowup()" 
                            class="w-full p-4 border border-slate-200 rounded-xl hover:bg-amber-50 text-right flex items-center justify-between">
                        <div class="text-right">
                            <div class="font-semibold text-slate-900">پیگیری عدم حضور</div>
                            <div class="text-sm text-slate-500">ارسال به بیمارانی که در نوبت حضور نداشتند</div>
                        </div>
                        <div class="w-10 h-10 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                            ❌
                        </div>
                    </button>
                    
                    <button onclick="sendBirthdayWishes()" 
                            class="w-full p-4 border border-slate-200 rounded-xl hover:bg-rose-50 text-right flex items-center justify-between">
                        <div class="text-right">
                            <div class="font-semibold text-slate-900">تبریک تولد امروز</div>
                            <div class="text-sm text-slate-500">ارسال تبریک به بیماران متولد امروز</div>
                        </div>
                        <div class="w-10 h-10 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                            🎂
                        </div>
                    </button>
                    
                    <button onclick="sendFollowupReminder()" 
                            class="w-full p-4 border border-slate-200 rounded-xl hover:bg-emerald-50 text-right flex items-center justify-between">
                        <div class="text-right">
                            <div class="font-semibold text-slate-900">پیگیری ویزیت</div>
                            <div class="text-sm text-slate-500">یادآوری ویزیت بعد از ۶ ماه</div>
                        </div>
                        <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                            🔄
                        </div>
                    </button>
                </div>
            </div>
            <div class="p-6 border-t border-slate-200">
                <button onclick="closeModal('quickToolsModal')" 
                        class="w-full px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    بستن
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function sendAppointmentReminders() {
    // بیماران با نوبت فردا را انتخاب کن
    const tomorrowPatients = patients.filter(p => p.hasAppointment && p.appointmentDate === 'فردا');
    
    if (tomorrowPatients.length === 0) {
        showToast('هیچ بیمار دارای نوبت فردا یافت نشد', 'info');
        closeModal('quickToolsModal');
        return;
    }
    
    // انتخاب بیماران
    patients.forEach(p => {
        p.selected = tomorrowPatients.some(tp => tp.id === p.id);
    });
    
    // آپدیت UI
    renderRecipientsList();
    
    // بارگذاری قالب یادآوری
    selectMessageType('reminder');
    
    closeModal('quickToolsModal');
    showToast(`${tomorrowPatients.length} بیمار دارای نوبت فردا انتخاب شدند`, 'success');
}

function sendNoShowFollowup() {
    const noShowPatients = patients.filter(p => p.status === 'no-show');
    
    if (noShowPatients.length === 0) {
        showToast('هیچ بیمار با وضعیت عدم حضور یافت نشد', 'info');
        return;
    }
    
    // انتخاب بیماران
    patients.forEach(p => {
        p.selected = noShowPatients.some(np => np.id === p.id);
    });
    
    renderRecipientsList();
    
    // قالب مناسب
    const textarea = document.getElementById('message-text');
    if (textarea) {
        textarea.value = `با سلام،

متوجه شدیم در نوبت اخیر حضور نداشتید. آیا مشکلی پیش آمده است؟

ما می‌توانیم نوبت جدیدی برای شما تنظیم کنیم. لطفا با شماره ۰۲۱-۸۸۸۸۸۸۸۸ تماس بگیرید.

با تشکر،
منشی کلینیک دندانلینک`;
        updateCharCount();
    }
    
    closeModal('quickToolsModal');
    showToast(`${noShowPatients.length} بیمار عدم حضور انتخاب شدند`, 'success');
}

function sendBirthdayWishes() {
    // شبیه‌سازی بیماران متولد امروز
    const birthdayPatients = patients.slice(0, 3); // ۳ بیمار اول برای نمونه
    
    if (birthdayPatients.length === 0) {
        showToast('هیچ بیمار متولد امروز یافت نشد', 'info');
        return;
    }
    
    patients.forEach(p => {
        p.selected = birthdayPatients.some(bp => bp.id === p.id);
    });
    
    renderRecipientsList();
    selectMessageType('birthday');
    
    closeModal('quickToolsModal');
    showToast(`${birthdayPatients.length} بیمار متولد امروز انتخاب شدند`, 'success');
}

function sendFollowupReminder() {
    // بیماران با آخرین ویزیت قدیمی
    const oldPatients = patients.filter(p => {
        const lastVisit = p.lastVisit;
        // شبیه‌سازی: بیمارانی که آخرین ویزیت آنها قبل از ۳ ماه گذشته است
        return lastVisit.includes('1402/09') || lastVisit.includes('1402/10');
    });
    
    if (oldPatients.length === 0) {
        showToast('هیچ بیمار نیازمند پیگیری یافت نشد', 'info');
        return;
    }
    
    patients.forEach(p => {
        p.selected = oldPatients.some(op => op.id === p.id);
    });
    
    renderRecipientsList();
    
    const textarea = document.getElementById('message-text');
    if (textarea) {
        textarea.value = `با سلام و احترام،

از آخرین ویزیت شما در کلینیک دندانلینک مدتی می‌گذرد. سلامت دهان و دندان نیازمند مراقبت مستمر است.

برای تنظیم نوبت معاینه و بررسی وضعیت دندان‌هایتان، با ما تماس بگیرید.

تلفن: ۰۲۱-۸۸۸۸۸۸۸۸

با آرزوی سلامتی،
کلینیک دندانلینک`;
        updateCharCount();
    }
    
    closeModal('quickToolsModal');
    showToast(`${oldPatients.length} بیمار نیازمند پیگیری انتخاب شدند`, 'success');
}

// =====================
// ریست فرم
// =====================
function resetForm() {
    const textarea = document.getElementById('message-text');
    if (textarea) {
        textarea.value = '';
        updateCharCount();
    }
    
    // بازنشانی انتخاب بیماران
    patients.forEach(p => p.selected = false);
    
    // بازنشانی تنظیمات
    selectedMessageType = 'reminder';
    sendToDoctors = false;
    
    // آپدیت UI
    renderRecipientsList();
    selectMessageType('reminder');
    
    // بازنشانی checkbox‌ها
    document.getElementById('send-to-doctors').checked = false;
    document.getElementById('save-template').checked = true;
    document.getElementById('get-report').checked = true;
    
    // آپدیت آمار
    renderKPICards();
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

function viewTodayReport() {
    showToast('گزارش امروز در حال آماده‌سازی...', 'info');
}

function manageTemplates() {
    showToast('صفحه مدیریت قالب‌ها', 'info');
}

function loadTemplate() {
    showToast('قالب‌های بیشتر', 'info');
}

// =====================
// تابع مقداردهی اولیه
// =====================
function initMessagesPage() {
    console.log("💌 صفحه پیام‌رسانی منشی بارگذاری شد");
    
    // رندر اولیه
    renderKPICards();
    renderRecipientsList();
    selectMessageType('reminder');
    
    // اضافه کردن event listener برای شمارش کاراکترها
    const textarea = document.getElementById('message-text');
    if (textarea) {
        textarea.addEventListener('input', updateCharCount);
        updateCharCount();
    }
    
    // event listener برای checkbox ارسال به پزشکان
    const sendToDoctorsCheckbox = document.getElementById('send-to-doctors');
    if (sendToDoctorsCheckbox) {
        sendToDoctorsCheckbox.addEventListener('change', function() {
            sendToDoctors = this.checked;
            updateSelectedCount();
        });
    }
    
    // event listener برای فیلترها
    const filters = ['filter-patient-status', 'filter-last-visit', 'filter-services'];
    filters.forEach(filterId => {
        const element = document.getElementById(filterId);
        if (element) {
            element.addEventListener('change', function() {
                showToast('فیلترها اعمال شدند', 'info');
                // اینجا می‌توانید منطق فیلتر کردن واقعی را پیاده‌سازی کنید
            });
        }
    });
}

// =====================
// خودکار اجرا شدن
// =====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('section[data-script="massage"]')) {
        initMessagesPage();
    }
});

// برای استفاده در app.js مرکزی
if (typeof window.pageInit === 'function') {
    window.pageInit.massage = initMessagesPage;
}