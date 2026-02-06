
const financialData = {
    monthlyRevenue: 85300000,
    revenueChange: "+6%",
    monthlyVisits: 324,
    dailyAvg: 15,
    newPatients: 48,
    patientGrowth: "+12%",
    satisfactionRate: 94,
    positiveFeedback: 305,
    
    // جزئیات مالی
    totalIncome: 85300000,
    totalExpenses: 42150000,
    netProfit: 43150000,
    
    // درآمد ماه‌های اخیر
    monthlyTrend: [
        { month: "بهمن", revenue: 85300000 },
        { month: "دی", revenue: 80500000 },
        { month: "آذر", revenue: 75200000 },
        { month: "آبان", revenue: 69800000 },
        { month: "مهر", revenue: 64500000 }
    ],
    
    // درآمد بر اساس خدمات
    revenueByService: [
        { service: "جرم‌گیری کامل", count: 142, revenue: 113600000, share: 33 },
        { service: "درمان ریشه", count: 76, revenue: 114000000, share: 33 },
        { service: "ایمپلنت دندان", count: 12, revenue: 102000000, share: 23 },
        { service: "لمینت سرامیکی", count: 28, revenue: 83300000, share: 19 },
        { service: "بلیچینگ", count: 32, revenue: 80000000, share: 18 }
    ]
};

// داده‌های عملکرد پزشکان
const doctorsPerformance = [
    {
        id: 1,
        name: "دکتر رضایی",
        specialty: "جراح لثه",
        visits: 156,
        revenue: 45600000,
        satisfaction: 96,
        performance: "عالی",
        icon: "👨‍⚕️",
        trend: "+8%",
        avgTime: "45 دقیقه"
    },
    {
        id: 2,
        name: "دکتر صالحی",
        specialty: "ارتدنسی",
        visits: 142,
        revenue: 39800000,
        satisfaction: 98,
        performance: "عالی",
        icon: "👩‍⚕️",
        trend: "+12%",
        avgTime: "55 دقیقه"
    },
    {
        id: 3,
        name: "دکتر محمدی",
        specialty: "درمان ریشه",
        visits: 128,
        revenue: 32400000,
        satisfaction: 92,
        performance: "خوب",
        icon: "👨‍⚕️",
        trend: "+5%",
        avgTime: "65 دقیقه"
    },
    {
        id: 4,
        name: "دکتر احمدی",
        specialty: "پروتز",
        visits: 98,
        revenue: 28500000,
        satisfaction: 90,
        performance: "خوب",
        icon: "👩‍⚕️",
        trend: "+3%",
        avgTime: "70 دقیقه"
    },
    {
        id: 5,
        name: "دکتر حسینی",
        specialty: "جراح لثه",
        visits: 112,
        revenue: 27600000,
        satisfaction: 89,
        performance: "خوب",
        icon: "👨‍⚕️",
        trend: "+7%",
        avgTime: "50 دقیقه"
    }
];

// آمار کلیدی کلینیک
const keyMetrics = {
    occupancyRate: 78,
    avgWaitTime: 8,
    noShowRate: 4.2,
    returnRate: 65,
    avgVisitCost: 263000,
    // آمار اضافی
    newPatientRate: 15,
    referralRate: 22,
    onlineBookingRate: 68,
    emergencyVisits: 24,
    followUpVisits: 156
};

// =====================
// رندر KPI Cards
// =====================
function renderKPICards() {
    // آپدیت KPI Cards
    document.getElementById('monthly-revenue').textContent = (financialData.monthlyRevenue / 1000000).toFixed(1) + 'M';
    document.getElementById('revenue-change').textContent = financialData.revenueChange;
    document.getElementById('monthly-visits').textContent = financialData.monthlyVisits.toLocaleString();
    document.getElementById('daily-avg').textContent = financialData.dailyAvg;
    document.getElementById('new-patients').textContent = financialData.newPatients;
    document.getElementById('patient-growth').textContent = financialData.patientGrowth;
    document.getElementById('satisfaction-rate').textContent = financialData.satisfactionRate + '%';
    document.getElementById('positive-feedback').textContent = financialData.positiveFeedback.toLocaleString();
    
    // آپدیت خلاصه مالی
    document.getElementById('total-income').textContent = financialData.totalIncome.toLocaleString();
    document.getElementById('total-expenses').textContent = financialData.totalExpenses.toLocaleString();
    document.getElementById('net-profit').textContent = financialData.netProfit.toLocaleString();
}

