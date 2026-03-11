document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.sidebar nav ul li');
    const contentArea = document.getElementById('content-area');
    const moduleTitle = document.getElementById('module-title');

    // State Management
    let currentState = {
        module: 'overview',
        page: 1,
        itemsPerPage: 8,
        searchQuery: '',
        filterStatus: 'all'
    };

    // --- MOCK DATA GENERATOR ---
    const generateOrders = (count) => {
        const statuses = ['completed', 'pending', 'cancelled'];
        const items = ['Margherita Pizza', 'Veggie Burger', 'Pasta Alfredo', 'Green Salad', 'Smoothie', 'Club Sandwich', 'Steak', 'Fish & Chips'];
        const names = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'Robert Brown', 'Emily Davis', 'Chris Evans', 'Jessica Alba'];
        
        return Array.from({ length: count }, (_, i) => ({
            id: `#ORD-${1000 + i}`,
            customer: names[Math.floor(Math.random() * names.length)],
            item: items[Math.floor(Math.random() * items.length)],
            price: `$${(Math.random() * 50 + 10).toFixed(2)}`,
            status: statuses[Math.floor(Math.random() * statuses.length)],
            date: new Date(Date.now() - Math.random() * 1000000000).toLocaleDateString()
        }));
    };

    const generateHotels = (count) => {
        const locations = ['Downtown', 'Uptown', 'Suburb', 'Beachside', 'Mountain View'];
        const names = ['Green Valley', 'Eco Stay', 'The Pub Central', 'Nature Inn', 'Zen Resort', 'Leafy Lodge', 'Forest Retreat'];
        
        return Array.from({ length: count }, (_, i) => ({
            id: i + 1,
            name: `${names[Math.floor(Math.random() * names.length)]} ${i + 1}`,
            location: locations[Math.floor(Math.random() * locations.length)],
            rating: (Math.random() * 2 + 3).toFixed(1),
            status: Math.random() > 0.2 ? 'Active' : 'Inactive',
            revenue: `$${(Math.random() * 5000 + 1000).toFixed(0)}`
        }));
    };

    const data = {
        orders: generateOrders(50),
        hotels: generateHotels(30)
    };

    // --- CORE LOGIC ---

    const navigate = (module) => {
        currentState.module = module;
        currentState.page = 1;
        currentState.searchQuery = '';
        currentState.filterStatus = 'all';
        render();
    };

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            navigate(item.getAttribute('data-module'));
        });
    });

    const getFilteredData = (module) => {
        let rawData = data[module] || [];
        return rawData.filter(item => {
            const matchesSearch = Object.values(item).some(val => 
                String(val).toLowerCase().includes(currentState.searchQuery.toLowerCase())
            );
            const matchesStatus = currentState.filterStatus === 'all' || 
                (item.status && item.status.toLowerCase() === currentState.filterStatus.toLowerCase());
            return matchesSearch && matchesStatus;
        });
    };

    const paginate = (filteredData) => {
        const start = (currentState.page - 1) * currentState.itemsPerPage;
        return filteredData.slice(start, start + currentState.itemsPerPage);
    };

    // --- RENDERING FUNCTIONS ---

    const render = () => {
        const module = currentState.module;
        moduleTitle.innerText = module.charAt(0).toUpperCase() + module.slice(1);
        
        switch(module) {
            case 'overview': renderOverview(); break;
            case 'orders': renderTableModule('orders', ['Order ID', 'Customer', 'Item', 'Price', 'Date', 'Status']); break;
            case 'hotels': renderTableModule('hotels', ['ID', 'Hotel Name', 'Location', 'Rating', 'Revenue', 'Status']); break;
            case 'settings': renderSettings(); break;
            default: contentArea.innerHTML = `<div class="card"><h3>${module.toUpperCase()} Module</h3><p>Production content coming soon...</p></div>`;
        }
    };

    const renderOverview = () => {
        contentArea.innerHTML = `
            <div class="stats-grid">
                ${renderStatCard('Total Revenue', '$45,280', 'fas fa-dollar-sign', 'up', '12.5%')}
                ${renderStatCard('Active Orders', '124', 'fas fa-shopping-bag', 'up', '8.2%')}
                ${renderStatCard('Table Bookings', '42', 'fas fa-calendar-check', 'down', '3.1%')}
                ${renderStatCard('New Customers', '850', 'fas fa-users', 'up', '15.4%')}
            </div>
            <div class="table-container">
                <div style="padding: 24px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="font-size: 18px; font-weight: 700;">Recent Transactions</h3>
                    <button class="btn-primary" onclick="navigate('orders')">View All Orders</button>
                </div>
                ${renderTableContent(data.orders.slice(0, 5), ['Order ID', 'Customer', 'Item', 'Price', 'Date', 'Status'])}
            </div>
        `;
    };

    const renderStatCard = (label, value, icon, trendDir, trendVal) => `
        <div class="stat-card">
            <div class="stat-header">
                <span style="color: var(--text-muted); font-size: 14px; font-weight: 500;">${label}</span>
                <i class="${icon}" style="background: var(--primary-light); color: var(--primary-color);"></i>
            </div>
            <h3 style="font-size: 24px; font-weight: 800; margin: 4px 0;">${value}</h3>
            <div class="trend ${trendDir}">
                <i class="fas fa-arrow-${trendDir}"></i>
                <span>${trendVal}</span>
                <span style="color: var(--text-muted); font-weight: 400; margin-left: 4px;">vs last month</span>
            </div>
        </div>
    `;

    const renderTableModule = (moduleKey, columns) => {
        const filtered = getFilteredData(moduleKey);
        const paginated = paginate(filtered);
        const totalPages = Math.ceil(filtered.length / currentState.itemsPerPage);

        contentArea.innerHTML = `
            <div class="controls-bar">
                <div class="filter-group">
                    <input type="text" class="input-styled" placeholder="Search ${moduleKey}..." value="${currentState.searchQuery}" id="search-input" style="width: 300px;">
                    <select class="input-styled" id="status-filter">
                        <option value="all">All Status</option>
                        <option value="completed" ${currentState.filterStatus === 'completed' ? 'selected' : ''}>Completed/Active</option>
                        <option value="pending" ${currentState.filterStatus === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="cancelled" ${currentState.filterStatus === 'cancelled' ? 'selected' : ''}>Cancelled/Inactive</option>
                    </select>
                </div>
                <button class="btn-primary"><i class="fas fa-download"></i> Export CSV</button>
            </div>
            <div class="table-container">
                ${renderTableContent(paginated, columns)}
                <div class="pagination">
                    <span style="font-size: 14px; color: var(--text-muted);">Showing ${paginated.length} of ${filtered.length} results</span>
                    <div class="page-numbers">
                        ${Array.from({ length: totalPages }, (_, i) => `
                            <div class="page-btn ${currentState.page === i + 1 ? 'active' : ''}" onclick="setPage(${i + 1})">${i + 1}</div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        // Attach listeners
        document.getElementById('search-input').addEventListener('input', (e) => {
            currentState.searchQuery = e.target.value;
            currentState.page = 1;
            render();
        });
        document.getElementById('status-filter').addEventListener('change', (e) => {
            currentState.filterStatus = e.target.value;
            currentState.page = 1;
            render();
        });
    };

    const renderTableContent = (items, columns) => `
        <table>
            <thead>
                <tr>${columns.map(col => `<th>${col}</th>`).join('')}</tr>
            </thead>
            <tbody>
                ${items.map(item => `
                    <tr>
                        ${Object.values(item).map(val => {
                            if (val === 'completed' || val === 'Active') return `<td><span class="badge badge-success">${val}</span></td>`;
                            if (val === 'pending') return `<td><span class="badge badge-warning">${val}</span></td>`;
                            if (val === 'cancelled' || val === 'Inactive') return `<td><span class="badge badge-danger">${val}</span></td>`;
                            return `<td>${val}</td>`;
                        }).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    const renderSettings = () => {
        contentArea.innerHTML = `
            <div class="card" style="max-width: 600px; background: white; padding: 32px; border-radius: var(--radius-lg); box-shadow: var(--shadow-md);">
                <h3 style="margin-bottom: 24px;">Appearance Settings</h3>
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <div>
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">Global Theme</label>
                        <div style="display: flex; gap: 12px;">
                            <button onclick="setTheme('green')" class="btn-primary" style="background: #00a884;">Green (Default)</button>
                            <button onclick="setTheme('blue')" class="btn-primary" style="background: #3b82f6;">Modern Blue</button>
                        </div>
                    </div>
                    <div style="padding-top: 20px; border-top: 1px solid var(--border-color);">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">Notification Preferences</label>
                        <label style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
                            <input type="checkbox" checked> Email alerts for new orders
                        </label>
                    </div>
                </div>
            </div>
        `;
    };

    // --- GLOBAL HELPERS (Bound to window for easy access in template literals) ---
    window.setPage = (p) => { currentState.page = p; render(); };
    window.setTheme = (t) => {
        document.body.classList.remove('theme-green', 'theme-blue');
        document.body.classList.add(`theme-${t}`);
    };
    window.navigate = navigate;

    // Initial Render
    render();
});
