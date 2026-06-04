// LA ELEGANTE APP CONTROLLER

// ----------------------------------------------------
// 1. MOCK DATABASE & STATE MANAGEMENT
// ----------------------------------------------------

const DEFAULT_WORKERS = [
    { id: "W101", name: "Rayhona Ashurova", role: "Bosh chevar", activeTasks: 0, completedTasks: 45, salary: 4500000, status: "Bo'sh" },
    { id: "W102", name: "Dildora Karimova", role: "Usta chevar", activeTasks: 1, completedTasks: 32, salary: 3800000, status: "Band" },
    { id: "W103", name: "Shahlo Nazarova", role: "Tikuvchi yordamchisi", activeTasks: 1, completedTasks: 18, salary: 2500000, status: "Band" },
    { id: "W104", name: "Malika Yusupova", role: "Dizayner-bichuvchi", activeTasks: 0, completedTasks: 28, salary: 4000000, status: "Bo'sh" }
];

const DEFAULT_INVENTORY = [
    { code: "M201", name: "Xon-Adras (Marg'ilon)", type: "Mato", qty: 120, status: "Yaxshi", updated: "2026-06-02" },
    { code: "M202", name: "Ipak Atlas (Ko'k rangli)", type: "Mato", qty: 85, status: "Yaxshi", updated: "2026-06-03" },
    { code: "M203", name: "Qora Royal Baxmal", type: "Mato", qty: 14, status: "Kam qolgan", updated: "2026-06-01" },
    { code: "M204", name: "Oq Shifon (Kelinlar uchun)", type: "Mato", qty: 3, status: "Tugagan", updated: "2026-05-28" },
    { code: "M205", name: "Oltin Simli Tugmalar", type: "Furnitura", qty: 250, status: "Yaxshi", updated: "2026-06-04" },
    { code: "M206", name: "Yashirin Metal Zamoklar (50sm)", type: "Furnitura", qty: 8, status: "Kam qolgan", updated: "2026-06-03" }
];

const DEFAULT_ORDERS = [
    { 
        id: "ORD-9842", 
        clientName: "Rayhona Aliyeva", 
        clientPhone: "+998 90 123 45 67", 
        dressType: "Kechki Ko'ylak", 
        fabricType: "Baxmal", 
        price: 750000, 
        deadline: getFutureDate(7), 
        workerId: "W102", 
        status: "Tikilmoqda",
        color: "Bordo / Qizil",
        urgent: false
    },
    { 
        id: "ORD-9843", 
        clientName: "Shahnoza Karimova", 
        clientPhone: "+998 93 555 22 11", 
        dressType: "Milliy Libos", 
        fabricType: "Adras", 
        price: 500000, 
        deadline: getFutureDate(3), 
        workerId: "W103", 
        status: "Tikilmoqda",
        color: "Tilla / Sariq",
        urgent: false
    },
    { 
        id: "ORD-9844", 
        clientName: "Nigora Sobirova", 
        clientPhone: "+998 94 999 88 77", 
        dressType: "Kelin Ko'ylagi", 
        fabricType: "Shifon", 
        price: 2460000, 
        deadline: getFutureDate(2), 
        workerId: "W101", 
        status: "Tayyor",
        color: "Oq / Kelinlik",
        urgent: true
    },
    { 
        id: "ORD-9845", 
        clientName: "Umida Rahimova", 
        clientPhone: "+998 97 444 33 22", 
        dressType: "Kundalik Ko'ylak", 
        fabricType: "Linen / Zig'ir", 
        price: 200000, 
        deadline: getFutureDate(-2), 
        workerId: "W104", 
        status: "Topshirildi",
        color: "Sapfir Ko'k",
        urgent: false
    }
];

// Helper to get dates relative to today
function getFutureDate(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
}

// Initialise LocalStorage if empty
function initializeDB() {
    if (!localStorage.getItem('elegante_workers')) {
        localStorage.setItem('elegante_workers', JSON.stringify(DEFAULT_WORKERS));
    }
    if (!localStorage.getItem('elegante_inventory')) {
        localStorage.setItem('elegante_inventory', JSON.stringify(DEFAULT_INVENTORY));
    }
    if (!localStorage.getItem('elegante_orders')) {
        localStorage.setItem('elegante_orders', JSON.stringify(DEFAULT_ORDERS));
    }
}

// Database Getters
function getOrders() { return JSON.parse(localStorage.getItem('elegante_orders')); }
function getWorkers() { return JSON.parse(localStorage.getItem('elegante_workers')); }
function getInventory() { return JSON.parse(localStorage.getItem('elegante_inventory')); }

