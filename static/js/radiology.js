
let radiologyImages = JSON.parse(localStorage.getItem('patientRadiologyImages')) || [
    {
        id: 1,
        name: 'OPG کامل فک',
        type: 'opg',
        date: '۱۴۰۲/۱۱/۱۰',
        description: 'عکس پانورامیک از تمام دندان‌ها و فک',
        size: '2.4 MB',
        format: 'JPEG',
        tags: ['فک', 'تمام دندان‌ها', 'پانورامیک'],
        uploadedBy: 'دکتر رضایی',
        category: 'تشخیصی',
        isAnnotated: true,
        annotations: [
            { x: 45, y: 30, note: 'دندان عقل نهفته' },
            { x: 60, y: 50, note: 'پوسیدگی سطحی' }
        ]
    },
    {
        id: 2,
        name: 'پری‌اپیکال دندان شماره ۷',
        type: 'periapical',
        date: '۱۴۰۲/۱۲/۱۰',
        description: 'عکس متمرکز از دندان آسیاب اول سمت راست',
        size: '1.8 MB',
        format: 'DICOM',
        tags: ['درمان ریشه', 'آسیاب', 'چپ'],
        uploadedBy: 'دکتر محمدی',
        category: 'درمانی',
        isAnnotated: false
    },
    {
        id: 3,
        name: 'سی‌تی اسکن سه‌بعدی فک',
        type: 'ct-scan',
        date: '۱۴۰۲/۰۹/۱۵',
        description: 'اسکن سه‌بعدی برای برنامه‌ریزی ایمپلنت',
        size: '85 MB',
        format: 'DICOM Series',
        tags: ['ایمپلنت', 'سه‌بعدی', 'جراحی'],
        uploadedBy: 'دکتر صالحی',
        category: 'جراحی',
        isAnnotated: true,
        annotations: [
            { x: 50, y: 50, note: 'محل پیشنهادی ایمپلنت' }
        ]
    },
    {
        id: 4,
        name: 'بایت وینگ دندان‌های جلو',
        type: 'bitewing',
        date: '۱۴۰۲/۱۰/۲۲',
        description: 'عکس از دندان‌های خلفی برای تشخیص پوسیدگی بین دندانی',
        size: '1.2 MB',
        format: 'JPEG',
        tags: ['پوسیدگی', 'خلفی', 'تشخیص'],
        uploadedBy: 'دکتر رضایی',
        category: 'تشخیصی',
        isAnnotated: false
    },
    {
        id: 5,
        name: 'سفالومتری لترال',
        type: 'cephalometric',
        date: '۱۴۰۲/۰۸/۰۵',
        description: 'عکس جانبی جمجمه برای ارتودنسی',
        size: '3.1 MB',
        format: 'PNG',
        tags: ['ارتودنسی', 'جمجمه', 'جانبی'],
        uploadedBy: 'دکتر صالحی',
        category: 'ارتودنسی',
        isAnnotated: true,
        annotations: [
            { x: 40, y: 60, note: 'زاویه فک' },
            { x: 55, y: 45, note: 'موقعیت دندان‌ها' }
        ]
    }
];

// ============================================
// توابع مدیریت رادیولوژی
// ============================================

/**
 * راه‌اندازی کامل بخش رادیولوژی
 */
function setupRadiologySection() {
    loadRadiologyImages();
    setupUploadArea();
    setupImageFilters();
    setupImageViewer();
    setupAnnotations();
    setupSharing();
    setupCompareMode();
    setupRadiologyStats();
}

/**
 * بارگذاری و نمایش تصاویر رادیولوژی
 */
function loadRadiologyImages(filterType = 'all') {
    const container = document.getElementById('radiology-images-container');
    if (!container) return;
    
    // فیلتر کردن تصاویر
    let filteredImages = radiologyImages;
    if (filterType !== 'all') {
        filteredImages = radiologyImages.filter(img => img.type === filterType);
    }
    
    container.innerHTML = '';
    
    if (filteredImages.length === 0) {
        container.innerHTML = `
            <div class="col-span-3 text-center py-12">
                <div class="text-4xl mb-4">📷</div>
                <h4 class="text-sm font-semibold text-slate-900 mb-2">هیچ تصویری یافت نشد</h4>
                <p class="text-sm text-slate-500">تصاویر رادیولوژی خود را آپلود کنید</p>
            </div>
        `;
        return;
    }
    
    // نمایش تصاویر
    filteredImages.forEach(image => {
        const imageCard = createImageCard(image);
        container.innerHTML += imageCard;
    });
    
    // اضافه کردن event listeners به دکمه‌ها
    setTimeout(() => {
        document.querySelectorAll('.view-image-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const imageId = parseInt(e.target.closest('[data-image-id]').getAttribute('data-image-id'));
                viewImageFullscreen(imageId);
            });
        });
        
        document.querySelectorAll('.download-image-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const imageId = parseInt(e.target.closest('[data-image-id]').getAttribute('data-image-id'));
                downloadImage(imageId);
            });
        });
        
        document.querySelectorAll('.share-image-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const imageId = parseInt(e.target.closest('[data-image-id]').getAttribute('data-image-id'));
                shareImage(imageId);
            });
        });
        
        document.querySelectorAll('.compare-image-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const imageId = parseInt(e.target.closest('[data-image-id]').getAttribute('data-image-id'));
                addToCompare(imageId);
            });
        });
    }, 100);
}

/**
 * ایجاد کارت نمایش تصویر
 */
