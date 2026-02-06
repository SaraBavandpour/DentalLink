async function loadPage(page) {
    const app = document.getElementById("app");

    try {
        removeOldScripts();
        
        const res = await fetch(`/templates/${page}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        
        const html = await res.text();
        app.innerHTML = html;

        const section = app.querySelector("section");
        if (section) {
            const pageTitle = document.getElementById("page-title");
            const breadcrumb = document.getElementById("breadcrumb");
            
            if (pageTitle) pageTitle.textContent = section.dataset.title || 'بدون عنوان';
            if (breadcrumb) breadcrumb.textContent = section.dataset.breadcrumb || '';
            
            const scriptName = section.dataset.script;
            if (scriptName) {
                await loadPageScript(scriptName);
            }
            
            if (typeof window.pageInit === 'function') {
                window.pageInit();
            }
        }
        
        history.pushState({ page }, '', `#${page.replace('.html', '')}`);
        
    } catch (e) {
        console.error("Error loading page:", e);
        app.innerHTML = `
            <div class="flex items-center justify-center h-64">
                <p class="text-red-600 text-lg">خطا در بارگذاری صفحه: ${page}</p>
            </div>
        `;
    }
}

// بارگذاری اسکریپت صفحه
async function loadPageScript(scriptName) {
    try {
        if (window.loadedScripts && window.loadedScripts.includes(scriptName)) {
            console.log(`Script ${scriptName} already loaded`);
            return;
        }
        
        const script = document.createElement('script');
        script.src = `/static/js/${scriptName}.js`;
        script.type = 'text/javascript';
        script.id = `page-script-${scriptName}`;
        
        await new Promise((resolve, reject) => {
            script.onload = () => {
                if (!window.loadedScripts) window.loadedScripts = [];
                window.loadedScripts.push(scriptName);
                resolve();
            };
            script.onerror = reject;
            document.body.appendChild(script);
        });
        
    } catch (error) {
        console.error(`Error loading script ${scriptName}:`, error);
    }
}

// حذف اسکریپت‌های صفحات قبلی
function removeOldScripts() {
    const scripts = document.querySelectorAll('script[id^="page-script-"]');
    scripts.forEach(script => {
        const scriptName = script.id.replace('page-script-', '');
        if (window.loadedScripts) {
            window.loadedScripts = window.loadedScripts.filter(name => name !== scriptName);
        }
        script.remove();
    });
}

// هندل رویداد popstate برای دکمه‌های عقب/جلو مرورگر
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) {
        loadPage(event.state.page);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const hash = window.location.hash.substring(1);
    const initialPage = hash ? `${hash}.html` : 'dashboard.html';
    
    loadPage(initialPage);
    
    document.addEventListener("click", (e) => {
        const link = e.target.closest('a[data-page]');
        if (link) {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page) {
                loadPage(page);
            }
        }
    });
});

function navigateTo(page) {
    loadPage(page);
}