// Database Setters
function saveOrders(data) { localStorage.setItem('elegante_orders', JSON.stringify(data)); }
function saveWorkers(data) { localStorage.setItem('elegante_workers', JSON.stringify(data)); }
function saveInventory(data) { localStorage.setItem('elegante_inventory', JSON.stringify(data)); }

// Initialize
initializeDB();

// ----------------------------------------------------
// 2. TOAST NOTIFICATIONS
// ----------------------------------------------------
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSvg = '';
    if (type === 'success') {
        iconSvg = `<svg class="icon" style="color:#2ecc71" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;
    } else {
        iconSvg = `<svg class="icon" style="color:#e67e22" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>`;
    }

    toast.innerHTML = `
        ${iconSvg}
        <span>${message}</span>
    `;
    container.appendChild(toast);

    // Auto-remove toast
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ----------------------------------------------------
// 3. LANDING PAGE & NAVIGATION LOGIC
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth navigation switching between public site and admin
    const goDashboardBtn = document.getElementById('go-dashboard-btn');
    const logoBtn = document.getElementById('logo-btn');
    const landingView = document.getElementById('landing-page-view');
    const dashboardView = document.getElementById('dashboard-view');
    const header = document.querySelector('.app-header');
    const footer = document.querySelector('footer.app-footer');
    const mobileToggle = document.getElementById('mobile-toggle');
    const mainNav = document.getElementById('main-nav');

    // Menu active highlights
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            if (mainNav.classList.contains('mobile-active')) {
                mainNav.classList.remove('mobile-active');
                mobileToggle.classList.remove('active');
            }
        });
    });

    // Mobile Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        mainNav.classList.toggle('mobile-active');
    });

    // Go to dashboard view
    goDashboardBtn.addEventListener('click', () => {
        // Stop display of landing page layout
        landingView.style.display = 'none';
        header.style.display = 'none';
        footer.style.display = 'none';
        
        // Show dashboard layout with auth screen first
        dashboardView.style.display = 'block';
        document.getElementById('dashboard-auth-screen').style.display = 'flex';
        document.getElementById('dashboard-layout').style.display = 'none';
    });

    // Logo Click returns to landing page
    logoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchToLanding();
    });

    function switchToLanding() {
        dashboardView.style.display = 'none';
        landingView.style.display = 'block';
        header.style.display = 'block';
        footer.style.display = 'block';
        window.scrollTo(0, 0);
    }

    // Auth Form Logic
    const authForm = document.getElementById('auth-form');
    const exitAuthBtn = document.getElementById('exit-auth-btn');

    exitAuthBtn.addEventListener('click', () => {
        switchToLanding();
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pass = document.getElementById('admin-password').value;
        if (pass === 'admin') {
            document.getElementById('dashboard-auth-screen').style.display = 'none';
            document.getElementById('dashboard-layout').style.display = 'grid';
            showToast("Boshqaruv tizimiga muvaffaqiyatli kirdingiz!");
            initDashboard();
        } else {
            showToast("Noto'g'ri parol! Qaytadan urinib ko'ring.", "error");
        }
    });

    // Logout
    const logoutBtn = document.getElementById('logout-admin-btn');
    logoutBtn.addEventListener('click', () => {
        document.getElementById('admin-password').value = '';
        switchToLanding();
        showToast("Tizimdan chiqdingiz.");
    });

    // ----------------------------------------------------
    // 4. INTERACTIVE CUSTOM ORDER FORM (LANDING PAGE)
    // ----------------------------------------------------
    const formSteps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step-indicator');
    const nextBtns = document.querySelectorAll('.next-step-btn');
    const prevBtns = document.querySelectorAll('.prev-step-btn');
    const orderForm = document.getElementById('custom-order-form');
    let currentStep = 1;

    // Pre-select service type if requested from services grid
    const orderTriggers = document.querySelectorAll('.order-trigger');
    orderTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const type = trigger.getAttribute('data-type');
            if (type) {
                document.getElementById('dress-type').value = type;
                updateOrderEstimation();
                updateInteractivePreview();
            }
        });
    });

    // Multi-step navigation
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            showStep(currentStep);
        });
    });

    function showStep(step) {
        formSteps.forEach((s, idx) => {
            s.classList.toggle('active', idx === (step - 1));
        });
        stepIndicators.forEach((ind, idx) => {
            ind.classList.toggle('active', idx === (step - 1));
        });
    }

    function validateStep(step) {
        if (step === 3) return true; // Final step validates on submit
        const currentFormStep = document.getElementById(`form-step-${step}`);
        const inputs = currentFormStep.querySelectorAll('[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value) {
                valid = false;
                input.style.borderColor = 'var(--status-sewing)';
            } else {
                input.style.borderColor = 'var(--border-color)';
            }
        });
        if (!valid) showToast("Iltimos, so'ralgan ma'lumotlarni to'ldiring.", "error");
        return valid;
    }

    // Color picker choice listener
    const colorRadios = document.querySelectorAll('input[name="dress-color"]');
    colorRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            updateInteractivePreview();
        });
    });

    // Live inputs update preview & pricing
    const dressTypeSelect = document.getElementById('dress-type');
    const fabricTypeSelect = document.getElementById('fabric-type');
    const urgentCheck = document.getElementById('order-urgent');

    dressTypeSelect.addEventListener('change', () => {
        updateOrderEstimation();
        updateInteractivePreview();
    });
    fabricTypeSelect.addEventListener('change', () => {
        updateOrderEstimation();
        updateInteractivePreview();
    });
    urgentCheck.addEventListener('change', updateOrderEstimation);

    function updateOrderEstimation() {
        const type = dressTypeSelect.value;
        const fabric = fabricTypeSelect.value;
        const urgent = urgentCheck.checked;

        let basePrice = 600000; // default Kechki Ko'ylak
        if (type === 'Milliy Libos') basePrice = 400000;
        else if (type === 'Kelin Ko\'ylagi') basePrice = 2000000;
        else if (type === 'Kundalik Ko\'ylak') basePrice = 200000;

        let fabricMarkup = 0;
        if (fabric === 'Adras') fabricMarkup = 100000;
        else if (fabric === 'Baxmal') fabricMarkup = 150000;
        else if (fabric === 'Atlas') fabricMarkup = 80000;
        else if (fabric === 'Shifon') fabricMarkup = 50000;

        let total = basePrice + fabricMarkup;
        if (urgent) {
            total = Math.round(total * 1.2);
        }

        document.getElementById('estimated-price-val').innerText = formatCurrency(total);
    }

    // Set Default date for deadline (10 days from now)
    const deadlineInput = document.getElementById('order-deadline');
    if (deadlineInput) {
        deadlineInput.value = getFutureDate(10);
    }

    function updateInteractivePreview() {
        const type = dressTypeSelect.value;
        const fabric = fabricTypeSelect.value;
        const checkedColorRadio = document.querySelector('input[name="dress-color"]:checked');
        const colorLabel = checkedColorRadio ? checkedColorRadio.value : "Oltin";
        
        // Update tags
        document.getElementById('preview-type-badge').innerText = type;
        document.getElementById('preview-fabric-badge').innerText = fabric;

        // Visual mapping
        const bodyPreview = document.getElementById('preview-body');
        const skirtPreview = document.getElementById('preview-skirt');

        // Color mapping
        let cssColor = '#D4AF37'; // gold
        if (colorLabel === 'Bordo / Qizil') cssColor = '#722F37';
        else if (colorLabel === 'Sapfir Ko\'k') cssColor = '#0F52BA';
        else if (colorLabel === 'Zumrad Yashil') cssColor = '#177245';
        else if (colorLabel === 'Oq / Kelinlik') cssColor = '#f5f6fa';
        else if (colorLabel === 'Klassik Qora') cssColor = '#1e1e1e';

        bodyPreview.style.backgroundColor = cssColor;
        skirtPreview.style.backgroundColor = cssColor;

        // Shape/structure mapping
        if (type === 'Kelin Ko'ylagi') {
            skirtPreview.style.clipPath = 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)';
            skirtPreview.style.borderRadius = '5px 5px 60px 60px';
            skirtPreview.style.height = '140px';
        } else if (type === 'Kundalik Ko'ylak') {
            skirtPreview.style.clipPath = 'polygon(25% 0%, 75% 0%, 85% 100%, 15% 100%)';
            skirtPreview.style.borderRadius = '5px';
            skirtPreview.style.height = '90px';
        } else { // Kechki or Milliy
            skirtPreview.style.clipPath = 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)';
            skirtPreview.style.borderRadius = '5px 5px 40px 40px';
            skirtPreview.style.height = '120px';
        }
    }

    // Submit Custom Order
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('client-name').value;
        const phone = document.getElementById('client-phone').value;
        const type = dressTypeSelect.value;
        const fabric = fabricTypeSelect.value;
        const color = document.querySelector('input[name="dress-color"]:checked').value;
        const deadline = document.getElementById('order-deadline').value;
        const urgent = urgentCheck.checked;

        // Calculate Price
        let basePrice = 600000;
        if (type === 'Milliy Libos') basePrice = 400000;
        else if (type === 'Kelin Ko\'ylagi') basePrice = 2000000;
        else if (type === 'Kundalik Ko\'ylak') basePrice = 200000;

        let fabricMarkup = 0;
        if (fabric === 'Adras') fabricMarkup = 100000;
        else if (fabric === 'Baxmal') fabricMarkup = 150000;
        else if (fabric === 'Atlas') fabricMarkup = 80000;
        else if (fabric === 'Shifon') fabricMarkup = 50000;

        let price = basePrice + fabricMarkup;
        if (urgent) price = Math.round(price * 1.2);

        // Assign to a free worker if possible
        const workers = getWorkers();
        let assignedWorker = workers.find(w => w.status === 'Bo\'sh') || workers[0];

        // Create Order Object
        const newOrder = {
            id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
            clientName: name,
            clientPhone: phone,
            dressType: type,
            fabricType: fabric,
            price: price,
            deadline: deadline,
            workerId: assignedWorker.id,
            status: "Kutilmoqda",
            color: color,
            urgent: urgent
        };

        // Save
        const orders = getOrders();
        orders.unshift(newOrder);
        saveOrders(orders);

        // Update worker load
        assignedWorker.activeTasks += 1;
        assignedWorker.status = 'Band';
        saveWorkers(workers);

        // Success Feedback
        showToast("Buyurtmangiz muvaffaqiyatli yuborildi! Tez orada bog'lanamiz.");
        orderForm.reset();
        currentStep = 1;
        showStep(1);
        switchToLanding();
    });

    // Contact Form submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Xabaringiz qabul qilindi. Tez orada javob qaytaramiz!");
        contactForm.reset();
    });

    // Initialize public preview state
    updateOrderEstimation();
    updateInteractivePreview();

    // ----------------------------------------------------
    // 5. PORTFOLIO FILTER LOGIC
    // ----------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

// Helper format currencies
function formatCurrency(val) {
    return new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', maximumFractionDigits: 0 }).format(val);
}


// ----------------------------------------------------
// 6. MANAGER DASHBOARD MODULE
// ----------------------------------------------------
let activeTab = 'db-overview';

function initDashboard() {
    // Setup Sidebar Nav listeners
    const sbLinks = document.querySelectorAll('.sb-link');
    sbLinks.forEach(link => {
        link.addEventListener('click', () => {
            sbLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            const targetTab = link.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });

    // Load dynamic data into dashboard panels
    renderOverview();
    renderOrders();
    renderWorkers();
    renderInventory();
    populateWorkerSelects();

    // Listeners for adding items in modals
    setupDashboardModals();
}

function switchTab(tabId) {
    activeTab = tabId;
    
    // Toggle active classes on sections
    const dbSections = document.querySelectorAll('.db-section');
    dbSections.forEach(sec => {
        sec.classList.toggle('active', sec.id === tabId);
    });

    // Set page header title
    const titles = {
        'db-overview': 'Umumiy Holat',
        'db-orders': 'Buyurtmalar Ro\'yxati',
        'db-workers': 'Chevarlar & Ishchilar',
        'db-inventory': 'Omborxona (Materiallar)'
    };
    document.getElementById('db-section-title').innerText = titles[tabId] || 'Panel';

    // Rerender active view
    if (tabId === 'db-overview') renderOverview();
    else if (tabId === 'db-orders') renderOrders();
    else if (tabId === 'db-workers') renderWorkers();
    else if (tabId === 'db-inventory') renderInventory();
}

// Render Overview Statistics
function renderOverview() {
    const orders = getOrders();
    const workers = getWorkers();
    const inventory = getInventory();

    // Total Earnings from delivered (Topshirildi) orders
    const totalRevenue = orders
        .filter(o => o.status === 'Topshirildi')
        .reduce((sum, o) => sum + o.price, 0);
    document.getElementById('stat-total-revenue').innerText = formatCurrency(totalRevenue);

    // Active orders (anything not Delivered)
    const activeOrdersCount = orders.filter(o => o.status !== 'Topshirildi').length;
    document.getElementById('stat-active-orders').innerText = `${activeOrdersCount} ta`;

    // Active Workers
    document.getElementById('stat-total-workers').innerText = `${workers.length} nafar`;

    // Materials alert
    const lowMaterialsCount = inventory.filter(i => i.status === 'Kam qolgan' || i.status === 'Tugagan').length;
    document.getElementById('stat-low-materials').innerText = `${lowMaterialsCount} tur`;

    // Render Recent Orders List
    const recentContainer = document.getElementById('recent-orders-list');
    recentContainer.innerHTML = '';
    const recentOrders = orders.slice(0, 4); // top 4 recent

    if (recentOrders.length === 0) {
        recentContainer.innerHTML = `<p style="padding: 20px; text-align: center;">Yaqin orada buyurtmalar yo'q.</p>`;
    } else {
        recentOrders.forEach(o => {
            const statusClass = getStatusClass(o.status);
            const item = document.createElement('div');
            item.className = 'recent-order-item';
            item.innerHTML = `
                <div class="ro-info">
                    <h4>${o.clientName}</h4>
                    <span>${o.dressType} - ${o.fabricType}</span>
                </div>
                <div class="ro-price-status">
                    <span class="ro-price">${formatCurrency(o.price)}</span>
                    <span class="badge ${statusClass}">${o.status}</span>
                </div>
            `;
            recentContainer.appendChild(item);
        });
    }

    // Render SVG Production Chart
    renderSVGChart(orders);
}