function createImageCard(image) {
    const getTypeIcon = (type) => {
        const icons = {
            'opg': '🦷',
            'periapical': '📸',
            'ct-scan': '🧬',
            'bitewing': '🦴',
            'cephalometric': '👤'
        };
        return icons[type] || '📷';
    };
    
    const getTypeColor = (type) => {
        const colors = {
            'opg': 'blue',
            'periapical': 'emerald',
            'ct-scan': 'purple',
            'bitewing': 'amber',
            'cephalometric': 'rose'
        };
        return colors[type] || 'slate';
    };
    
    const color = getTypeColor(image.type);
    const colorClasses = {
        blue: 'bg-blue-100 text-blue-700 border-blue-200',
        emerald: 'bg-emerald-100 text-emerald-700 border-emerald-200',
        purple: 'bg-purple-100 text-purple-700 border-purple-200',
        amber: 'bg-amber-100 text-amber-700 border-amber-200',
        rose: 'bg-rose-100 text-rose-700 border-rose-200',
        slate: 'bg-slate-100 text-slate-700 border-slate-200'
    };
    
    return `
        <div data-image-id="${image.id}" class="border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-all hover-lift">
            <!-- هدر کارت -->
            <div class="p-4 bg-slate-50 border-b border-slate-200">
                <div class="flex items-start justify-between mb-2">
                    <div class="flex-1">
                        <h4 class="text-sm font-semibold text-slate-900 mb-1">${image.name}</h4>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-xs px-2 py-0.5 rounded-full ${colorClasses[color]}">
                                ${image.type === 'opg' ? 'OPG' : 
                                  image.type === 'periapical' ? 'پری‌اپیکال' :
                                  image.type === 'ct-scan' ? 'سی‌تی اسکن' :
                                  image.type === 'bitewing' ? 'بایت وینگ' : 'سفالومتری'}
                            </span>
                            ${image.isAnnotated ? `
                                <span class="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                                    دارای توضیح
                                </span>
                            ` : ''}
                        </div>
                    </div>
                    <div class="text-2xl">${getTypeIcon(image.type)}</div>
                </div>
                <div class="text-xs text-slate-500">
                    ${image.date} | ${image.size}
                </div>
            </div>
            
            <!-- پیش‌نمایش تصویر -->
            <div class="p-4 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 min-h-[180px]">
                <div class="text-center">
                    <div class="text-5xl mb-3 opacity-80">${getTypeIcon(image.type)}</div>
                    <div class="text-sm text-slate-700 font-medium">${image.name}</div>
                    <div class="text-xs text-slate-500 mt-1">${image.format}</div>
                </div>
            </div>
            
            <!-- تگ‌ها -->
            <div class="px-4 py-3 border-t border-slate-200">
                <div class="flex flex-wrap gap-1 mb-3">
                    ${image.tags.map(tag => `
                        <span class="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                            ${tag}
                        </span>
                    `).join('')}
                </div>
                
                <!-- دکمه‌های عمل -->
                <div class="grid grid-cols-2 gap-2">
                    <button class="view-image-btn text-xs px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1">
                        <span>👁️</span>
                        <span>مشاهده</span>
                    </button>
                    <button class="download-image-btn text-xs px-3 py-1.5 border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 flex items-center justify-center gap-1">
                        <span>⬇️</span>
                        <span>دانلود</span>
                    </button>
                    <button class="share-image-btn text-xs px-3 py-1.5 border border-emerald-200 text-emerald-600 rounded-lg hover:bg-emerald-50 flex items-center justify-center gap-1">
                        <span>📤</span>
                        <span>اشتراک</span>
                    </button>
                    <button class="compare-image-btn text-xs px-3 py-1.5 border border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 flex items-center justify-center gap-1">
                        <span>⚖️</span>
                        <span>مقایسه</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * راه‌اندازی ناحیه آپلود
 */
function setupUploadArea() {
    const uploadArea = document.getElementById('radiology-upload-area');
    const fileInput = document.getElementById('radiology-file-input');
    
    if (!uploadArea || !fileInput) return;
    
    // Drag and Drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });
    
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlightUploadArea, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlightUploadArea, false);
    });
    
    uploadArea.addEventListener('drop', handleDrop, false);
    uploadArea.addEventListener('click', () => fileInput.click());
    
    // تغییر فایل
    fileInput.addEventListener('change', handleFileSelect);
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function highlightUploadArea() {
    const uploadArea = document.getElementById('radiology-upload-area');
    uploadArea.classList.add('border-blue-500', 'bg-blue-50');
    uploadArea.classList.remove('border-slate-300');
}

function unhighlightUploadArea() {
    const uploadArea = document.getElementById('radiology-upload-area');
    uploadArea.classList.remove('border-blue-500', 'bg-blue-50');
    uploadArea.classList.add('border-slate-300');
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

function handleFileSelect(e) {
    const files = e.target.files;
    handleFiles(files);
}

/**
 * پردازش فایل‌های آپلود شده
 */
function handleFiles(files) {
    if (!files.length) return;
    
    const validFormats = ['.jpg', '.jpeg', '.png', '.dcm', '.dicom', '.pdf'];
    const maxSize = 50 * 1024 * 1024; // 50MB
    
    Array.from(files).forEach(file => {
        // بررسی فرمت
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        if (!validFormats.includes(fileExtension)) {
            showNotification(`فرمت ${fileExtension} پشتیبانی نمی‌شود`, 'error');
            return;
        }
        
        // بررسی حجم
        if (file.size > maxSize) {
            showNotification(`حجم فایل ${file.name} بیش از حد مجاز است (50MB)`, 'error');
            return;
        }
        
        // آپلود فایل
        uploadRadiologyFile(file);
    });
}

/**
 * آپلود فایل رادیولوژی
 */
function uploadRadiologyFile(file) {
    showNotification(`در حال آپلود ${file.name}...`, 'info');
    
    // شبیه‌سازی آپلود
    setTimeout(() => {
        // ایجاد رکورد جدید
        const newImage = {
            id: Date.now(),
            name: file.name.replace(/\.[^/.]+$/, ""), // حذف پسوند
            type: determineImageType(file),
            date: new Date().toLocaleDateString('fa-IR'),
            description: 'آپلود شده توسط بیمار',
            size: formatFileSize(file.size),
            format: file.name.split('.').pop().toUpperCase(),
            tags: ['آپلود جدید'],
            uploadedBy: 'بیمار',
            category: 'عمومی',
            isAnnotated: false,
            file: file
        };
        
        // اضافه کردن به لیست
        radiologyImages.unshift(newImage);
        saveRadiologyImages();
        
        // بارگذاری مجدد لیست
        loadRadiologyImages();
        
        showNotification(`تصویر ${newImage.name} با موفقیت آپلود شد`, 'success');
    }, 2000);
}

/**
 * تعیین نوع تصویر بر اساس نام فایل
 */
function determineImageType(file) {
    const name = file.name.toLowerCase();
    
    if (name.includes('opg') || name.includes('panoramic')) return 'opg';
    if (name.includes('periapical') || name.includes('pa')) return 'periapical';
    if (name.includes('ct') || name.includes('scan')) return 'ct-scan';
    if (name.includes('bitewing') || name.includes('bw')) return 'bitewing';
    if (name.includes('cephalometric') || name.includes('ceph')) return 'cephalometric';
    
    return 'other';
}

/**
 * فرمت کردن حجم فایل
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * ذخیره تصاویر در localStorage
 */
function saveRadiologyImages() {
    // حذف property file قبل از ذخیره‌سازی
    const imagesToSave = radiologyImages.map(({ file, ...rest }) => rest);
    localStorage.setItem('patientRadiologyImages', JSON.stringify(imagesToSave));
}

/**
 * راه‌اندازی فیلترهای تصاویر
 */
function setupImageFilters() {
    const filterSelect = document.getElementById('radiology-filter');
    if (!filterSelect) return;
    
    filterSelect.addEventListener('change', function() {
        loadRadiologyImages(this.value);
    });
    
    // جستجو در تصاویر
    const searchInput = document.getElementById('radiology-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchRadiologyImages(this.value);
        });
    }
}

/**
 * جستجو در تصاویر
 */
function searchRadiologyImages(query) {
    if (!query.trim()) {
        loadRadiologyImages();
        return;
    }
    
    const filtered = radiologyImages.filter(image => 
        image.name.toLowerCase().includes(query.toLowerCase()) ||
        image.description.toLowerCase().includes(query.toLowerCase()) ||
        image.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    displaySearchResults(filtered);
}

/**
 * نمایش نتایج جستجو
 */
function displaySearchResults(images) {
    const container = document.getElementById('radiology-images-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (images.length === 0) {
        container.innerHTML = `
            <div class="col-span-3 text-center py-12">
                <div class="text-4xl mb-4">🔍</div>
                <h4 class="text-sm font-semibold text-slate-900 mb-2">نتیجه‌ای یافت نشد</h4>
                <p class="text-sm text-slate-500">عبارت جستجو شده در تصاویر موجود نیست</p>
            </div>
        `;
        return;
    }
    
    images.forEach(image => {
        const imageCard = createImageCard(image);
        container.innerHTML += imageCard;
    });
}

/**
 * راه‌اندازی نمایشگر تصویر
 */
function setupImageViewer() {
    // Modal برای نمایش تصویر
    const modalHTML = `
        <div id="radiology-viewer-modal" class="fixed inset-0 bg-black/90 z-50 hidden">
            <div class="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                <div class="flex items-center gap-3">
                    <button onclick="closeImageViewer()" 
                            class="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                        ✕
                    </button>
                    <h3 id="viewer-title" class="text-white font-semibold"></h3>
                </div>
                <div class="flex items-center gap-2" id="viewer-tools"></div>
            </div>
            
            <div class="h-full flex items-center justify-center p-4">
                <div id="image-container" class="relative max-w-full max-h-full">
                    <img id="viewer-image" class="max-h-[85vh] max-w-full rounded-lg" src="" alt="">
                    <canvas id="annotation-canvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                </div>
            </div>
            
            <div class="absolute bottom-4 left-4 right-4">
                <div class="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div id="image-info" class="text-white text-sm"></div>
                </div>
            </div>
        </div>
    `;
    
    // اضافه کردن modal به صفحه اگر وجود ندارد
    if (!document.getElementById('radiology-viewer-modal')) {
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}

/**
 * نمایش تصویر در حالت تمام صفحه
 */
function viewImageFullscreen(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    if (!image) return;
    
    const modal = document.getElementById('radiology-viewer-modal');
    const title = document.getElementById('viewer-title');
    const imageElement = document.getElementById('viewer-image');
    const imageInfo = document.getElementById('image-info');
    const toolsContainer = document.getElementById('viewer-tools');
    
    // تنظیم اطلاعات
    title.textContent = image.name;
    
    // در حالت واقعی اینجا URL تصویر واقعی لود می‌شود
    imageElement.src = `/api/images/${imageId}`;
    imageElement.alt = image.name;
    
    // تنظیم اطلاعات تصویر
    imageInfo.innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
                <div class="text-xs text-white/70">نوع</div>
                <div class="font-medium">${getPersianType(image.type)}</div>
            </div>
            <div>
                <div class="text-xs text-white/70">تاریخ</div>
                <div class="font-medium">${image.date}</div>
            </div>
            <div>
                <div class="text-xs text-white/70">حجم</div>
                <div class="font-medium">${image.size}</div>
            </div>
            <div>
                <div class="text-xs text-white/70">آپلود شده توسط</div>
                <div class="font-medium">${image.uploadedBy}</div>
            </div>
        </div>
        ${image.description ? `
            <div class="mt-3 pt-3 border-t border-white/20">
                <div class="text-xs text-white/70">توضیحات</div>
                <div class="font-medium">${image.description}</div>
            </div>
        ` : ''}
    `;
    
    // تنظیم ابزارها
    toolsContainer.innerHTML = `
        <button onclick="toggleAnnotationMode()" 
                class="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm flex items-center gap-2">
            <span>✏️</span>
            <span>توضیح</span>
        </button>
        <button onclick="downloadImage(${imageId})" 
                class="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm flex items-center gap-2">
            <span>⬇️</span>
            <span>دانلود</span>
        </button>
        <button onclick="shareImage(${imageId})" 
                class="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm flex items-center gap-2">
            <span>📤</span>
            <span>اشتراک</span>
        </button>
        <button onclick="toggleImageZoom()" 
                class="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm flex items-center gap-2">
            <span>🔍</span>
            <span>زوم</span>
        </button>
    `;
    
    // نمایش modal
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // راه‌اندازی توضیحات اگر وجود دارند
    if (image.isAnnotated && image.annotations) {
        setTimeout(() => {
            drawAnnotations(image.annotations);
        }, 100);
    }
}