// =====================
// رندر گزارش مالی
// =====================
function renderFinancialReport() {
    // رندر نمودار درآمد ماه‌های اخیر
    const monthlyTrendContainer = document.querySelector('.space-y-2');
    if (monthlyTrendContainer) {
        monthlyTrendContainer.innerHTML = '';
        
        financialData.monthlyTrend.forEach(item => {
            // محاسبه عرض بر اساس درآمد (نسبی)
            const maxRevenue = Math.max(...financialData.monthlyTrend.map(m => m.revenue));
            const widthPercent = (item.revenue / maxRevenue) * 100;
            
            const bar = document.createElement('div');
            bar.className = 'flex items-center';
            bar.innerHTML = `
                <div class="w-16 text-sm text-slate-600">${item.month}</div>
                <div class="flex-1 h-6 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full bg-emerald-500 rounded-full" style="width: ${widthPercent}%"></div>
                </div>
                <div class="w-16 text-right text-sm font-semibold text-slate-900">${(item.revenue / 1000000).toFixed(1)}</div>
            `;
            monthlyTrendContainer.appendChild(bar);
        });
    }
    
    // رندر جدول جزئیات درآمد
    const revenueDetails = document.getElementById('revenue-details');
    if (revenueDetails) {
        revenueDetails.innerHTML = '';
        
        financialData.revenueByService.forEach(service => {
            const row = document.createElement('tr');
            row.className = 'border-b border-slate-100 hover:bg-slate-50';
            row.innerHTML = `
                <td class="p-3 text-right text-slate-700">${service.service}</td>
                <td class="p-3 text-right text-slate-700">${service.count.toLocaleString()}</td>
                <td class="p-3 text-right text-slate-700 font-semibold">${(service.revenue / 1000000).toFixed(1)}M</td>
                <td class="p-3">
                    <div class="flex items-center gap-2">
                        <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div class="h-full bg-blue-500 rounded-full" style="width: ${service.share}%"></div>
                        </div>
                        <span class="text-sm text-slate-600">${service.share}%</span>
                    </div>
                </td>
            `;
            revenueDetails.appendChild(row);
        });
    }
}

// =====================
// رندر گزارش عملکرد پزشکان
// =====================
function renderDoctorsReport() {
    const doctorsTable = document.getElementById('doctors-performance');
    if (!doctorsTable) return;
    
    // گرفتن تنظیمات مرتب‌سازی
    const sortBy = document.getElementById('sort-doctors')?.value || 'revenue';
    const limit = document.getElementById('doctors-limit')?.value || '5';
    
    // مرتب‌سازی پزشکان
    let sortedDoctors = [...doctorsPerformance];
    switch(sortBy) {
        case 'revenue':
            sortedDoctors.sort((a, b) => b.revenue - a.revenue);
            break;
        case 'visits':
            sortedDoctors.sort((a, b) => b.visits - a.visits);
            break;
        case 'satisfaction':
            sortedDoctors.sort((a, b) => b.satisfaction - a.satisfaction);
            break;
    }
    
    // محدود کردن تعداد
    if (limit !== 'all') {
        sortedDoctors = sortedDoctors.slice(0, parseInt(limit));
    }
    
    doctorsTable.innerHTML = '';
    
    sortedDoctors.forEach(doctor => {
        // تعیین کلاس عملکرد
        let performanceClass, performanceText;
        if (doctor.satisfaction >= 95) {
            performanceClass = 'bg-emerald-50 text-emerald-700 ring-emerald-200';
            performanceText = 'عالی';
        } else if (doctor.satisfaction >= 85) {
            performanceClass = 'bg-blue-50 text-blue-700 ring-blue-200';
            performanceText = 'خوب';
        } else {
            performanceClass = 'bg-amber-50 text-amber-700 ring-amber-200';
            performanceText = 'متوسط';
        }
        
        const row = document.createElement('tr');
        row.className = 'border-b border-slate-100 hover:bg-slate-50';
        row.innerHTML = `
            <td class="p-3">
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white flex items-center justify-center">
                        ${doctor.icon}
                    </div>
                    <div>
                        <div class="text-sm font-semibold text-slate-900">${doctor.name}</div>
                        <div class="text-[11px] text-slate-500">${doctor.specialty}</div>
                    </div>
                </div>
            </td>
            <td class="p-3 text-right text-slate-700">
                <div class="font-semibold">${doctor.visits}</div>
                <div class="text-[11px] text-slate-500">${doctor.trend}</div>
            </td>
            <td class="p-3 text-right text-slate-700 font-semibold">${(doctor.revenue / 1000000).toFixed(1)}M</td>
            <td class="p-3 text-right text-slate-700 font-semibold">${doctor.satisfaction}%</td>
            <td class="p-3">
                <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${performanceClass}">
                    ● ${performanceText}
                </span>
            </td>
        `;
        doctorsTable.appendChild(row);
    });
}