// Generate a premium SVG analytics chart
function renderSVGChart(orders) {
    const chart = document.getElementById('production-chart');
    chart.innerHTML = '';

    // Let's create dummy production numbers for last 6 weeks
    // We will base it on completed orders or custom production values
    const dataPoints = [2, 5, 8, 4, 9, 12]; // completed items per week
    const weeks = ["1-hafta", "2-hafta", "3-hafta", "4-hafta", "5-hafta", "O'tgan hafta"];

    const width = 500;
    const height = 200;
    const padding = 30;

    // Calculate dynamic paths
    const maxVal = Math.max(...dataPoints) + 2;
    const points = dataPoints.map((val, idx) => {
        const x = padding + (idx * (width - padding * 2) / (dataPoints.length - 1));
        const y = height - padding - (val * (height - padding * 2) / maxVal);
        return { x, y, val };
    });

    // Create Grid Lines (horizontal)
    const gridCount = 4;
    for (let i = 0; i <= gridCount; i++) {
        const y = padding + (i * (height - padding * 2) / gridCount);
        const val = Math.round(maxVal - (i * maxVal / gridCount));
        
        // Grid Line
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", padding);
        line.setAttribute("y1", y);
        line.setAttribute("x2", width - padding);
        line.setAttribute("y2", y);
        line.setAttribute("stroke", "rgba(255,255,255,0.05)");
        line.setAttribute("stroke-width", "1");
        chart.appendChild(line);

        // Grid Y-label
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", padding - 5);
        text.setAttribute("y", y + 4);
        text.setAttribute("fill", "var(--text-muted)");
        text.setAttribute("font-size", "9");
        text.setAttribute("text-anchor", "end");
        text.textContent = val;
        chart.appendChild(text);
    }

    // Create Path String for chart line
    let pathString = `M ${points[0].x} ${points[0].y}`;
    let fillString = `M ${points[0].x} ${height - padding} L ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
        // Curve lines
        const cpX1 = points[i-1].x + (points[i].x - points[i-1].x)/2;
        const cpY1 = points[i-1].y;
        const cpX2 = points[i-1].x + (points[i].x - points[i-1].x)/2;
        const cpY2 = points[i].y;
        pathString += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
        fillString += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
    }
    
    fillString += ` L ${points[points.length-1].x} ${height - padding} Z`;

    // Add Area Gradient under Line
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    const grad = document.createElementNS("http://www.w3.org/2000/svg", "linearGradient");
    grad.setAttribute("id", "chartGrad");
    grad.setAttribute("x1", "0");
    grad.setAttribute("y1", "0");
    grad.setAttribute("x2", "0");
    grad.setAttribute("y2", "1");
    grad.innerHTML = `
        <stop offset="0%" stop-color="var(--accent-gold)" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="var(--accent-gold)" stop-opacity="0"/>
    `;
    defs.appendChild(grad);
    chart.appendChild(defs);

    const fillPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    fillPath.setAttribute("d", fillString);
    fillPath.setAttribute("fill", "url(#chartGrad)");
    chart.appendChild(fillPath);

    // Add Main Line Path
    const linePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    linePath.setAttribute("d", pathString);
    linePath.setAttribute("fill", "none");
    linePath.setAttribute("stroke", "var(--accent-gold)");
    linePath.setAttribute("stroke-width", "2.5");
    linePath.setAttribute("stroke-linecap", "round");
    chart.appendChild(linePath);

    // Add Nodes (Points) and labels
    points.forEach((p, idx) => {
        // Dot
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", p.x);
        circle.setAttribute("cy", p.y);
        circle.setAttribute("r", "4");
        circle.setAttribute("fill", "var(--bg-deep)");
        circle.setAttribute("stroke", "var(--accent-gold)");
        circle.setAttribute("stroke-width", "2");
        chart.appendChild(circle);

        // Tooltip Text showing value on hover
        const textVal = document.createElementNS("http://www.w3.org/2000/svg", "text");
        textVal.setAttribute("x", p.x);
        textVal.setAttribute("y", p.y - 10);
        textVal.setAttribute("fill", "var(--text-main)");
        textVal.setAttribute("font-size", "9");
        textVal.setAttribute("font-weight", "bold");
        textVal.setAttribute("text-anchor", "middle");
        textVal.textContent = `${p.val} ta`;
        chart.appendChild(textVal);

        // Week Label
        const textLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
        textLabel.setAttribute("x", p.x);
        textLabel.setAttribute("y", height - padding + 15);
        textLabel.setAttribute("fill", "var(--text-muted)");
        textLabel.setAttribute("font-size", "9");
        textLabel.setAttribute("text-anchor", "middle");
        textLabel.textContent = weeks[idx];
        chart.appendChild(textLabel);
    });
}

function getStatusClass(status) {
    if (status === 'Kutilmoqda') return 'badge-pending';
    if (status === 'Tikilmoqda') return 'badge-sewing';
    if (status === 'Tayyor') return 'badge-ready';
    if (status === 'Topshirildi') return 'badge-delivered';
    return '';
}

// ----------------------------------------------------
// 7. DASHBOARD PANELS RENDERING
// ----------------------------------------------------

// Render Orders Tab
function renderOrders() {
    const orders = getOrders();
    const workers = getWorkers();
    const tbody = document.getElementById('orders-table-body');
    const searchVal = document.getElementById('order-search').value.toLowerCase();
    const filterStatus = document.getElementById('order-status-filter').value;

    tbody.innerHTML = '';

    const filtered = orders.filter(o => {
        const matchesSearch = o.clientName.toLowerCase().includes(searchVal) || o.clientPhone.includes(searchVal);
        const matchesStatus = filterStatus === 'all' || o.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 30px;">Buyurtmalar topilmadi.</td></tr>`;
        return;
    }

    filtered.forEach(o => {
        const workerName = workers.find(w => w.id === o.workerId)?.name || "Noma'lum";
        const statusBadge = getStatusClass(o.status);

        const tr = document.createElement('tr');
        if (o.urgent) tr.style.borderLeft = "3px solid var(--accent-gold)";
        tr.innerHTML = `
            <td><strong>${o.id}</strong> ${o.urgent ? '<span style="color:var(--accent-gold);font-size:10px;">★ Tez</span>' : ''}</td>
            <td>
                <div style="font-weight:600">${o.clientName}</div>
                <div style="font-size:11px;color:var(--text-muted)">${o.clientPhone}</div>
            </td>
            <td>${o.dressType} <span style="font-size:11px;color:var(--text-muted)">(${o.fabricType})</span></td>
            <td>${o.deadline}</td>
            <td><strong>${formatCurrency(o.price)}</strong></td>
            <td>${workerName}</td>
            <td><span class="badge ${statusBadge}">${o.status}</span></td>
            <td class="td-actions">
                <button class="btn-icon" onclick="quickToggleStatus('${o.id}')" title="Holatni o'zgartirish">
                    <svg viewBox="0 0 24 24"><path d="M19 8l-1.41-1.41-5.59 5.59-5.59-5.59-1.41 1.41 7 7z"/></svg>
                </button>
                <button class="btn-icon" onclick="editOrderModal('${o.id}')" title="Tahrirlash">
                    <svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteOrder('${o.id}')" title="O'chirish">
                    <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Filter listeners
document.getElementById('order-search').addEventListener('input', renderOrders);
document.getElementById('order-status-filter').addEventListener('change', renderOrders);

// Quick status rotator
window.quickToggleStatus = function(orderId) {
    const orders = getOrders();
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const states = ["Kutilmoqda", "Tikilmoqda", "Tayyor", "Topshirildi"];
    const currIdx = states.indexOf(order.status);
    const nextIdx = (currIdx + 1) % states.length;
    order.status = states[nextIdx];

    // Sync Worker status
    const workers = getWorkers();
    const worker = workers.find(w => w.id === order.workerId);
    
    if (order.status === 'Topshirildi') {
        if (worker) {
            worker.activeTasks = Math.max(0, worker.activeTasks - 1);
            worker.completedTasks += 1;
            if (worker.activeTasks === 0) worker.status = "Bo'sh";
        }
    } else if (order.status === 'Tikilmoqda') {
        if (worker) {
            worker.status = "Band";
        }
    }

    saveWorkers(workers);
    saveOrders(orders);
    
    renderOrders();
    renderWorkers();
    showToast(`Buyurtma holati "${order.status}" qilib belgilandi.`);
};

// Render Workers Tab
function renderWorkers() {
    const workers = getWorkers();
    const orders = getOrders();
    const tbody = document.getElementById('workers-table-body');
    
    tbody.innerHTML = '';

    workers.forEach(w => {
        // Re-calculate tasks workload dynamically from active DB
        const activeCount = orders.filter(o => o.workerId === w.id && o.status !== 'Topshirildi').length;
        const completedCount = w.completedTasks; // Incremented on completion

        // Auto update worker bandligi
        w.activeTasks = activeCount;
        w.status = activeCount > 0 ? "Band" : "Bo'sh";

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${w.id}</strong></td>
            <td><div style="font-weight:600">${w.name}</div></td>
            <td>${w.role}</td>
            <td><span style="font-weight:bold">${w.activeTasks} ta active</span></td>
            <td>${completedCount} ta</td>
            <td><strong>${formatCurrency(w.salary)}</strong></td>
            <td><span class="badge ${w.status === "Bo'sh" ? 'badge-ready' : 'badge-sewing'}">${w.status}</span></td>
            <td class="td-actions">
                <button class="btn-icon btn-delete" onclick="deleteWorker('${w.id}')" title="Bo'shatish">
                    <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render Inventory Tab
function renderInventory() {
    const inventory = getInventory();
    const tbody = document.getElementById('inventory-table-body');
    
    tbody.innerHTML = '';

    inventory.forEach(item => {
        // Auto alert rules
        let statusBadge = 'badge-ready';
        if (item.qty === 0) {
            item.status = "Tugagan";
            statusBadge = 'badge-pending'; // red/orange
        } else if (item.qty <= 15) {
            item.status = "Kam qolgan";
            statusBadge = 'badge-sewing';
        } else {
            item.status = "Yaxshi";
            statusBadge = 'badge-ready';
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${item.code}</strong></td>
            <td><div style="font-weight:600">${item.name}</div></td>
            <td>${item.type}</td>
            <td>
                <span style="font-weight:700;margin-right:10px;">${item.qty}</span> 
                <span style="font-size:11px;color:var(--text-muted)">${item.type === 'Mato' ? 'metr' : item.type === 'Furnitura' ? 'dona' : 'g\'altak'}</span>
            </td>
            <td><span class="badge ${statusBadge}">${item.status}</span></td>
            <td>${item.updated}</td>
            <td class="td-actions">
                <button class="btn-icon" onclick="adjustStockPrompt('${item.code}', 10)" title="+10 qo'shish">
                    <svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
                </button>
                <button class="btn-icon btn-delete" onclick="adjustStockPrompt('${item.code}', -10)" title="-10 kamaytirish">
                    <svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z"/></svg>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteMaterial('${item.code}')" title="O'chirish">
                    <svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Adjust inventory stock helper
window.adjustStockPrompt = function(code, change) {
    const inventory = getInventory();
    const item = inventory.find(i => i.code === code);
    if (!item) return;

    item.qty = Math.max(0, item.qty + change);
    item.updated = new Date().toISOString().split('T')[0];
    
    saveInventory(inventory);
    renderInventory();
    showToast(`"${item.name}" miqdori yangilandi.`);
};

// ----------------------------------------------------
// 8. CRUD DB MODALS & ACTIONS
// ----------------------------------------------------

// Populate list of staff workers in selects
function populateWorkerSelects() {
    const workers = getWorkers();
    const select = document.getElementById('db-assigned-worker');
    if (!select) return;

    select.innerHTML = '';
    workers.forEach(w => {
        const option = document.createElement('option');
        option.value = w.id;
        option.innerText = `${w.name} (${w.role})`;
        select.appendChild(option);
    });
}

// Setup Modal Popups
function setupDashboardModals() {
    const orderModal = document.getElementById('order-modal');
    const workerModal = document.getElementById('worker-modal');
    const materialModal = document.getElementById('material-modal');

    // Trigger buttons
    document.getElementById('add-order-btn-modal').addEventListener('click', () => {
        document.getElementById('order-modal-title').innerText = "Yangi Buyurtma Qo'shish";
        document.getElementById('db-order-form').reset();
        document.getElementById('edit-order-id').value = '';
        orderModal.classList.add('active');
    });

    document.getElementById('add-worker-btn-modal').addEventListener('click', () => {
        document.getElementById('db-worker-form').reset();
        workerModal.classList.add('active');
    });

    document.getElementById('add-material-btn-modal').addEventListener('click', () => {
        document.getElementById('db-material-form').reset();
        materialModal.classList.add('active');
    });

    // Close buttons
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            orderModal.classList.remove('active');
            workerModal.classList.remove('active');
            materialModal.classList.remove('active');
        });
    });

    // Submissions
    // 1. ORDER CRUD FORM
    document.getElementById('db-order-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const orders = getOrders();
        const editId = document.getElementById('edit-order-id').value;

        const name = document.getElementById('db-client-name').value;
        const phone = document.getElementById('db-client-phone').value;
        const type = document.getElementById('db-dress-type').value;
        const fabric = document.getElementById('db-fabric-type').value;
        const price = parseFloat(document.getElementById('db-order-price').value);
        const deadline = document.getElementById('db-order-deadline').value;
        const workerId = document.getElementById('db-assigned-worker').value;
        const status = document.getElementById('db-order-status').value;

        if (editId) {
            // Edit mode
            const o = orders.find(ord => ord.id === editId);
            if (o) {
                o.clientName = name;
                o.clientPhone = phone;
                o.dressType = type;
                o.fabricType = fabric;
                o.price = price;
                o.deadline = deadline;
                o.workerId = workerId;
                o.status = status;
            }
            showToast("Buyurtma yangilandi!");
        } else {
            // New mode
            const newOrd = {
                id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
                clientName: name,
                clientPhone: phone,
                dressType: type,
                fabricType: fabric,
                price: price,
                deadline: deadline,
                workerId: workerId,
                status: status,
                urgent: false
            };
            orders.unshift(newOrd);
            showToast("Yangi buyurtma qo'shildi!");
        }

        saveOrders(orders);
        renderOrders();
        orderModal.classList.remove('active');
    });

    // 2. WORKER ADD FORM
    document.getElementById('db-worker-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const workers = getWorkers();
        
        const name = document.getElementById('db-worker-name').value;
        const role = document.getElementById('db-worker-role').value;
        const salary = parseFloat(document.getElementById('db-worker-salary').value);

        const newWorker = {
            id: `W${100 + workers.length + 1}`,
            name: name,
            role: role,
            activeTasks: 0,
            completedTasks: 0,
            salary: salary,
            status: "Bo'sh"
        };

        workers.push(newWorker);
        saveWorkers(workers);
        renderWorkers();
        populateWorkerSelects();
        showToast("Yangi chevar qo'shildi!");
        workerModal.classList.remove('active');
    });

    // 3. MATERIAL ADD FORM
    document.getElementById('db-material-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inventory = getInventory();

        const name = document.getElementById('db-material-name').value;
        const type = document.getElementById('db-material-type').value;
        const qty = parseFloat(document.getElementById('db-material-qty').value);

        const newMat = {
            code: `M${200 + inventory.length + 1}`,
            name: name,
            type: type,
            qty: qty,
            status: qty > 15 ? "Yaxshi" : qty > 0 ? "Kam qolgan" : "Tugagan",
            updated: new Date().toISOString().split('T')[0]
        };

        inventory.push(newMat);
        saveInventory(inventory);
        renderInventory();
        showToast("Material ro'yxatga qo'shildi!");
        materialModal.classList.remove('active');
    });
}

// Edit Order loader
window.editOrderModal = function(orderId) {
    const orders = getOrders();
    const o = orders.find(ord => ord.id === orderId);
    if (!o) return;

    document.getElementById('order-modal-title').innerText = "Buyurtmani Tahrirlash";
    document.getElementById('edit-order-id').value = o.id;

    document.getElementById('db-client-name').value = o.clientName;
    document.getElementById('db-client-phone').value = o.clientPhone;
    document.getElementById('db-dress-type').value = o.dressType;
    document.getElementById('db-fabric-type').value = o.fabricType;
    document.getElementById('db-order-price').value = o.price;
    document.getElementById('db-order-deadline').value = o.deadline;
    document.getElementById('db-assigned-worker').value = o.workerId;
    document.getElementById('db-order-status').value = o.status;

    document.getElementById('order-modal').classList.add('active');
};

// Delete operations
window.deleteOrder = function(orderId) {
    if (confirm("Ushbu buyurtmani o'chirib yubormoqchimisiz?")) {
        let orders = getOrders();
        orders = orders.filter(o => o.id !== orderId);
        saveOrders(orders);
        renderOrders();
        showToast("Buyurtma o'chirildi.", "error");
    }
};

window.deleteWorker = function(workerId) {
    if (confirm("Ushbu chevarni ishchilar ro'yxatidan o'chirmoqchimisiz?")) {
        let workers = getWorkers();
        workers = workers.filter(w => w.id !== workerId);
        saveWorkers(workers);
        renderWorkers();
        populateWorkerSelects();
        showToast("Ishchi o'chirildi.", "error");
    }
};

window.deleteMaterial = function(code) {
    if (confirm("Ushbu materialni ombordan o'chirmoqchimisiz?")) {
        let inventory = getInventory();
        inventory = inventory.filter(i => i.code !== code);
        saveInventory(inventory);
        renderInventory();
        showToast("Material o'chirildi.", "error");
    }
};