/**
 * بستن نمایشگر تصویر
 */
function closeImageViewer() {
    const modal = document.getElementById('radiology-viewer-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    annotationMode = false;
}

/**
 * دریافت نام فارسی نوع تصویر
 */
function getPersianType(type) {
    const types = {
        'opg': 'OPG کامل',
        'periapical': 'پری‌اپیکال',
        'ct-scan': 'سی‌تی اسکن',
        'bitewing': 'بایت وینگ',
        'cephalometric': 'سفالومتری',
        'other': 'سایر'
    };
    return types[type] || type;
}

/**
 * راه‌اندازی سیستم توضیحات
 */
let annotationMode = false;
let annotations = [];
let currentAnnotation = null;

function setupAnnotations() {
    const canvas = document.getElementById('annotation-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    canvas.addEventListener('mousedown', startAnnotation);
    canvas.addEventListener('mousemove', drawAnnotation);
    canvas.addEventListener('mouseup', endAnnotation);
    canvas.addEventListener('mouseleave', endAnnotation);
}

function toggleAnnotationMode() {
    annotationMode = !annotationMode;
    const modal = document.getElementById('radiology-viewer-modal');
    if (annotationMode) {
        modal.classList.add('annotation-mode');
        showNotification('حالت توضیح فعال شد. روی تصویر کلیک کنید', 'info');
    } else {
        modal.classList.remove('annotation-mode');
        showNotification('حالت توضیح غیرفعال شد', 'info');
    }
}

function startAnnotation(e) {
    if (!annotationMode) return;
    
    const canvas = document.getElementById('annotation-canvas');
    const rect = canvas.getBoundingClientRect();
    
    currentAnnotation = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        points: [],
        note: ''
    };
}

function drawAnnotation(e) {
    if (!annotationMode || !currentAnnotation) return;
    
    const canvas = document.getElementById('annotation-canvas');
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    currentAnnotation.points.push({ x, y });
    
    // رسم خط
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    redrawAnnotations();
    
    ctx.beginPath();
    ctx.moveTo(currentAnnotation.points[0].x, currentAnnotation.points[0].y);
    currentAnnotation.points.forEach(point => {
        ctx.lineTo(point.x, point.y);
    });
    ctx.strokeStyle = '#ff4757';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // رسم دایره
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#ff4757';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function endAnnotation(e) {
    if (!annotationMode || !currentAnnotation) return;
    
    // نمایش فرم برای وارد کردن توضیح
    const note = prompt('توضیح خود را وارد کنید:');
    if (note) {
        currentAnnotation.note = note;
        annotations.push(currentAnnotation);
        saveAnnotation();
        redrawAnnotations();
    }
    
    currentAnnotation = null;
}

function redrawAnnotations() {
    const canvas = document.getElementById('annotation-canvas');
    const ctx = canvas.getContext('2d');
    const img = document.getElementById('viewer-image');
    
    canvas.width = img.clientWidth;
    canvas.height = img.clientHeight;
    
    annotations.forEach(annotation => {
        if (annotation.points.length > 0) {
            // رسم خط
            ctx.beginPath();
            ctx.moveTo(annotation.points[0].x, annotation.points[0].y);
            annotation.points.forEach(point => {
                ctx.lineTo(point.x, point.y);
            });
            ctx.strokeStyle = '#ff4757';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // رسم دایره انتهایی
            const lastPoint = annotation.points[annotation.points.length - 1];
            ctx.beginPath();
            ctx.arc(lastPoint.x, lastPoint.y, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#ff4757';
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // نمایش متن توضیح
            ctx.font = '14px Tahoma';
            ctx.fillStyle = '#ffffff';
            ctx.fillText(annotation.note, lastPoint.x + 15, lastPoint.y - 15);
        }
    });
}

function drawAnnotations(imageAnnotations) {
    annotations = imageAnnotations.map(ann => ({
        x: ann.x,
        y: ann.y,
        points: [{ x: ann.x, y: ann.y }],
        note: ann.note
    }));
    redrawAnnotations();
}

function saveAnnotation() {
    const imageId = parseInt(document.getElementById('viewer-title')?.textContent?.match(/\d+/)?.[0]);
    if (!imageId) return;
    
    const imageIndex = radiologyImages.findIndex(img => img.id === imageId);
    if (imageIndex !== -1) {
        radiologyImages[imageIndex].isAnnotated = true;
        radiologyImages[imageIndex].annotations = annotations.map(ann => ({
            x: ann.points[0].x,
            y: ann.points[0].y,
            note: ann.note
        }));
        saveRadiologyImages();
    }
}

/**
 * دانلود تصویر
 */
function downloadImage(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    if (!image) return;
    
    showNotification(`در حال دانلود ${image.name}...`, 'info');
    
    // شبیه‌سازی دانلود
    setTimeout(() => {
        // در حالت واقعی اینجا فایل دانلود می‌شود
        const link = document.createElement('a');
        link.href = `/api/images/download/${imageId}`;
        link.download = `${image.name}.${image.format.toLowerCase()}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification(`تصویر ${image.name} با موفقیت دانلود شد`, 'success');
    }, 1000);
}

/**
 * اشتراک‌گذاری تصویر
 */
function shareImage(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    if (!image) return;
    
    showModal(`
        <div class="p-6">
            <h3 class="text-lg font-bold text-slate-900 mb-4">📤 اشتراک‌گذاری تصویر</h3>
            <div class="space-y-4">
                <div>
                    <label class="block text-sm text-slate-600 mb-2">تصویر انتخابی</label>
                    <div class="p-3 bg-slate-50 rounded-lg">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                📷
                            </div>
                            <div>
                                <div class="text-sm font-medium text-slate-900">${image.name}</div>
                                <div class="text-xs text-slate-500">${image.date} | ${image.size}</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-2">اشتراک با</label>
                    <div class="grid grid-cols-2 gap-3">
                        <button onclick="shareWithDoctor(${imageId})" 
                                class="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-center">
                            <div class="text-2xl mb-2">👨‍⚕️</div>
                            <div class="text-sm font-medium text-slate-900">پزشک</div>
                        </button>
                        <button onclick="shareWithEmail(${imageId})" 
                                class="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-center">
                            <div class="text-2xl mb-2">📧</div>
                            <div class="text-sm font-medium text-slate-900">ایمیل</div>
                        </button>
                        <button onclick="shareWithWhatsApp(${imageId})" 
                                class="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-center">
                            <div class="text-2xl mb-2">💬</div>
                            <div class="text-sm font-medium text-slate-900">واتساپ</div>
                        </button>
                        <button onclick="copyImageLink(${imageId})" 
                                class="p-3 border border-slate-200 rounded-xl hover:bg-slate-50 text-center">
                            <div class="text-2xl mb-2">🔗</div>
                            <div class="text-sm font-medium text-slate-900">کپی لینک</div>
                        </button>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm text-slate-600 mb-2">پیام همراه</label>
                    <textarea id="share-message" rows="3" 
                              class="w-full px-4 py-2.5 border border-slate-200 rounded-xl"
                              placeholder="پیام خود را برای دریافت کننده بنویسید..."></textarea>
                </div>
            </div>
            <div class="mt-6 flex gap-3">
                <button onclick="closeModal()" 
                        class="flex-1 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50">
                    انصراف
                </button>
                <button onclick="shareViaSelectedMethod(${imageId})" 
                        class="flex-1 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                    اشتراک‌گذاری
                </button>
            </div>
        </div>
    `, 'اشتراک‌گذاری');
}

function shareWithDoctor(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    showNotification(`تصویر ${image.name} برای پزشک ارسال شد`, 'success');
    closeModal();
}

function shareWithEmail(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    const subject = encodeURIComponent(`تصویر رادیولوژی: ${image.name}`);
    const body = encodeURIComponent(`تصویر رادیولوژی ${image.name} در تاریخ ${image.date} آپلود شده است.`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    closeModal();
}

function shareWithWhatsApp(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    const text = encodeURIComponent(`تصویر رادیولوژی ${image.name} - ${image.date}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
    closeModal();
}

function copyImageLink(imageId) {
    const link = `${window.location.origin}/radiology/${imageId}`;
    navigator.clipboard.writeText(link).then(() => {
        showNotification('لینک تصویر در کلیپ‌بورد کپی شد', 'success');
    });
    closeModal();
}

function shareViaSelectedMethod(imageId) {
    // پیاده‌سازی اشتراک‌گذاری
    showNotification('تصویر با موفقیت اشتراک‌گذاری شد', 'success');
    closeModal();
}

/**
 * راه‌اندازی حالت مقایسه
 */
let compareMode = false;
let imagesToCompare = [];

function setupCompareMode() {
    const compareContainer = document.getElementById('radiology-compare-container');
    if (!compareContainer) return;
    
    compareContainer.innerHTML = `
        <div id="compare-toolbar" class="hidden p-4 bg-slate-50 border-b border-slate-200">
            <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <h4 class="text-sm font-semibold text-slate-900">مقایسه تصاویر (${imagesToCompare.length}/2)</h4>
                    <span class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                        حالت مقایسه
                    </span>
                </div>
                <div class="flex items-center gap-2">
                    <button onclick="clearComparison()" 
                            class="text-xs px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50">
                        پاک کردن
                    </button>
                    <button onclick="executeComparison()" 
                            class="text-xs px-3 py-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
                        مقایسه
                    </button>
                </div>
            </div>
        </div>
        <div id="compare-results" class="hidden p-6">
            <!-- نتایج مقایسه اینجا نمایش داده می‌شود -->
        </div>
    `;
}

function addToCompare(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    if (!image) return;
    
    // حداکثر ۲ تصویر برای مقایسه
    if (imagesToCompare.length >= 2) {
        showNotification('حداکثر ۲ تصویر برای مقایسه مجاز است', 'warning');
        return;
    }
    
    // جلوگیری از اضافه کردن تکراری
    if (imagesToCompare.some(img => img.id === imageId)) {
        showNotification('این تصویر قبلاً اضافه شده است', 'warning');
        return;
    }
    
    imagesToCompare.push(image);
    updateCompareToolbar();
    
    showNotification(`تصویر ${image.name} به لیست مقایسه اضافه شد`, 'success');
}

function updateCompareToolbar() {
    const toolbar = document.getElementById('compare-toolbar');
    const compareTitle = toolbar?.querySelector('h4');
    
    if (imagesToCompare.length > 0) {
        toolbar?.classList.remove('hidden');
        if (compareTitle) {
            compareTitle.textContent = `مقایسه تصاویر (${imagesToCompare.length}/2)`;
        }
    } else {
        toolbar?.classList.add('hidden');
    }
    
    // به‌روزرسانی دکمه‌های مقایسه
    document.querySelectorAll('.compare-image-btn').forEach(btn => {
        const imageId = parseInt(btn.closest('[data-image-id]').getAttribute('data-image-id'));
        const isInCompare = imagesToCompare.some(img => img.id === imageId);
        
        if (isInCompare) {
            btn.innerHTML = '<span>✅</span><span>اضافه شد</span>';
            btn.classList.add('bg-emerald-50', 'border-emerald-200', 'text-emerald-600');
            btn.classList.remove('border-purple-200', 'text-purple-600');
        } else {
            btn.innerHTML = '<span>⚖️</span><span>مقایسه</span>';
            btn.classList.remove('bg-emerald-50', 'border-emerald-200', 'text-emerald-600');
            btn.classList.add('border-purple-200', 'text-purple-600');
        }
    });
}

function clearComparison() {
    imagesToCompare = [];
    updateCompareToolbar();
    document.getElementById('compare-results').classList.add('hidden');
    showNotification('لیست مقایسه پاک شد', 'info');
}

function executeComparison() {
    if (imagesToCompare.length < 2) {
        showNotification('لطفا حداقل ۲ تصویر برای مقایسه انتخاب کنید', 'warning');
        return;
    }
    
    const resultsContainer = document.getElementById('compare-results');
    resultsContainer.classList.remove('hidden');
    resultsContainer.innerHTML = `
        <div class="mb-6">
            <h4 class="text-sm font-semibold text-slate-900 mb-4">نتایج مقایسه</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${imagesToCompare.map((image, index) => `
                    <div class="border border-slate-200 rounded-xl p-4">
                        <div class="flex items-center justify-between mb-3">
                            <h5 class="text-sm font-semibold text-slate-900">تصویر ${index + 1}: ${image.name}</h5>
                            <span class="text-xs px-2 py-1 rounded-full ${index === 0 ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}">
                                ${index === 0 ? 'قدیمی‌تر' : 'جدیدتر'}
                            </span>
                        </div>
                        <div class="space-y-2 text-sm">
                            <div class="flex justify-between">
                                <span class="text-slate-600">تاریخ:</span>
                                <span class="font-medium">${image.date}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-slate-600">نوع:</span>
                                <span class="font-medium">${getPersianType(image.type)}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-slate-600">حجم:</span>
                                <span class="font-medium">${image.size}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-slate-600">توضیحات:</span>
                                <span class="font-medium">${image.description || '-'}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="bg-slate-50 rounded-xl p-4">
            <h5 class="text-sm font-semibold text-slate-900 mb-3">تحلیل مقایسه</h5>
            <div class="space-y-3">
                <div class="flex items-center justify-between">
                    <span class="text-sm text-slate-600">تفاوت زمانی:</span>
                    <span class="text-sm font-medium">${calculateTimeDifference(imagesToCompare[0].date, imagesToCompare[1].date)}</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-slate-600">مشابهت نوع:</span>
                    <span class="text-sm font-medium">${imagesToCompare[0].type === imagesToCompare[1].type ? 'یکسان' : 'متفاوت'}</span>
                </div>
                <div class="flex items-center justify-between">
                    <span class="text-sm text-slate-600">وضعیت توضیحات:</span>
                    <span class="text-sm font-medium">
                        ${imagesToCompare[0].isAnnotated && imagesToCompare[1].isAnnotated ? 'هر دو دارای توضیح' :
                          imagesToCompare[0].isAnnotated ? 'فقط تصویر اول' :
                          imagesToCompare[1].isAnnotated ? 'فقط تصویر دوم' : 'هیچ‌کدام'}
                    </span>
                </div>
            </div>
        </div>
        
        <div class="mt-6 text-center">
            <button onclick="generateComparisonReport()" 
                    class="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-sm">
                📄 تولید گزارش مقایسه
            </button>
        </div>
    `;
    
    // اسکرول به نتایج
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

function calculateTimeDifference(date1, date2) {
    // تبدیل تاریخ‌های شمسی به روز (ساده شده)
    const dates = [date1, date2].map(d => {
        const parts = d.split('/');
        return parseInt(parts[0]) * 365 + parseInt(parts[1]) * 30 + parseInt(parts[2]);
    });
    
    const diff = Math.abs(dates[0] - dates[1]);
    if (diff < 30) return `${diff} روز`;
    if (diff < 365) return `${Math.floor(diff / 30)} ماه`;
    return `${Math.floor(diff / 365)} سال`;
}

function generateComparisonReport() {
    showNotification('در حال تولید گزارش مقایسه...', 'info');
    
    setTimeout(() => {
        // شبیه‌سازی تولید گزارش
        const reportContent = `
            گزارش مقایسه تصاویر رادیولوژی
            تاریخ تولید: ${new Date().toLocaleDateString('fa-IR')}
            
            تصویر اول: ${imagesToCompare[0].name}
            تصویر دوم: ${imagesToCompare[1].name}
            
            نتیجه مقایسه:
            - تفاوت زمانی: ${calculateTimeDifference(imagesToCompare[0].date, imagesToCompare[1].date)}
            - نوع تصاویر: ${imagesToCompare[0].type === imagesToCompare[1].type ? 'یکسان' : 'متفاوت'}
            - وضعیت توضیحات: ${imagesToCompare[0].isAnnotated && imagesToCompare[1].isAnnotated ? 'هر دو دارای توضیح' :
              imagesToCompare[0].isAnnotated ? 'فقط تصویر اول' :
              imagesToCompare[1].isAnnotated ? 'فقط تصویر دوم' : 'هیچ‌کدام'}
            
            این گزارش توسط سیستم مدیریت رادیولوژی کلینیک تولید شده است.
        `;
        
        // دانلود گزارش
        const blob = new Blob([reportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `comparison-report-${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showNotification('گزارش مقایسه با موفقیت تولید شد', 'success');
    }, 2000);
}

/**
 * راه‌اندازی آمار رادیولوژی
 */
function setupRadiologyStats() {
    updateRadiologyStats();
    
    // به‌روزرسانی ماهانه
    setInterval(updateRadiologyStats, 60000);
}

function updateRadiologyStats() {
    const stats = {
        total: radiologyImages.length,
        byType: {},
        byMonth: {},
        totalSize: 0,
        annotated: 0
    };
    
    radiologyImages.forEach(image => {
        // آمار بر اساس نوع
        stats.byType[image.type] = (stats.byType[image.type] || 0) + 1;
        
        // آمار بر اساس ماه
        const month = image.date.split('/')[1];
        stats.byMonth[month] = (stats.byMonth[month] || 0) + 1;
        
        // حجم کل
        const sizeInMB = parseFloat(image.size);
        stats.totalSize += sizeInMB;
        
        // تصاویر دارای توضیح
        if (image.isAnnotated) stats.annotated++;
    });
    
    // نمایش آمار
    displayRadiologyStats(stats);
}

function displayRadiologyStats(stats) {
    const statsContainer = document.getElementById('radiology-stats');
    if (!statsContainer) return;
    
    statsContainer.innerHTML = `
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="bg-white rounded-xl p-4 ring-1 ring-slate-200">
                <div class="text-2xl font-bold text-slate-900">${stats.total}</div>
                <div class="text-sm text-slate-600">کل تصاویر</div>
            </div>
            <div class="bg-white rounded-xl p-4 ring-1 ring-slate-200">
                <div class="text-2xl font-bold text-slate-900">${stats.annotated}</div>
                <div class="text-sm text-slate-600">دارای توضیح</div>
            </div>
            <div class="bg-white rounded-xl p-4 ring-1 ring-slate-200">
                <div class="text-2xl font-bold text-slate-900">${stats.byType['opg'] || 0}</div>
                <div class="text-sm text-slate-600">تصاویر OPG</div>
            </div>
            <div class="bg-white rounded-xl p-4 ring-1 ring-slate-200">
                <div class="text-2xl font-bold text-slate-900">${stats.totalSize.toFixed(1)} MB</div>
                <div class="text-sm text-slate-600">حجم کل</div>
            </div>
        </div>
    `;
}

/**
 * تابع toggleImageZoom برای زوم تصویر
 */
function toggleImageZoom() {
    const image = document.getElementById('viewer-image');
    const isZoomed = image.classList.contains('scale-150');
    
    if (isZoomed) {
        image.classList.remove('scale-150', 'cursor-zoom-out');
        image.classList.add('cursor-zoom-in');
        showNotification('حالت زوم غیرفعال شد', 'info');
    } else {
        image.classList.add('scale-150', 'cursor-zoom-out');
        image.classList.remove('cursor-zoom-in');
        showNotification('حالت زوم فعال شد. برای حرکت تصویر کلیک و بکشید', 'info');
        
        // فعال کردن drag برای تصویر زوم شده
        enableImageDrag();
    }
}

/**
 * فعال کردن قابلیت drag برای تصویر زوم شده
 */
function enableImageDrag() {
    const image = document.getElementById('viewer-image');
    let isDragging = false;
    let startX, startY, scrollLeft, scrollTop;
    
    image.addEventListener('mousedown', startDrag);
    image.addEventListener('mousemove', drag);
    image.addEventListener('mouseup', endDrag);
    image.addEventListener('mouseleave', endDrag);
    
    function startDrag(e) {
        if (!image.classList.contains('scale-150')) return;
        
        isDragging = true;
        startX = e.pageX - image.offsetLeft;
        startY = e.pageY - image.offsetTop;
        scrollLeft = image.scrollLeft;
        scrollTop = image.scrollTop;
        image.style.cursor = 'grabbing';
    }
    
    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const x = e.pageX - image.offsetLeft;
        const y = e.pageY - image.offsetTop;
        const walkX = (x - startX) * 1.5;
        const walkY = (y - startY) * 1.5;
        
        image.scrollLeft = scrollLeft - walkX;
        image.scrollTop = scrollTop - walkY;
    }
    
    function endDrag() {
        isDragging = false;
        image.style.cursor = 'zoom-out';
    }
}

/**
 * مدیریت دکمه حذف تصویر
 */
function setupDeleteFunctionality() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('delete-image-btn')) {
            const imageId = parseInt(e.target.closest('[data-image-id]').getAttribute('data-image-id'));
            deleteImage(imageId);
        }
    });
}

