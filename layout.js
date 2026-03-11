document.addEventListener('DOMContentLoaded', () => {
    // 1. Sync State
    const theme = localStorage.getItem('theme') || 'green';
    const role = localStorage.getItem('userRole') || 'Super Admin';
    document.body.className = `theme-${theme}`;

    const path = window.location.pathname;
    const page = path.split("/").pop() || 'index.html';

    // 2. Navigation Definition
    const navItems = [
        { label: 'Overview', icon: 'fas fa-grid-2', url: 'index.html', roles: ['Super Admin', 'Operations Manager', 'Support Agent'] },
        { label: 'Analytics', icon: 'fas fa-chart-line', url: 'analytics.html', roles: ['Super Admin', 'Operations Manager'] },
        { label: 'Live Ops', icon: 'fas fa-bolt', url: 'operations.html', roles: ['Super Admin', 'Operations Manager'] },
        { label: 'Hotels', icon: 'fas fa-hotel', url: 'hotels.html', roles: ['Super Admin', 'Operations Manager'] },
        { label: 'Restaurants', icon: 'fas fa-utensils', url: 'restaurants.html', roles: ['Super Admin', 'Operations Manager'] },
        { label: 'Bookings', icon: 'fas fa-calendar-check', url: 'bookings.html', roles: ['Super Admin', 'Operations Manager', 'Support Agent'] },
        { label: 'Orders', icon: 'fas fa-shopping-cart', url: 'orders.html', roles: ['Super Admin', 'Operations Manager', 'Support Agent'] },
        { label: 'Customers', icon: 'fas fa-user-friends', url: 'users.html', roles: ['Super Admin', 'Operations Manager', 'Support Agent'] },
        { label: 'Admin Tools', icon: 'fas fa-shield-halved', url: 'admin-tools.html', roles: ['Super Admin'] },
        { label: 'Settings', icon: 'fas fa-sliders', url: 'settings.html', roles: ['Super Admin', 'Operations Manager', 'Support Agent'] },
    ];

    const filteredNav = navItems.filter(item => item.roles.includes(role));

    // 3. Inject Sidebar
    const sidebarHTML = `
        <aside class="sidebar" id="main-sidebar">
            <div class="logo" style="display: flex; align-items: center; gap: 12px; margin-bottom: 2.5rem;">
                <i class="fas fa-leaf" style="font-size: 1.8rem; color: var(--primary);"></i>
                <span style="font-size: 1.25rem; font-weight: 800; letter-spacing: -1px;">Green Pubs</span>
            </div>
            
            <nav style="flex-grow: 1;">
                ${filteredNav.map(item => `
                    <a href="${item.url}" class="nav-link ${page === item.url ? 'active' : ''}">
                        <i class="${item.icon}"></i> ${item.label}
                    </a>
                `).join('')}
            </nav>

            <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-light);">
                <div style="display: flex; align-items: center; gap: 12px; padding: 0.5rem;">
                    <img src="https://ui-avatars.com/api/?name=Satyam&background=10b981&color=fff" style="width: 32px; height: 32px; border-radius: 50%;">
                    <div style="overflow: hidden;">
                        <p style="font-size: 0.85rem; font-weight: 700; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;">Satyam</p>
                        <p style="font-size: 0.7rem; color: var(--primary); font-weight: 600;">${role}</p>
                    </div>
                </div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 1rem; font-size: 0.65rem; color: var(--text-muted);">
                    <span>API STATUS</span>
                    <span class="pulse"></span>
                </div>
            </div>
        </aside>
    `;

    // 4. Inject Modals
    const modalsHTML = `
        <div id="command-palette">
            <div class="cmd-modal">
                <div class="cmd-header">
                    <i class="fas fa-search"></i>
                    <input type="text" class="cmd-input" id="cmd-input" placeholder="Quick jump to anywhere... (Esc to close)">
                </div>
                <div class="cmd-body" id="cmd-results" style="padding: 1rem;">
                    <div style="font-size: 0.8rem; color: var(--text-muted);">Search for pages, hotels, or users...</div>
                </div>
            </div>
        </div>
    `;

    const container = document.querySelector('.container');
    if (container && !document.getElementById('main-sidebar')) {
        container.insertAdjacentHTML('afterbegin', sidebarHTML);
    }

    // Ensure every page uses the same content wrapper for consistent main layout spacing.
    const mainContent = document.querySelector('.main-content');
    if (mainContent && !mainContent.querySelector(':scope > .page-container')) {
        const pageContainer = document.createElement('div');
        pageContainer.className = 'page-container';

        while (mainContent.firstChild) {
            pageContainer.appendChild(mainContent.firstChild);
        }

        mainContent.appendChild(pageContainer);
    }

    document.body.insertAdjacentHTML('beforeend', modalsHTML);

    // 5. Shared Logic
    const cmdPalette = document.getElementById('command-palette');
    const cmdInput = document.getElementById('cmd-input');

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            cmdPalette.style.display = 'flex';
            cmdInput.focus();
        }
        if (e.key === 'Escape') cmdPalette.style.display = 'none';
    });

    cmdPalette.addEventListener('click', (e) => {
        if (e.target === cmdPalette) cmdPalette.style.display = 'none';
    });
});

window.setTheme = (t) => {
    localStorage.setItem('theme', t);
    document.body.className = `theme-${t}`;
};

window.setRole = (r) => {
    localStorage.setItem('userRole', r);
    window.location.reload();
};
