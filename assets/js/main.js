/* =========================================
   TanSalem Main JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Sidebar Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');

    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                    sidebar.classList.remove('open');
                }
            }
        });
    }

    // 2. Active Nav Item Logic
    const navItems = document.querySelectorAll('.nav-item');
    const currentPath = window.location.pathname.split('/').pop();
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPath) {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        }
        
        item.addEventListener('click', function() {
            if (window.innerWidth <= 1024) {
                sidebar.classList.remove('open');
            }
        });
    });

    // 3. Simple Form Handling (Demo)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            if(btn) {
                const originalText = btn.innerText;
                btn.innerText = 'در حال پردازش...';
                btn.disabled = true;
                setTimeout(() => {
                    alert('عملیات با موفقیت انجام شد!');
                    btn.innerText = originalText;
                    btn.disabled = false;
                    form.reset();
                }, 1000);
            }
        });
    });
});

// Global function for sidebar toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('open');
}