function deleteImage(imageId) {
    const image = radiologyImages.find(img => img.id === imageId);
    if (!image) return;
    
    showConfirmationModal(
        `آیا از حذف تصویر "${image.name}" اطمینان دارید؟ این عمل غیرقابل بازگشت است.`,
        () => {
            radiologyImages = radiologyImages.filter(img => img.id !== imageId);
            saveRadiologyImages();
            loadRadiologyImages();
            showNotification('تصویر با موفقیت حذف شد', 'success');
        },
        'حذف تصویر'
    );
}

// ============================================
// راه‌اندازی بخش رادیولوژی
// ============================================

/**
 * مقداردهی اولیه کامل بخش رادیولوژی
 */
function initializeRadiologySection() {
    setupRadiologySection();
    setupDeleteFunctionality();
    
    // اضافه کردن HTML لازم اگر وجود ندارد
    addMissingRadiologyHTML();
    
    // بارگذاری اولیه تصاویر
    loadRadiologyImages();
    
    // به‌روزرسانی آمار
    updateRadiologyStats();
}

/**
 * اضافه کردن HTML بخش رادیولوژی
 */
function addMissingRadiologyHTML() {
    const radiologyContent = document.getElementById('radiology-content');
    if (!radiologyContent) return;
    
    // اگر HTML وجود ندارد، اضافه کن
    if (!radiologyContent.querySelector('#radiology-images-container')) {
        radiologyContent.innerHTML = `
            <!-- آمار رادیولوژی -->
            <div class="mb-6">
                <div id="radiology-stats"></div>
            </div>
            
            <!-- نوار ابزار -->
            <div class="bg-white rounded-xl p-4 ring-1 ring-slate-200 mb-6">
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div class="flex items-center gap-3">
                        <h4 class="text-sm font-semibold text-slate-900">📷 آرشیو تصاویر رادیولوژی</h4>
                        <span class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                            ${radiologyImages.length} تصویر
                        </span>
                    </div>
                    
                    <div class="flex flex-col sm:flex-row gap-3">
                        <div class="relative">
                            <input type="text" 
                                   id="radiology-search"
                                   placeholder="جستجوی تصاویر..."
                                   class="text-sm px-4 py-2 border border-slate-200 rounded-xl w-full sm:w-64">
                            <span class="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
                        </div>
                        
                        <select id="radiology-filter" class="text-sm px-4 py-2 border border-slate-200 rounded-xl">
                            <option value="all">همه تصاویر</option>
                            <option value="opg">OPG</option>
                            <option value="periapical">پری‌اپیکال</option>
                            <option value="ct-scan">سی‌تی اسکن</option>
                            <option value="bitewing">بایت وینگ</option>
                            <option value="cephalometric">سفالومتری</option>
                        </select>
                    </div>
                </div>
            </div>
            
            <!-- گالری تصاویر -->
            <div class="mb-8">
                <div id="radiology-images-container" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- تصاویر با JS لود می‌شوند -->
                </div>
            </div>
            
            <!-- ناحیه آپلود -->
            <div class="mb-8">
                <h4 class="text-sm font-semibold text-slate-900 mb-4">📤 آپلود تصویر جدید</h4>
                <div id="radiology-upload-area" 
                     class="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-slate-400 transition-colors cursor-pointer">
                    <div class="text-4xl mb-4">📤</div>
                    <h5 class="text-sm font-semibold text-slate-900 mb-2">فایل تصویر را اینجا رها کنید</h5>
                    <p class="text-sm text-slate-600 mb-4">یا برای انتخاب فایل کلیک کنید</p>
                    <input type="file" 
                           id="radiology-file-input" 
                           class="hidden" 
                           accept=".jpg,.jpeg,.png,.dcm,.dicom,.pdf"
                           multiple>
                    <label for="radiology-file-input" 
                           class="inline-block px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 cursor-pointer text-sm">
                        انتخاب فایل
                    </label>
                    <div class="text-[12px] text-slate-500 mt-3">
                        حداکثر حجم: ۵۰MB | فرمت‌های مجاز: JPG, PNG, DICOM, PDF
                    </div>
                </div>
            </div>
            
            <!-- بخش مقایسه -->
            <div id="radiology-compare-container">
                <!-- با JS پر می‌شود -->
            </div>
        `;
    }
}

// ============================================
// export functions برای استفاده در HTML
// ============================================

window.viewImageFullscreen = viewImageFullscreen;
window.closeImageViewer = closeImageViewer;
window.downloadImage = downloadImage;
window.shareImage = shareImage;
window.toggleAnnotationMode = toggleAnnotationMode;
window.toggleImageZoom = toggleImageZoom;
window.addToCompare = addToCompare;
window.clearComparison = clearComparison;
window.executeComparison = executeComparison;
window.generateComparisonReport = generateComparisonReport;
window.initializeRadiologySection = initializeRadiologySection;

// راه‌اندازی هنگام بارگذاری صفحه
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeRadiologySection);
} else {
    initializeRadiologySection();
}