// =====================
// تولید گزارش‌های سریع
// =====================
function generateReport(reportType) {
    showLoadingModal(true);
    
    setTimeout(() => {
        showLoadingModal(false);
        
        let title = '';
        let content = '';
        let stats = {};
        
        switch(reportType) {
            case 'daily':
                title = '📅 گزارش روزانه کلینیک';
                stats = {
                    date: new Date().toLocaleDateString('fa-IR'),
                    visits: 15,
                    revenue: 4250000,
                    newPatients: 3,
                    emergencyVisits: 2,
                    onlineBookings: 10,
                    occupancyRate: 82
                };
                content = `
                    <div class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div class="p-3 bg-blue-50 rounded-xl">
                                <div class="text-sm text-blue-700">ویزیت‌ها</div>
                                <div class="text-xl font-bold text-blue-900">${stats.visits}</div>
                            </div>
                            <div class="p-3 bg-emerald-50 rounded-xl">
                                <div class="text-sm text-emerald-700">درآمد</div>
                                <div class="text-xl font-bold text-emerald-900">${(stats.revenue / 1000000).toFixed(2)}M</div>
                            </div>
                        </div>
                        <div class="text-sm text-slate-600">
                            <p>• ${stats.newPatients} بیمار جدید ثبت شدند</p>
                            <p>• ${stats.emergencyVisits} ویزیت اورژانسی انجام شد</p>
                            <p>• ${stats.onlineBookings} نوبت آنلاین رزرو شد</p>
                            <p>• نرخ اشغال: ${stats.occupancyRate}%</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'weekly':
                title = '📈 گزارش هفتگی عملکرد';
                stats = {
                    week: 'هفته جاری',
                    totalVisits: 105,
                    totalRevenue: 21250000,
                    avgSatisfaction: 93,
                    busiestDay: 'دوشنبه',
                    mostPopularService: 'جرم‌گیری'
                };
                content = `
                    <div class="space-y-4">
                        <div class="grid grid-cols-3 gap-3">
                            <div class="p-3 bg-blue-50 rounded-xl">
                                <div class="text-sm text-blue-700">ویزیت کل</div>
                                <div class="text-lg font-bold text-blue-900">${stats.totalVisits}</div>
                            </div>
                            <div class="p-3 bg-emerald-50 rounded-xl">
                                <div class="text-sm text-emerald-700">درآمد</div>
                                <div class="text-lg font-bold text-emerald-900">${(stats.totalRevenue / 1000000).toFixed(1)}M</div>
                            </div>
                            <div class="p-3 bg-amber-50 rounded-xl">
                                <div class="text-sm text-amber-700">رضایت</div>
                                <div class="text-lg font-bold text-amber-900">${stats.avgSatisfaction}%</div>
                            </div>
                        </div>
                        <div class="text-sm text-slate-600">
                            <p>• شلوغ‌ترین روز: ${stats.busiestDay}</p>
                            <p>• محبوب‌ترین خدمت: ${stats.mostPopularService}</p>
                            <p>• میانگین ویزیت روزانه: 15</p>
                            <p>• نرخ بازگشت بیماران: 68%</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'patient-analysis':
                title = '👥 تحلیل بیماران';
                stats = {
                    totalPatients: 856,
                    newThisMonth: 48,
                    returningRate: 65,
                    avgAge: 42,
                    topAgeGroup: '35-44',
                    genderDistribution: '55% زن، 45% مرد'
                };
                content = `
                    <div class="space-y-4">
                        <div class="grid grid-cols-2 gap-4">
                            <div class="p-3 bg-indigo-50 rounded-xl">
                                <div class="text-sm text-indigo-700">بیماران کل</div>
                                <div class="text-xl font-bold text-indigo-900">${stats.totalPatients.toLocaleString()}</div>
                            </div>
                            <div class="p-3 bg-rose-50 rounded-xl">
                                <div class="text-sm text-rose-700">جدید این ماه</div>
                                <div class="text-xl font-bold text-rose-900">${stats.newThisMonth}</div>
                            </div>
                        </div>
                        <div class="text-sm text-slate-600 space-y-2">
                            <p>• نرخ بازگشت بیماران: ${stats.returningRate}%</p>
                            <p>• میانگین سن بیماران: ${stats.avgAge} سال</p>
                            <p>• گروه سنی غالب: ${stats.topAgeGroup}</p>
                            <p>• توزیع جنسیت: ${stats.genderDistribution}</p>
                            <p>• بیشترین مراجعه: منطقه ۲ تهران</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'services-performance':
                title = '🛠️ عملکرد خدمات';
                stats = {
                    topService: 'جرم‌گیری کامل',
                    serviceRevenue: 113600000,
                    serviceCount: 142,
                    avgPrice: 800000,
                    growthRate: '+15%'
                };
                content = `
                    <div class="space-y-4">
                        <div class="p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl text-white">
                            <div class="text-sm opacity-90">پرطرفدارترین خدمت</div>
                            <div class="text-xl font-bold mt-1">${stats.topService}</div>
                        </div>
                        <div class="grid grid-cols-2 gap-3">
                            <div class="p-3 bg-slate-50 rounded-xl">
                                <div class="text-sm text-slate-700">درآمد</div>
                                <div class="text-lg font-bold text-slate-900">${(stats.serviceRevenue / 1000000).toFixed(1)}M</div>
                            </div>
                            <div class="p-3 bg-slate-50 rounded-xl">
                                <div class="text-sm text-slate-700">تعداد</div>
                                <div class="text-lg font-bold text-slate-900">${stats.serviceCount}</div>
                            </div>
                        </div>
                        <div class="text-sm text-slate-600">
                            <p>• میانگین قیمت: ${stats.avgPrice.toLocaleString()} تومان</p>
                            <p>• رشد نسبت به ماه قبل: ${stats.growthRate}</p>
                            <p>• سهم از کل درآمد: 33%</p>
                            <p>• میانگین زمان انجام: 45 دقیقه</p>
                        </div>
                    </div>
                `;
                break;
                
            case 'financial-summary':
                title = '💰 خلاصه مالی';
                content = `
                    <div class="space-y-4">
                        <div class="grid grid-cols-3 gap-3">
                            <div class="p-3 bg-emerald-50 rounded-xl">
                                <div class="text-sm text-emerald-700">درآمد</div>
                                <div class="text-lg font-bold text-emerald-900">${(financialData.totalIncome / 1000000).toFixed(1)}M</div>
                            </div>
                            <div class="p-3 bg-rose-50 rounded-xl">
                                <div class="text-sm text-rose-700">هزینه</div>
                                <div class="text-lg font-bold text-rose-900">${(financialData.totalExpenses / 1000000).toFixed(1)}M</div>
                            </div>
                            <div class="p-3 bg-blue-50 rounded-xl">
                                <div class="text-sm text-blue-700">سود</div>
                                <div class="text-lg font-bold text-blue-900">${(financialData.netProfit / 1000000).toFixed(1)}M</div>
                            </div>
                        </div>
                        <div class="text-sm text-slate-600">
                            <p>• رشد درآمد: ${financialData.revenueChange}</p>
                            <p>• حاشیه سود: ${Math.round((financialData.netProfit / financialData.totalIncome) * 100)}%</p>
                            <p>• بزرگترین هزینه: حقوق پرسنل (42%)</p>
                            <p>• بهترین خدمات از نظر سود: درمان ریشه</p>
                        </div>
                        <div class="pt-4 border-t border-slate-200">
                            <div class="text-sm text-slate-700 mb-2">توزیع درآمد بر اساس خدمات:</div>
                            ${financialData.revenueByService.map(service => `
                                <div class="flex items-center justify-between mb-1">
                                    <span class="text-sm text-slate-600">${service.service}</span>
                                    <span class="text-sm font-semibold text-slate-900">${service.share}%</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
                break;
        }
        
        showReportModal(title, content);
        
    }, 1500);
}

// =====================
// تولید گزارش سفارشی
// =====================
function generateCustomReport() {
    const reportType = document.getElementById('custom-report-type')?.value;
    const startDate = document.getElementById('report-start-date')?.value;
    const endDate = document.getElementById('report-end-date')?.value;
    const format = document.querySelector('input[name="report-format"]:checked')?.value || 'pdf';
    
    if (!startDate || !endDate) {
        showToast('لطفا تاریخ شروع و پایان را انتخاب کنید', 'error');
        return;
    }
    
    showLoadingModal(true);
    
    setTimeout(() => {
        showLoadingModal(false);
        
        const reportTypes = {
            'financial': 'گزارش مالی',
            'performance': 'عملکرد پزشکان',
            'patient': 'تحلیل بیماران',
            'services': 'عملکرد خدمات',
            'marketing': 'گزارش بازاریابی'
        };
        
        // شبیه‌سازی تولید گزارش
        const reportData = {
            title: `گزارش ${reportTypes[reportType]}`,
            period: `${startDate} تا ${endDate}`,
            format: format.toUpperCase(),
            generatedAt: new Date().toLocaleString('fa-IR'),
            pages: Math.floor(Math.random() * 10) + 5,
            fileSize: Math.floor(Math.random() * 5) + 1
        };
        
        const modal = document.getElementById('reportModal');
        if (modal) {
            modal.innerHTML = `
                <div class="bg-white rounded-2xl w-full max-w-md">
                    <div class="p-6 border-b border-slate-200 flex justify-between items-center">
                        <h3 class="text-lg font-bold text-slate-900">✅ گزارش آماده شد</h3>
                        <button onclick="closeModal('reportModal')" class="text-slate-500 hover:text-slate-700">
                            ✕
                        </button>
                    </div>
                    <div class="p-6 space-y-4">
                        <div class="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                                    📄
                                </div>
                                <div>
                                    <div class="font-semibold text-slate-900">${reportData.title}</div>
                                    <div class="text-sm text-slate-600">${reportData.period}</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="space-y-3">
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-slate-600">فرمت فایل</span>
                                <span class="text-sm font-semibold text-slate-900">${reportData.format}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-slate-600">تعداد صفحات</span>
                                <span class="text-sm font-semibold text-slate-900">${reportData.pages}</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-slate-600">حجم فایل</span>
                                <span class="text-sm font-semibold text-slate-900">${reportData.fileSize} MB</span>
                            </div>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-slate-600">زمان تولید</span>
                                <span class="text-sm font-semibold text-slate-900">${reportData.generatedAt}</span>
                            </div>
                        </div>
                        
                        <div class="bg-blue-50 border border-blue-200 rounded-xl p-3">
                            <div class="flex items-center gap-2 text-sm text-blue-700">
                                <span>💾</span>
                                <span>گزارش در پوشه "گزارش‌ها" ذخیره شد.</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-6 border-t border-slate-200 flex justify-end gap-3">
                        <button onclick="closeModal('reportModal')" 
                                class="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                            بستن
                        </button>
                        <button onclick="downloadReport('${reportType}', '${format}')" 
                                class="px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800">
                            دانلود گزارش
                        </button>
                    </div>
                </div>
            `;
            
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        
    }, 2000);
}

// =====================
// خروجی گزارش‌ها
// =====================
function exportFinancialReport() {
    showLoadingModal(true);
    
    setTimeout(() => {
        showLoadingModal(false);
        
        // شبیه‌سازی خروجی CSV
        const csvContent = [
            ['گزارش مالی کلینیک دندانلینک'],
            ['تاریخ تولید', new Date().toLocaleDateString('fa-IR')],
            [],
            ['آیتم', 'مبلغ (تومان)'],
            ['درآمد کل', financialData.totalIncome.toLocaleString()],
            ['هزینه کل', financialData.totalExpenses.toLocaleString()],
            ['سود خالص', financialData.netProfit.toLocaleString()],
            [],
            ['خدمات', 'تعداد', 'درآمد', 'سهم'],
            ...financialData.revenueByService.map(s => [
                s.service, 
                s.count, 
                s.revenue.toLocaleString(), 
                s.share + '%'
            ])
        ].map(row => row.join(',')).join('\n');
        
        downloadCSV(csvContent, 'financial-report.csv');
        showToast('گزارش مالی با موفقیت صادر شد', 'success');
        
    }, 1000);
}

function exportDoctorsReport() {
    showLoadingModal(true);
    
    setTimeout(() => {
        showLoadingModal(false);
        
        const period = document.getElementById('doctors-period')?.value || 'month';
        const periodNames = {
            'month': 'ماه جاری',
            'quarter': 'فصل جاری',
            'year': 'سال جاری'
        };
        
        const csvContent = [
            [`گزارش عملکرد پزشکان - ${periodNames[period]}`],
            ['تاریخ تولید', new Date().toLocaleDateString('fa-IR')],
            [],
            ['پزشک', 'تخصص', 'ویزیت', 'درآمد (تومان)', 'رضایت (%)', 'عملکرد'],
            ...doctorsPerformance.map(d => [
                d.name,
                d.specialty,
                d.visits,
                d.revenue.toLocaleString(),
                d.satisfaction + '%',
                d.performance
            ])
        ].map(row => row.join(',')).join('\n');
        
        downloadCSV(csvContent, `doctors-report-${period}.csv`);
        showToast('گزارش پزشکان با موفقیت صادر شد', 'success');
        
    }, 1000);
}

function downloadReport(reportType, format) {
    showLoadingModal(true);
    
    setTimeout(() => {
        showLoadingModal(false);
        
        const fileName = `report-${reportType}-${new Date().getTime()}.${format}`;
        
        // شبیه‌سازی دانلود
        if (format === 'pdf') {
            showToast(`فایل PDF با نام ${fileName} دانلود شد`, 'success');
        } else {
            showToast(`فایل Excel با نام ${fileName} دانلود شد`, 'success');
        }
        
        closeModal('reportModal');
        
    }, 1000);
}

// =====================
// توابع کمکی
// =====================
function downloadCSV(content, filename) {
    const blob = new Blob(['\ufeff' + content], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
}

function showReportModal(title, content) {
    const modal = document.getElementById('reportModal');
    if (!modal) return;
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl w-full max-w-lg">
            <div class="p-6 border-b border-slate-200 flex justify-between items-center">
                <h3 class="text-lg font-bold text-slate-900">${title}</h3>
                <button onclick="closeModal('reportModal')" class="text-slate-500 hover:text-slate-700">
                    ✕
                </button>
            </div>
            <div class="p-6">
                ${content}
            </div>
            <div class="p-6 border-t border-slate-200">
                <button onclick="closeModal('reportModal')" 
                        class="w-full px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50">
                    بستن
                </button>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function showLoadingModal(show) {
    const modal = document.getElementById('loadingModal');
    if (!modal) return;
    
    if (show) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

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

function viewAllMetrics() {
    const metricsContent = `
        <div class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
                <div class="p-3 bg-blue-50 rounded-xl">
                    <div class="text-sm text-blue-700">نرخ اشغال کلینیک</div>
                    <div class="text-xl font-bold text-blue-900">${keyMetrics.occupancyRate}%</div>
                </div>
                <div class="p-3 bg-emerald-50 rounded-xl">
                    <div class="text-sm text-emerald-700">میانگین زمان انتظار</div>
                    <div class="text-xl font-bold text-emerald-900">${keyMetrics.avgWaitTime} دقیقه</div>
                </div>
                <div class="p-3 bg-amber-50 rounded-xl">
                    <div class="text-sm text-amber-700">نرخ عدم حضور</div>
                    <div class="text-xl font-bold text-amber-900">${keyMetrics.noShowRate}%</div>
                </div>
                <div class="p-3 bg-rose-50 rounded-xl">
                    <div class="text-sm text-rose-700">نرخ بازگشت بیماران</div>
                    <div class="text-xl font-bold text-rose-900">${keyMetrics.returnRate}%</div>
                </div>
                <div class="p-3 bg-purple-50 rounded-xl">
                    <div class="text-sm text-purple-700">میانگین هزینه هر ویزیت</div>
                    <div class="text-xl font-bold text-purple-900">${keyMetrics.avgVisitCost.toLocaleString()}</div>
                </div>
                <div class="p-3 bg-indigo-50 rounded-xl">
                    <div class="text-sm text-indigo-700">نرخ بیماران جدید</div>
                    <div class="text-xl font-bold text-indigo-900">${keyMetrics.newPatientRate}%</div>
                </div>
            </div>
            
            <div class="text-sm text-slate-600 space-y-2">
                <p>• ویزیت‌های اورژانسی: ${keyMetrics.emergencyVisits} مورد</p>
                <p>• ویزیت‌های پیگیری: ${keyMetrics.followUpVisits} مورد</p>
                <p>• نرخ مراجعه از معرفی: ${keyMetrics.referralRate}%</p>
                <p>• نوبت‌گیری آنلاین: ${keyMetrics.onlineBookingRate}%</p>
            </div>
        </div>
    `;
    
    showReportModal('📊 همه شاخص‌های کلیدی', metricsContent);
}

// =====================
// مدیریت رویدادها
// =====================
function setupEventListeners() {
    // تغییر دوره مالی
    const financialPeriod = document.getElementById('financial-period');
    if (financialPeriod) {
        financialPeriod.addEventListener('change', function() {
            showToast(`دوره گزارش به ${this.options[this.selectedIndex].text} تغییر یافت`, 'info');
        });
    }
    
    // تغییر مرتب‌سازی پزشکان
    const doctorsPeriod = document.getElementById('doctors-period');
    const sortDoctors = document.getElementById('sort-doctors');
    const doctorsLimit = document.getElementById('doctors-limit');
    
    if (doctorsPeriod) doctorsPeriod.addEventListener('change', renderDoctorsReport);
    if (sortDoctors) sortDoctors.addEventListener('change', renderDoctorsReport);
    if (doctorsLimit) doctorsLimit.addEventListener('change', renderDoctorsReport);
}

// =====================
// تابع مقداردهی اولیه
// =====================
function initReportsPage() {
    console.log("📊 صفحه گزارش‌ها بارگذاری شد");
    
    // رندر اولیه
    renderKPICards();
    renderFinancialReport();
    renderDoctorsReport();
    setupEventListeners();
    
    // تنظیم تاریخ‌های پیش‌فرض
    const today = new Date();
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
    
    const startDate = document.getElementById('report-start-date');
    const endDate = document.getElementById('report-end-date');
    
    if (startDate && endDate) {
        startDate.value = lastMonth.toISOString().split('T')[0];
        endDate.value = today.toISOString().split('T')[0];
    }
}

// =====================
// خودکار اجرا شدن
// =====================
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('section[data-script="reports"]')) {
        initReportsPage();
    }
});

// برای استفاده در app.js مرکزی
if (typeof window.pageInit === 'function') {
    window.pageInit.reports = initReportsPage;
}