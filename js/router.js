// Frontend Router
class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.basePath = '/moyano/frontend';
        this.init();
    }

    init() {
        // Define routes
        this.defineRoutes();

        // Handle browser navigation
        window.addEventListener('popstate', (e) => {
            this.handleRoute(e.state?.path || window.location.pathname);
        });

        // Handle initial route
        this.handleRoute(window.location.pathname);

        // Intercept navigation links
        document.addEventListener('click', (e) => {
            if (e.target.matches('a[data-route]')) {
                e.preventDefault();
                this.navigate(e.target.getAttribute('href'));
            }
        });
    }

    defineRoutes() {
        this.routes.set('/', { template: 'index.html', title: 'Inicio - TrámitesFacil' });
        this.routes.set('/index.html', { template: 'index.html', title: 'Inicio - TrámitesFacil' });
        this.routes.set('/login.html', { template: 'login.html', title: 'Login - TrámitesFacil' });
        this.routes.set('/register.html', { template: 'register.html', title: 'Registro - TrámitesFacil' });
        this.routes.set('/dashboard.html', {
            template: 'dashboard.html',
            title: 'Dashboard - TrámitesFacil',
            protected: true
        });
        this.routes.set('/reservar-turno.html', {
            template: 'reservar-turno.html',
            title: 'Reservar Turno - TrámitesFacil',
            protected: true
        });
        this.routes.set('/tramites.html', { template: 'tramites.html', title: 'Trámites - TrámitesFacil' });
    }

    navigate(path) {
        // Update URL
        history.pushState({ path }, '', path);
        this.handleRoute(path);
    }

    async handleRoute(path) {
        const route = this.routes.get(path) || this.routes.get('/');

        if (!route) {
            this.navigate('/404.html');
            return;
        }

        // Check if route is protected
        if (route.protected) {
            const isAuthenticated = await this.checkAuth();
            if (!isAuthenticated) {
                this.navigate('/login.html');
                return;
            }
        }

        // Load page content
        await this.loadPage(route);
    }

    async loadPage(route) {
        try {
            // Show loading
            this.showLoading();

            // Fetch template
            const response = await fetch(`${this.basePath}/${route.template}`);
            if (!response.ok) throw new Error('Page not found');

            const html = await response.text();

            // Update content
            document.getElementById('app').innerHTML = html;

            // Update title
            document.title = route.title;

            // Execute page-specific scripts
            this.executeScripts(route.template);

            // Hide loading
            this.hideLoading();

            // Update active navigation
            this.updateNavigation(route.template);

        } catch (error) {
            console.error('Error loading page:', error);
            this.navigate('/404.html');
        }
    }

    async checkAuth() {
        try {
            const response = await fetch('/moyano/backend/api/auth-status.php');
            const data = await response.json();
            return data.authenticated;
        } catch (error) {
            return false;
        }
    }

    executeScripts(template) {
        // Execute scripts based on page
        switch (template) {
            case 'login.html':
            case 'register.html':
                // Auth scripts are loaded in the template
                break;
            case 'dashboard.html':
                // Initialize dashboard
                if (window.dashboardManager) {
                    window.dashboardManager.init();
                }
                break;
            case 'reservar-turno.html':
                // Initialize reserva
                if (window.reservaManager) {
                    window.reservaManager.init();
                }
                break;
        }
    }

    updateNavigation(template) {
        // Update active state in navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === template) {
                link.classList.add('active');
            }
        });
    }

    showLoading() {
        const spinner = document.createElement('div');
        spinner.id = 'pageLoader';
        spinner.className = 'position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center';
        spinner.style.backgroundColor = 'rgba(255,255,255,0.8)';
        spinner.style.zIndex = '9999';
        spinner.innerHTML = `
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
        `;
        document.body.appendChild(spinner);
    }

    hideLoading() {
        const spinner = document.getElementById('pageLoader');
        if (spinner) {
            spinner.remove();
        }
    }
}

// Initialize Router
document.addEventListener('DOMContentLoaded', () => {
    window.router = new Router();
});