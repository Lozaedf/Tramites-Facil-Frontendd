// Frontend Router con URLs Amigables
class FrontendRouter {
    constructor() {
        this.routes = new Map();
        this.currentPath = window.location.pathname;
        this.basePath = '/moyano/frontend';
        this.init();
    }

    init() {
        // Definir rutas con URLs amigables
        this.defineRoutes();

        // Manejar navegación del navegador
        window.addEventListener('popstate', (e) => {
            this.handleRoute(e.state?.path || window.location.pathname);
        });

        // Manejar ruta inicial
        this.handleRoute(window.location.pathname);

        // Interceptar enlaces internos
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && this.isInternalLink(link)) {
                e.preventDefault();
                const href = link.getAttribute('href');
                this.navigate(href);
            }
        });
    }

    defineRoutes() {
        // Rutas principales
        this.routes.set('/', { template: 'home', title: 'Inicio - TrámitesFacil' });
        this.routes.set('/index.html', { template: 'home', title: 'Inicio - TrámitesFacil' });
        this.routes.set('/moyano/', { template: 'home', title: 'Inicio - TrámitesFacil' });
        this.routes.set('/moyano/index.html', { template: 'home', title: 'Inicio - TrámitesFacil' });
        this.routes.set('/demo', { template: 'demo', title: 'Demo - TrámitesFacil' });

        // Rutas de autenticación
        this.routes.set('/register', { template: 'register', title: 'Registro - TrámitesFacil' });
        this.routes.set('/moyano/register', { template: 'register', title: 'Registro - TrámitesFacil' });
        this.routes.set('/register.html', { template: 'register', title: 'Registro - TrámitesFacil' });
        this.routes.set('/moyano/register.html', { template: 'register', title: 'Registro - TrámitesFacil' });

        this.routes.set('/login', { template: 'login', title: 'Login - TrámitesFacil' });
        this.routes.set('/moyano/login', { template: 'login', title: 'Login - TrámitesFacil' });
        this.routes.set('/login.html', { template: 'login', title: 'Login - TrámitesFacil' });
        this.routes.set('/moyano/login.html', { template: 'login', title: 'Login - TrámitesFacil' });

        // Rutas públicas (sin protección)
        this.routes.set('/dashboard', { template: 'dashboard', title: 'Dashboard - TrámitesFacil' });
        this.routes.set('/moyano/dashboard', { template: 'dashboard', title: 'Dashboard - TrámitesFacil' });
        this.routes.set('/dashboard.html', { template: 'dashboard', title: 'Dashboard - TrámitesFacil' });
        this.routes.set('/moyano/dashboard.html', { template: 'dashboard', title: 'Dashboard - TrámitesFacil' });

        this.routes.set('/reservar-turno', { template: 'reservar-turno', title: 'Reservar Turno - TrámitesFacil', protected: true });
        this.routes.set('/moyano/reservar-turno', { template: 'reservar-turno', title: 'Reservar Turno - TrámitesFacil', protected: true });
        this.routes.set('/reservar-turno.html', { template: 'reservar-turno', title: 'Reservar Turno - TrámitesFacil', protected: true });
        this.routes.set('/moyano/reservar-turno.html', { template: 'reservar-turno', title: 'Reservar Turno - TrámitesFacil', protected: true });

        // Sistema de Trámites
        this.routes.set('/tramites', { template: 'tramites', title: 'Trámites - TrámitesFacil' });
        this.routes.set('/moyano/tramites', { template: 'tramites', title: 'Trámites - TrámitesFacil' });
        this.routes.set('/tramites.html', { template: 'tramites', title: 'Trámites - TrámitesFacil' });
        this.routes.set('/moyano/tramites.html', { template: 'tramites', title: 'Trámites - TrámitesFacil' });

        // Sistema de Oficinas
        this.routes.set('/oficinas', { template: 'oficinas', title: 'Oficinas - TrámitesFacil' });
        this.routes.set('/moyano/oficinas', { template: 'oficinas', title: 'Oficinas - TrámitesFacil' });
        this.routes.set('/oficinas.html', { template: 'oficinas', title: 'Oficinas - TrámitesFacil' });
        this.routes.set('/moyano/oficinas.html', { template: 'oficinas', title: 'Oficinas - TrámitesFacil' });

        // Sistema de Citas
        this.routes.set('/citas', { template: 'citas', title: 'Citas - TrámitesFacil' });
        this.routes.set('/moyano/citas', { template: 'citas', title: 'Citas - TrámitesFacil' });
        this.routes.set('/citas.html', { template: 'citas', title: 'Citas - TrámitesFacil' });
        this.routes.set('/moyano/citas.html', { template: 'citas', title: 'Citas - TrámitesFacil' });

        // Mis Citas
        this.routes.set('/mis-citas', { template: 'mis-citas', title: 'Mis Citas - TrámitesFacil', protected: true });
        this.routes.set('/moyano/mis-citas', { template: 'mis-citas', title: 'Mis Citas - TrámitesFacil', protected: true });
        this.routes.set('/mis-citas.html', { template: 'mis-citas', title: 'Mis Citas - TrámitesFacil', protected: true });
        this.routes.set('/moyano/mis-citas.html', { template: 'mis-citas', title: 'Mis Citas - TrámitesFacil', protected: true });

        // Seguimiento de Trámites
        this.routes.set('/seguimiento', { template: 'seguimiento', title: 'Seguimiento - TrámitesFacil', protected: true });
        this.routes.set('/moyano/seguimiento', { template: 'seguimiento', title: 'Seguimiento - TrámitesFacil', protected: true });
        this.routes.set('/seguimiento.html', { template: 'seguimiento', title: 'Seguimiento - TrámitesFacil', protected: true });
        this.routes.set('/moyano/seguimiento.html', { template: 'seguimiento', title: 'Seguimiento - TrámitesFacil', protected: true });
    }

    isInternalLink(link) {
        const href = link.getAttribute('href');
        return href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto');
    }

    navigate(path) {
        // Normalizar la ruta
        if (path.startsWith('/moyano')) {
            path = path.replace('/moyano', '') || '/';
        } else if (!path.startsWith('/')) {
            path = '/' + path;
        }

        // Actualizar URL sin recargar
        const fullPath = '/moyano' + (path === '/' ? '' : path);
        history.pushState({ path }, '', fullPath);
        this.handleRoute(fullPath);
    }

    async handleRoute(path) {
        // Normalizar la ruta para buscarla
        const normalizedPath = path.replace('/moyano', '') || '/';
        const route = this.routes.get(normalizedPath) || this.routes.get('/');

        if (!route) {
            this.loadPage('404');
            return;
        }

        // Verificar si es ruta protegida
        if (route.protected) {
            const isAuthenticated = await this.checkAuth();
            if (!isAuthenticated) {
                this.navigate('/login?redirect=' + encodeURIComponent(normalizedPath));
                return;
            }
        }

        // Cargar la página
        this.loadPage(route.template);
        document.title = route.title;

        // Actualizar navegación activa
        this.updateActiveNavigation(normalizedPath);
    }

    async checkAuth() {
        // Verificar si hay usuario en localStorage
        return localStorage.getItem('currentUser') !== null;
    }

    loadPage(templateName) {
        const app = document.getElementById('app');

        // Agregar clase de salida para animación
        app.classList.add('page-transition-leave');

        setTimeout(() => {
            // Cambiar contenido
            switch (templateName) {
                case 'home':
                    app.innerHTML = this.getHomeTemplate();
                    this.animateElements('.hero-section, .service-card, .stats-card');
                    break;
                case 'login':
                    app.innerHTML = this.getLoginTemplate();
                    this.initLogin();
                    this.animateElements('.card');
                    break;
                case 'register':
                    app.innerHTML = this.getRegisterTemplate();
                    this.initRegister();
                    this.animateElements('.card');
                    break;
                case 'dashboard':
                    app.innerHTML = this.getDashboardTemplate();
                    this.initDashboard();
                    this.animateElements('.navbar, .card, .col-md-3');
                    break;
                case 'reservar-turno':
                    app.innerHTML = this.getReservarTemplate();
                    this.initReservar();
                    this.animateElements('.card');
                    break;
                case 'tramites':
                    app.innerHTML = await this.getTramitesTemplate();
                    this.animateElements('.card');
                    break;
                case 'oficinas':
                    app.innerHTML = await this.getOficinasTemplate();
                    this.animateElements('.card');
                    break;
                case 'citas':
                    app.innerHTML = await this.getCitasTemplate();
                    this.animateElements('.card');
                    break;
                case 'login-backend':
                    app.innerHTML = this.getLoginBackendTemplate();
                    this.animateElements('.card, .register-container, .stat-box');
                    break;
                case 'register-backend':
                    app.innerHTML = this.getRegisterBackendTemplate();
                    this.animateElements('.card, .register-container, .stat-box');
                    break;
                case 'dashboard-backend':
                    app.innerHTML = this.getDashboardBackendTemplate();
                    this.animateElements('.navbar, .card, .table-responsive');
                    break;
                case 'reservar-turno':
                    app.innerHTML = this.getReservarTurnoTemplate();
                    this.animateElements('.card, .breadcrumb, .table, .btn');
                    break;
                case 'mis-turnos':
                    app.innerHTML = this.getMisTurnosTemplate();
                    this.animateElements('.card, .table-responsive');
                    break;
                case 'mis-citas':
                    app.innerHTML = await this.getMisCitasTemplate();
                    this.animateElements('.card');
                    break;
                case 'seguimiento':
                    app.innerHTML = await this.getSeguimientoTemplate();
                    this.animateElements('.card');
                    break;
                case '404':
                    app.innerHTML = this.get404Template();
                    this.animateElements('.container > div');
                    break;
                default:
                    app.innerHTML = this.get404Template();
                    this.animateElements('.container > div');
            }

            // Remover clase de salida y agregar clase de entrada
            app.classList.remove('page-transition-leave');
            app.classList.add('page-transition-enter');

            // Remover clase de entrada después de la animación
            setTimeout(() => {
                app.classList.remove('page-transition-enter');
            }, 500);
        }, 300);
    }

    getHomeTemplate() {
        return `
            <!-- Header Moderno -->
            <header class="main-header">
                <nav class="navbar navbar-expand-lg navbar-dark">
                    <div class="container">
                        <a class="navbar-brand" href="/moyano/">
                            <i class="fas fa-building-columns me-2"></i>
                            <span class="brand-text">Trámites<span class="highlight">Facil</span></span>
                        </a>
                        <div class="navbar-nav ms-auto">
                            <a class="nav-link" href="/moyano/login">
                                <i class="fas fa-sign-in-alt"></i>
                                <span>Iniciar Sesión</span>
                            </a>
                            <a class="nav-link" href="/moyano/register">
                                <i class="fas fa-user-plus"></i>
                                <span>Registrarse</span>
                            </a>
                        </div>
                    </div>
                </nav>
            </header>

            <!-- Hero Section Profesional -->
            <section class="hero-modern">
                <div class="hero-bg-effect"></div>
                <div class="container">
                    <div class="row align-items-center min-vh-100">
                        <div class="col-lg-6 hero-content">
                            <div class="hero-badge">
                                <i class="fas fa-shield-alt me-2"></i>
                                <span>Plataforma Oficial Municipal</span>
                            </div>
                            <h1 class="hero-title">
                                Transformamos la Gestión de
                                <span class="gradient-text">Trámites Municipales</span>
                            </h1>
                            <p class="hero-subtitle">
                                Digitalización completa para optimizar tiempos y recursos.
                                Reducción del 80% en esperas y acceso 24/7 desde cualquier dispositivo.
                            </p>
                            <div class="hero-stats mb-4">
                                <div class="stat-item">
                                    <strong>150K+</strong>
                                    <span>Usuarios Activos</span>
                                </div>
                                <div class="stat-item">
                                    <strong>98%</strong>
                                    <span>Satisfacción</span>
                                </div>
                                <div class="stat-item">
                                    <strong>24/7</strong>
                                    <span>Disponibilidad</span>
                                </div>
                            </div>
                            <div class="hero-actions">
                                <a href="/moyano/register" class="btn btn-primary btn-hero">
                                    <i class="fas fa-rocket me-2"></i>
                                    Comenzar Ahora
                                </a>
                                <a href="/moyano/tramites" class="btn btn-outline-light btn-hero">
                                    <i class="fas fa-list me-2"></i>
                                    Ver Trámites
                                </a>
                            </div>
                        </div>
                        <div class="col-lg-6 hero-image">
                            <div class="hero-visual">
                                <div class="floating-card card-1">
                                    <i class="fas fa-id-card"></i>
                                    <span>DNI Digital</span>
                                </div>
                                <div class="floating-card card-2">
                                    <i class="fas fa-calendar-check"></i>
                                    <span>Turnos Online</span>
                                </div>
                                <div class="floating-card card-3">
                                    <i class="fas fa-file-contract"></i>
                                    <span>Trámites</span>
                                </div>
                                <div class="floating-card card-4">
                                    <i class="fas fa-mobile-alt"></i>
                                    <span>App Móvil</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Estadísticas Impactantes -->
            <section class="stats-impact">
                <div class="container">
                    <div class="row">
                        <div class="col-md-3">
                            <div class="impact-card">
                                <div class="impact-icon">
                                    <i class="fas fa-users"></i>
                                </div>
                                <div class="impact-content">
                                    <h3 class="impact-number">50,000</h3>
                                    <p class="impact-label">Turnos Mensuales</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="impact-card">
                                <div class="impact-icon">
                                    <i class="fas fa-clock"></i>
                                </div>
                                <div class="impact-content">
                                    <h3 class="impact-number">-80%</h3>
                                    <p class="impact-label">Tiempo de Espera</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="impact-card">
                                <div class="impact-icon">
                                    <i class="fas fa-dollar-sign"></i>
                                </div>
                                <div class="impact-content">
                                    <h3 class="impact-number">$2.5M</h3>
                                    <p class="impact-label">Ahorro Anual</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="impact-card">
                                <div class="impact-icon">
                                    <i class="fas fa-leaf"></i>
                                </div>
                                <div class="impact-content">
                                    <h3 class="impact-number">100%</h3>
                                    <p class="impact-label">Digitalizado</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Servicios Principales -->
            <section class="services-modern">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Servicios Municipales</h2>
                        <p class="section-subtitle">Accede a todos los trámites desde una plataforma única y segura</p>
                    </div>
                    <div class="row g-4">
                        <div class="col-lg-3 col-md-6">
                            <div class="service-card-modern">
                                <div class="service-icon">
                                    <i class="fas fa-id-card"></i>
                                </div>
                                <div class="service-content">
                                    <h3>DNI y Documentos</h3>
                                    <p>Renovación, duplicados y actualización de documentos</p>
                                    <ul class="service-features">
                                        <li><i class="fas fa-check"></i> Turnos inmediatos</li>
                                        <li><i class="fas fa-check"></i> Seguimiento online</li>
                                        <li><i class="fas fa-check"></i> Entrega prioritaria</li>
                                    </ul>
                                    <a href="/moyano/login" class="btn-service">
                                        Solicitar Ahora
                                        <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 col-md-6">
                            <div class="service-card-modern">
                                <div class="service-icon">
                                    <i class="fas fa-car"></i>
                                </div>
                                <div class="service-content">
                                    <h3>Licencia de Conducir</h3>
                                    <p>Trámites vehiculares y licencias de conducción</p>
                                    <ul class="service-features">
                                        <li><i class="fas fa-check"></i> Examen médico digital</li>
                                        <li><i class="fas fa-check"></i> Renovación online</li>
                                        <li><i class="fas fa-check"></i> Varios pagos</li>
                                    </ul>
                                    <a href="/moyano/login" class="btn-service">
                                        Solicitar Ahora
                                        <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 col-md-6">
                            <div class="service-card-modern">
                                <div class="service-icon">
                                    <i class="fas fa-certificate"></i>
                                </div>
                                <div class="service-content">
                                    <h3>Certificados</h3>
                                    <p>Certificados de antecedentes y constancias</p>
                                    <ul class="service-features">
                                        <li><i class="fas fa-check"></i> Válidez nacional</li>
                                        <li><i class="fas fa-check"></i> Emisión inmediata</li>
                                        <li><i class="fas fa-check"></i> Versión digital</li>
                                    </ul>
                                    <a href="/moyano/login" class="btn-service">
                                        Solicitar Ahora
                                        <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-3 col-md-6">
                            <div class="service-card-modern">
                                <div class="service-icon">
                                    <i class="fas fa-store-alt"></i>
                                </div>
                                <div class="service-content">
                                    <h3>Habilitaciones</h3>
                                    <p>Habilitaciones comerciales e industriales</p>
                                    <ul class="service-features">
                                        <li><i class="fas fa-check"></i> Inspección virtual</li>
                                        <li><i class="fas fa-check"></i> Asesoramiento técnico</li>
                                        <li><i class="fas fa-check"></i> Trámite express</li>
                                    </ul>
                                    <a href="/moyano/login" class="btn-service">
                                        Solicitar Ahora
                                        <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Proceso Simplificado -->
            <section class="process-section">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Proceso Simplificado</h2>
                        <p class="section-subtitle">Gestiona tus trámites en 3 simples pasos</p>
                    </div>
                    <div class="process-timeline">
                        <div class="process-step">
                            <div class="step-number">1</div>
                            <div class="step-icon">
                                <i class="fas fa-user-plus"></i>
                            </div>
                            <h4>Regístrate</h4>
                            <p>Crea tu cuenta en menos de 2 minutos con DNI y email</p>
                        </div>
                        <div class="process-step">
                            <div class="step-number">2</div>
                            <div class="step-icon">
                                <i class="fas fa-calendar-alt"></i>
                            </div>
                            <h4>Reserva Turno</h4>
                            <p>Selecciona el trámite, oficina y horario conveniente</p>
                        </div>
                        <div class="process-step">
                            <div class="step-number">3</div>
                            <div class="step-icon">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <h4>Presenta Documentos</h4>
                            <p>Asiste el día indicado con tu documentación</p>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Testimonios -->
            <section class="testimonials-section">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Opinión de Usuarios</h2>
                        <p class="section-subtitle">Miles de ciudadanos ya confían en TrámitesFacil</p>
                    </div>
                    <div class="row">
                        <div class="col-md-4">
                            <div class="testimonial-card">
                                <div class="testimonial-header">
                                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23667eea' width='100' height='100'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='40' font-family='Arial'%3EJD%3C/text%3E%3C/svg%3E" alt="Usuario" class="testimonial-avatar">
                                    <div class="testimonial-rating">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <p class="testimonial-text">
                                    "Ahorré más de 4 horas en fila. El sistema es intuitivo y me recordó mi turno."
                                </p>
                                <div class="testimonial-footer">
                                    <strong>Juan Pérez</strong>
                                    <span>Renovación DNI</span>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="testimonial-card">
                                <div class="testimonial-header">
                                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%2328a745' width='100' height='100'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='40' font-family='Arial'%3EMA%3C/text%3E%3C/svg%3E" alt="Usuario" class="testimonial-avatar">
                                    <div class="testimonial-rating">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <p class="testimonial-text">
                                    "Pude reservar mi licencia sin salir de casa. Excelente atención online."
                                </p>
                                <div class="testimonial-footer">
                                    <strong>Maria García</strong>
                                    <span>Licencia de Conducir</span>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="testimonial-card">
                                <div class="testimonial-header">
                                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%2317a2b8' width='100' height='100'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='white' font-size='40' font-family='Arial'%3ERC%3C/text%3E%3C/svg%3E" alt="Usuario" class="testimonial-avatar">
                                    <div class="testimonial-rating">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <p class="testimonial-text">
                                    "La plataforma es muy fácil de usar. Todo digital y sin complicaciones."
                                </p>
                                <div class="testimonial-footer">
                                    <strong>Carlos Rodríguez</strong>
                                    <span>Certificado de Antecedentes</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- CTA Final -->
            <section class="cta-section">
                <div class="container">
                    <div class="cta-content">
                        <h2>¿Listo para digitalizar tus trámites?</h2>
                        <p>Únete a miles de usuarios que ya optimizan su tiempo</p>
                        <div class="cta-buttons">
                            <a href="/moyano/register" class="btn btn-primary btn-lg cta-primary">
                                <i class="fas fa-rocket me-2"></i>
                                Crear Cuenta Gratis
                            </a>
                            <a href="/moyano/login" class="btn btn-outline-light btn-lg cta-secondary">
                                <i class="fas fa-sign-in-alt me-2"></i>
                                Iniciar Sesión
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Footer Moderno -->
            <footer class="modern-footer">
                <div class="container">
                    <div class="row">
                        <div class="col-lg-4">
                            <div class="footer-brand">
                                <i class="fas fa-building-columns me-2"></i>
                                <strong>TrámitesFacil</strong>
                                <p>Plataforma oficial de gestión municipal</p>
                            </div>
                        </div>
                        <div class="col-lg-4">
                            <div class="footer-links">
                                <h6>Enlaces Rápidos</h6>
                                <ul>
                                    <li><a href="/moyano/tramites">Catálogo de Trámites</a></li>
                                    <li><a href="/moyano/login">Mi Cuenta</a></li>
                                    <li><a href="#">Ayuda</a></li>
                                </ul>
                            </div>
                        </div>
                        <div class="col-lg-4">
                            <div class="footer-contact">
                                <h6>Contacto</h6>
                                <p><i class="fas fa-phone me-2"></i>0800-123-4567</p>
                                <p><i class="fas fa-envelope me-2"></i>info@moyano.gov.ar</p>
                                <div class="footer-social">
                                    <a href="#"><i class="fab fa-facebook"></i></a>
                                    <a href="#"><i class="fab fa-twitter"></i></a>
                                    <a href="#"><i class="fab fa-instagram"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <div class="row">
                            <div class="col-md-6">
                                <p>&copy; 2024 Municipalidad de General Deheza. Todos los derechos reservados.</p>
                            </div>
                            <div class="col-md-6 text-md-end">
                                <a href="#" class="footer-link">Términos y Condiciones</a>
                                <span class="separator">|</span>
                                <a href="#" class="footer-link">Política de Privacidad</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }

    getLoginTemplate() {
        return `
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-md-6 col-lg-4">
                        <div class="card shadow-lg mt-5">
                            <div class="card-body p-5">
                                <div class="text-center mb-4">
                                    <i class="fas fa-city fa-3x text-primary mb-3"></i>
                                    <h2>Bienvenido</h2>
                                    <p class="text-muted">Inicia sesión para continuar</p>
                                </div>

                                <form id="loginForm">
                                    <div class="mb-3">
                                        <label for="email" class="form-label">
                                            <i class="fas fa-envelope me-2"></i>Email
                                        </label>
                                        <input type="email" class="form-control" id="email" name="email" required>
                                    </div>

                                    <div class="mb-3">
                                        <label for="password" class="form-label">
                                            <i class="fas fa-lock me-2"></i>Contraseña
                                        </label>
                                        <input type="password" class="form-control" id="password" name="password" required>
                                    </div>

                                    <div class="mb-3 form-check">
                                        <input type="checkbox" class="form-check-input" id="remember">
                                        <label class="form-check-label" for="remember">
                                            Recordarme
                                        </label>
                                    </div>

                                    <button type="submit" class="btn btn-primary w-100 btn-lg">
                                        <i class="fas fa-sign-in-alt me-2"></i>Iniciar Sesión
                                    </button>
                                </form>

                                <div class="text-center mt-4">
                                    <p>¿No tienes cuenta? <a href="/moyano/register" class="text-primary">Regístrate aquí</a></p>
                                    <a href="/moyano/" class="text-muted">
                                        <i class="fas fa-arrow-left me-1"></i>Volver al inicio
                                    </a>
                                </div>

                                <!-- Alert container -->
                                <div id="alertContainer"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getRegisterTemplate() {
        return `
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-md-8 col-lg-6">
                        <div class="card shadow-lg mt-5">
                            <div class="card-body p-5">
                                <div class="text-center mb-4">
                                    <i class="fas fa-user-plus fa-3x text-success mb-3"></i>
                                    <h2>Crear Cuenta</h2>
                                    <p class="text-muted">Únete a TrámitesFacil</p>
                                </div>

                                <form id="registerForm">
                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label for="nombre" class="form-label">
                                                <i class="fas fa-user me-2"></i>Nombre Completo
                                            </label>
                                            <input type="text" class="form-control" id="nombre" name="nombre" required>
                                        </div>

                                        <div class="col-md-6 mb-3">
                                            <label for="dni" class="form-label">
                                                <i class="fas fa-id-card me-2"></i>DNI
                                            </label>
                                            <input type="text" class="form-control" id="dni" name="dni" required>
                                        </div>
                                    </div>

                                    <div class="mb-3">
                                        <label for="email" class="form-label">
                                            <i class="fas fa-envelope me-2"></i>Email
                                        </label>
                                        <input type="email" class="form-control" id="email" name="email" required>
                                    </div>

                                    <div class="mb-3">
                                        <label for="telefono" class="form-label">
                                            <i class="fas fa-phone me-2"></i>Teléfono
                                        </label>
                                        <input type="tel" class="form-control" id="telefono" name="telefono">
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6 mb-3">
                                            <label for="password" class="form-label">
                                                <i class="fas fa-lock me-2"></i>Contraseña
                                            </label>
                                            <input type="password" class="form-control" id="password" name="password" required>
                                            <div class="form-text">Mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1 número</div>
                                        </div>

                                        <div class="col-md-6 mb-3">
                                            <label for="confirm_password" class="form-label">
                                                <i class="fas fa-lock me-2"></i>Confirmar Contraseña
                                            </label>
                                            <input type="password" class="form-control" id="confirm_password" name="confirm_password" required>
                                        </div>
                                    </div>

                                    <button type="submit" class="btn btn-success w-100 btn-lg">
                                        <i class="fas fa-user-plus me-2"></i>Crear Cuenta
                                    </button>
                                </form>

                                <div class="text-center mt-4">
                                    <p>¿Ya tienes cuenta? <a href="/moyano/login" class="text-primary">Inicia sesión aquí</a></p>
                                    <a href="/moyano/" class="text-muted">
                                        <i class="fas fa-arrow-left me-1"></i>Volver al inicio
                                    </a>
                                </div>

                                <!-- Alert container -->
                                <div id="alertContainer"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getDashboardTemplate() {
        const currentUser = this.getCurrentUser();

        return `
            <!-- Navigation Dashboard -->
            <nav class="navbar navbar-expand-lg navbar-dark dashboard-nav">
                <div class="container">
                    <a class="navbar-brand" href="/moyano/">
                        <i class="fas fa-building-columns me-2"></i>
                        <span>Trámites<span class="highlight">Facil</span></span>
                    </a>
                    <div class="navbar-nav ms-auto">
                        <a class="nav-link" href="/moyano/dashboard">
                            <i class="fas fa-tachometer-alt"></i>
                            <span>Dashboard</span>
                        </a>
                        <a class="nav-link" href="/moyano/reservar-turno">
                            <i class="fas fa-calendar-plus"></i>
                            <span>Nuevo Turno</span>
                        </a>
                        <a class="nav-link" href="/moyano/tramites">
                            <i class="fas fa-tasks"></i>
                            <span>Trámites</span>
                        </a>
                        <a class="nav-link logout-btn" href="#" onclick="window.frontendRouter.logout()">
                            <i class="fas fa-sign-out-alt"></i>
                            <span>Salir</span>
                        </a>
                    </div>
                </div>
            </nav>

            <!-- Dashboard Content -->
            <div class="dashboard-container">
                <div class="container">
                    <!-- Welcome Section -->
                    <div class="welcome-section">
                        <div class="row align-items-center">
                            <div class="col-md-8">
                                <h1 class="welcome-title">
                                    <i class="fas fa-user-circle me-3"></i>
                                    ¡Bienvenido, <span class="user-name">${currentUser ? currentUser.nombre : 'Usuario'}</span>!
                                </h1>
                                <p class="welcome-subtitle">
                                    Gestiona tus trámites municipales de forma rápida y sencilla
                                </p>
                            </div>
                            <div class="col-md-4">
                                <div class="user-status-card">
                                    <div class="status-indicator online">
                                        <i class="fas fa-circle"></i>
                                    </div>
                                    <div class="status-info">
                                        <strong>Estado: Conectado</strong>
                                        <small>Último acceso: ${new Date().toLocaleString('es-AR')}</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Stats Grid -->
                    <div class="stats-grid">
                        <div class="row">
                            <div class="col-md-3 mb-4">
                                <div class="stat-card primary">
                                    <div class="stat-icon">
                                        <i class="fas fa-calendar-check"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number">3</h3>
                                        <p class="stat-label">Próximos Turnos</p>
                                        <small class="stat-detail">Próximo: 15/01 10:30</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-3 mb-4">
                                <div class="stat-card success">
                                    <div class="stat-icon">
                                        <i class="fas fa-check-double"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number">12</h3>
                                        <p class="stat-label">Turnos Completados</p>
                                        <small class="stat-detail">Este mes</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-3 mb-4">
                                <div class="stat-card warning">
                                    <div class="stat-icon">
                                        <i class="fas fa-file-alt"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number">5</h3>
                                        <p class="stat-label">Trámites en Proceso</p>
                                        <small class="stat-detail">2 pendientes</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-3 mb-4">
                                <div class="stat-card info">
                                    <div class="stat-icon">
                                        <i class="fas fa-bell"></i>
                                    </div>
                                    <div class="stat-content">
                                        <h3 class="stat-number">2</h3>
                                        <p class="stat-label">Notificaciones</p>
                                        <small class="stat-detail">1 importante</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Quick Actions -->
                    <div class="quick-actions">
                        <h2 class="section-title">
                            <i class="fas fa-bolt me-2"></i>
                            Acciones Rápidas
                        </h2>
                        <div class="row">
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon bg-primary">
                                        <i class="fas fa-file-alt"></i>
                                    </div>
                                    <h4>Iniciar Trámite</h4>
                                    <p>Iniciar nuevos trámites municipales online</p>
                                    <a href="/moyano/tramites" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Comenzar
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon bg-info">
                                        <i class="fas fa-map-marker-alt"></i>
                                    </div>
                                    <h4>Oficinas</h4>
                                    <p>Buscar y gestionar oficinas municipales</p>
                                    <a href="/moyano/oficinas" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Ver Oficinas
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon bg-success">
                                        <i class="fas fa-calendar-plus"></i>
                                    </div>
                                    <h4>Agendar Cita</h4>
                                    <p>Solicitar una cita en cualquier oficina</p>
                                    <a href="/moyano/citas" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Nueva Cita
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon bg-warning">
                                        <i class="fas fa-search"></i>
                                    </div>
                                    <h4>Seguimiento</h4>
                                    <p>Ver el estado de tus trámites</p>
                                    <a href="/moyano/seguimiento" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Ver Trámites
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- Segunda fila de acciones -->
                        <div class="row">
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon bg-purple">
                                        <i class="fas fa-list-alt"></i>
                                    </div>
                                    <h4>Mis Citas</h4>
                                    <p>Ver y gestionar todas mis citas</p>
                                    <a href="/moyano/mis-citas" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Ver Citas
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon">
                                        <i class="fas fa-file-download"></i>
                                    </div>
                                    <h4>Descargar</h4>
                                    <p>Obtener certificados y comprobantes</p>
                                    <a href="/moyano/documentos" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Documentos
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon">
                                        <i class="fas fa-cog"></i>
                                    </div>
                                    <h4>Configuración</h4>
                                    <p>Administrar cuenta y preferencias</p>
                                    <a href="/moyano/perfil" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Mi Perfil
                                    </a>
                                </div>
                            </div>
                            <div class="col-md-3 mb-3">
                                <div class="action-card">
                                    <div class="action-icon bg-secondary">
                                        <i class="fas fa-question-circle"></i>
                                    </div>
                                    <h4>Ayuda</h4>
                                    <p>Preguntas frecuentes y soporte</p>
                                    <a href="/moyano/ayuda" class="btn-action">
                                        <i class="fas fa-arrow-right"></i>
                                        Ver Ayuda
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Recent Activity -->
                    <div class="recent-activity">
                        <h2 class="section-title">
                            <i class="fas fa-history me-2"></i>
                            Actividad Reciente
                        </h2>
                        <div class="activity-timeline">
                            <div class="activity-item">
                                <div class="activity-icon completed">
                                    <i class="fas fa-check"></i>
                                </div>
                                <div class="activity-content">
                                    <h4>DNI - Renovación Completada</h4>
                                    <p class="activity-time">10/01/2024 - 14:30</p>
                                    <span class="badge badge-success">Completado</span>
                                </div>
                            </div>
                            <div class="activity-item">
                                <div class="activity-icon scheduled">
                                    <i class="fas fa-clock"></i>
                                </div>
                                <div class="activity-content">
                                    <h4>Licencia de Conducir - Turno Agendado</h4>
                                    <p class="activity-time">15/01/2024 - 10:30</p>
                                    <span class="badge badge-warning">Agendado</span>
                                </div>
                            </div>
                            <div class="activity-item">
                                <div class="activity-icon pending">
                                    <i class="fas fa-hourglass-half"></i>
                                </div>
                                <div class="activity-content">
                                    <h4>Certificado de Antecedentes - En Proceso</h4>
                                    <p class="activity-time">08/01/2024 - 09:15</p>
                                    <span class="badge badge-info">En Proceso</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    }

    getReservarTemplate() {
        return `
            <!-- Navigation -->
            <nav class="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
                <div class="container">
                    <a class="navbar-brand" href="/moyano/">
                        <i class="fas fa-city me-2"></i>TrámitesFacil
                    </a>
                    <div class="navbar-nav ms-auto">
                        <a class="nav-link" href="/moyano/dashboard">Dashboard</a>
                        <a class="nav-link" href="/moyano/reservar-turno">Reservar Turno</a>
                        <a class="nav-link" href="#" onclick="window.frontendRouter.logout()">Salir</a>
                    </div>
                </div>
            </nav>

            <!-- Main Content -->
            <div class="container mt-4">
                <div class="row justify-content-center">
                    <div class="col-md-10">
                        <div class="card shadow">
                            <div class="card-header bg-primary text-white">
                                <h4><i class="fas fa-calendar-plus me-2"></i>Reservar Nuevo Turno</h4>
                            </div>
                            <div class="card-body p-4">
                                <div class="alert alert-info">
                                    <i class="fas fa-info-circle me-2"></i>
                                    Sistema de reserva de turnos. Seleccione el trámite y oficina de su preferencia.
                                </div>

                                <div class="row">
                                    <div class="col-md-4 mb-3">
                                        <h5>DNI</h5>
                                        <p><i class="fas fa-id-card"></i> 12345678</p>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <h5>Nombre</h5>
                                        <p><i class="fas fa-user"></i> Usuario Demo</p>
                                    </div>
                                    <div class="col-md-4 mb-3">
                                        <h5>Email</h5>
                                        <p><i class="fas fa-envelope"></i> usuario@demo.com</p>
                                    </div>
                                </div>

                                <div class="row mt-4">
                                    <div class="col-md-6">
                                        <a href="/moyano/dashboard" class="btn btn-secondary w-100">
                                            <i class="fas fa-arrow-left me-2"></i>Volver al Dashboard
                                        </a>
                                    </div>
                                    <div class="col-md-6">
                                        <a href="/moyano/tramites" class="btn btn-success w-100">
                                            <i class="fas fa-tasks me-2"></i>Ver Todos los Trámites
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getTramitesTemplate() {
        return `
            <!-- Navigation -->
            <nav class="navbar navbar-expand-lg navbar-dark bg-primary sticky-top">
                <div class="container">
                    <a class="navbar-brand" href="/moyano/">
                        <i class="fas fa-city me-2"></i>TrámitesFacil
                    </a>
                    <div class="navbar-nav ms-auto">
                        <a class="nav-link" href="/moyano/dashboard">Dashboard</a>
                        <a class="nav-link" href="/moyano/reservar-turno">Reservar Turno</a>
                        <a class="nav-link" href="#" onclick="window.frontendRouter.logout()">Salir</a>
                    </div>
                </div>
            </nav>

            <!-- Main Content -->
            <div class="container mt-4">
                <h2 class="mb-4">Catálogo de Trámites</h2>

                <div class="row g-4">
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <i class="fas fa-id-card fa-3x text-primary mb-3"></i>
                                <h5 class="card-title">DNI - Renovación</h5>
                                <p class="card-text">Renovación de Documento Nacional de Identidad para mayores de 16 años</p>
                                <strong>Costo: $450</strong>
                                <a href="/moyano/reservar-turno" class="btn btn-primary mt-3">Reservar Turno</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <i class="fas fa-certificate fa-3x text-success mb-3"></i>
                                <h5 class="card-title">Partida de Nacimiento</h5>
                                <p class="card-text">Obtención de partida de nacimiento con certificación oficial</p>
                                <strong>Costo: $150</strong>
                                <a href="/moyano/reservar-turno" class="btn btn-primary mt-3">Reservar Turno</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <i class="fas fa-car fa-3x text-info mb-3"></i>
                                <h5 class="card-title">Licencia de Conducir</h5>
                                <p class="card-text">Renovación o primera licencia de conducir con examen médico incluido</p>
                                <strong>Costo: $850</strong>
                                <a href="/moyano/reservar-turno" class="btn btn-primary mt-3">Reservar Turno</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <i class="fas fa-store fa-3x text-warning mb-3"></i>
                                <h5 class="card-title">Habilitación Comercial</h5>
                                <p class="card-text">Habilitación para locales comerciales con inspección municipal</p>
                                <strong>Costo: $5.000</strong>
                                <a href="/moyano/reservar-turno" class="btn btn-primary mt-3">Reservar Turno</a>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card h-100">
                            <div class="card-body">
                                <i class="fas fa-shield-alt fa-3x text-danger mb-3"></i>
                                <h5 class="card-title">Certificado de Antecedentes</h5>
                                <p class="card-text">Certificado de antecedentes penales con validez nacional</p>
                                <strong>Costo: $200</strong>
                                <a href="/moyano/reservar-turno" class="btn btn-primary mt-3">Reservar Turno</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    async getTramitesTemplate() {
        // El CSS unificado ya está cargado en index.html
        return `
            <div id="alertContainer"></div>
            <div class="tramites-page"></div>
        `;
    }

    async getOficinasTemplate() {
        // El CSS unificado ya está cargado en index.html
        return `
            <div id="alertContainer"></div>
            <div class="oficinas-page"></div>
        `;
    }

    async getCitasTemplate() {
        // El CSS unificado ya está cargado en index.html
        return `
            <div id="alertContainer"></div>
            <div class="citas-page"></div>
        `;
    }

    async getMisCitasTemplate() {
        // El CSS unificado ya está cargado en index.html
        const citas = JSON.parse(localStorage.getItem('misCitas') || '[]');
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

        return `

            <!-- Header con navegación -->
            <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
                <div class="container">
                    <a class="navbar-brand" href="#/dashboard">
                        <i class="fas fa-building"></i> TrámitesFacil
                    </a>
                    <div class="navbar-nav ms-auto">
                        <a class="nav-link" href="#/dashboard">
                            <i class="fas fa-home"></i> Inicio
                        </a>
                        <a class="nav-link" href="#/citas">
                            <i class="fas fa-calendar-plus"></i> Nueva Cita
                        </a>
                        <a class="nav-link" href="#" onclick="simpleLogout()">
                            <i class="fas fa-sign-out-alt"></i> Salir
                        </a>
                    </div>
                </div>
            </nav>

            <!-- Contenido principal -->
            <div class="container mt-4">
                <div class="card shadow-sm">
                    <div class="card-header bg-primary text-white">
                        <h4 class="mb-0">
                            <i class="fas fa-calendar-alt me-2"></i>
                            Mis Citas Agendadas
                        </h4>
                    </div>
                    <div class="card-body">
                        ${citas.length === 0 ? `
                            <div class="text-center py-5">
                                <i class="fas fa-calendar-times fa-4x text-muted mb-3"></i>
                                <h5>No tienes citas agendadas</h5>
                                <p class="text-muted">Agenda tu primera cita ahora mismo</p>
                                <a href="#/citas" class="btn btn-primary">
                                    <i class="fas fa-plus"></i> Agendar Cita
                                </a>
                            </div>
                        ` : `
                            <div class="table-responsive">
                                <table class="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Número</th>
                                            <th>Oficina</th>
                                            <th>Fecha</th>
                                            <th>Hora</th>
                                            <th>Servicio</th>
                                            <th>Estado</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${citas.map(cita => {
                                            const fecha = new Date(cita.fecha).toLocaleDateString('es-AR');
                                            const estadoClass = this.getEstadoClass(cita.estado);
                                            return `
                                                <tr>
                                                    <td><strong>${cita.numero}</strong></td>
                                                    <td>${cita.oficina}</td>
                                                    <td>${fecha}</td>
                                                    <td>${cita.hora}</td>
                                                    <td>${cita.servicio}</td>
                                                    <td><span class="badge ${estadoClass}">${cita.estado}</span></td>
                                                    <td>
                                                        <button class="btn btn-sm btn-info" onclick="this.verDetallesCita(${cita.id})">
                                                            <i class="fas fa-eye"></i>
                                                        </button>
                                                        <button class="btn btn-sm btn-danger" onclick="this.cancelarCita(${cita.id})">
                                                            <i class="fas fa-times"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    async getSeguimientoTemplate() {
        // El CSS unificado ya está cargado en index.html
        const tramites = JSON.parse(localStorage.getItem('misTramites') || '[]');

        return `

            <!-- Header con navegación -->
            <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
                <div class="container">
                    <a class="navbar-brand" href="#/dashboard">
                        <i class="fas fa-building"></i> TrámitesFacil
                    </a>
                    <div class="navbar-nav ms-auto">
                        <a class="nav-link" href="#/dashboard">
                            <i class="fas fa-home"></i> Inicio
                        </a>
                        <a class="nav-link" href="#/tramites">
                            <i class="fas fa-file-alt"></i> Nuevo Trámite
                        </a>
                        <a class="nav-link" href="#" onclick="simpleLogout()">
                            <i class="fas fa-sign-out-alt"></i> Salir
                        </a>
                    </div>
                </div>
            </nav>

            <!-- Contenido principal -->
            <div class="container mt-4">
                <!-- Buscador -->
                <div class="card shadow-sm mb-4">
                    <div class="card-body">
                        <div class="row align-items-end">
                            <div class="col-md-8">
                                <label class="form-label">Número de Seguimiento</label>
                                <div class="input-group">
                                    <span class="input-group-text">
                                        <i class="fas fa-search"></i>
                                    </span>
                                    <input type="text" class="form-control" id="searchSeguimiento" placeholder="Ingrese el número de trámite (ej: TRM-12345678)">
                                </div>
                            </div>
                            <div class="col-md-4">
                                <button class="btn btn-primary w-100" onclick="this.buscarSeguimiento()">
                                    <i class="fas fa-search"></i> Buscar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Lista de trámites -->
                <div class="card shadow-sm">
                    <div class="card-header bg-primary text-white">
                        <h4 class="mb-0">
                            <i class="fas fa-list me-2"></i>
                            Mis Trámites
                        </h4>
                    </div>
                    <div class="card-body">
                        ${tramites.length === 0 ? `
                            <div class="text-center py-5">
                                <i class="fas fa-file-alt fa-4x text-muted mb-3"></i>
                                <h5>No tienes trámites iniciados</h5>
                                <p class="text-muted">Inicia tu primer trámite ahora</p>
                                <a href="#/tramites" class="btn btn-primary">
                                    <i class="fas fa-plus"></i> Iniciar Trámite
                                </a>
                            </div>
                        ` : `
                            <div class="table-responsive">
                                <table class="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>Número</th>
                                            <th>Trámite</th>
                                            <th>Fecha</th>
                                            <th>Estado</th>
                                            <th>Progreso</th>
                                            <th>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${tramites.map(tramite => {
                                            const fecha = new Date(tramite.fecha).toLocaleDateString('es-AR');
                                            const progreso = this.getProgresoTramite(tramite.estado);
                                            const estadoClass = this.getEstadoClass(tramite.estado);
                                            return `
                                                <tr>
                                                    <td><strong>${tramite.numero}</strong></td>
                                                    <td>${tramite.tramite}</td>
                                                    <td>${fecha}</td>
                                                    <td><span class="badge ${estadoClass}">${tramite.estado}</span></td>
                                                    <td>
                                                        <div class="progress" style="height: 20px;">
                                                            <div class="progress-bar" style="width: ${progreso}%">${progreso}%</div>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <button class="btn btn-sm btn-info" onclick="this.verDetallesTramite('${tramite.numero}')">
                                                            <i class="fas fa-eye"></i>
                                                        </button>
                                                        <button class="btn btn-sm btn-primary" onclick="this.descargarComprobante('${tramite.numero}')">
                                                            <i class="fas fa-download"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        `}
                    </div>
                </div>
            </div>
        `;
    }

    // Métodos de templates del backend
    getLoginBackendTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="register-page"></div>
        `;
    }

    getRegisterBackendTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="register-page"></div>
        `;
    }

    getDashboardBackendTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="dashboard-backend"></div>
        `;
    }

    getReservarTurnoTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="reservar-turno-page"></div>
        `;
    }

    getMisTurnosTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="turnos-page"></div>
        `;
    }

    getNotificacionesTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="notificaciones-page">
                <div class="container">
                    <h3>Notificaciones del Sistema</h3>
                    <div class="alert alert-info">
                        <i class="fas fa-info-circle"></i>
                        <strong>Actualización del sistema:</strong> Se han implementado mejoras en la interfaz de usuario.
                    </div>
                    <div class="alert alert-warning">
                        <i class="fas fa-exclamation-triangle"></i>
                        <strong>Mantenimiento programado:</strong> El próximo domingo se realizará mantenimiento de 02:00 a 06:00 hs.
                    </div>
                </div>
            </div>
        `;
    }

    getConfiguracionTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="configuracion-page">
                <div class="container mt-5">
                    <h3>Configuración del Sistema</h3>
                    <div class="card">
                        <div class="card-body">
                            <p>Panel de configuración en construcción...</p>
                            <div class="alert alert-info">
                                <i class="fas fa-cog"></i>
                                Esta sección estará disponible próximamente con opciones avanzadas de configuración.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getPerfilTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="perfil-page">
                <div class="container mt-5">
                    <h3>Mi Perfil</h3>
                    <div class="card">
                        <div class="card-body">
                            <p>Gestión del perfil de usuario en construcción...</p>
                            <div class="alert alert-info">
                                <i class="fas fa-user"></i>
                                Próximamente podrá editar sus datos personales y preferencias.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Templates del backend
    getLoginBackendTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="login-page"></div>
        `;
    }

    getRegisterBackendTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="register-page"></div>
        `;
    }

    getDashboardBackendTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="dashboard-backend"></div>
        `;
    }

    getReservarTurnoTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="reservar-turno-page"></div>
        `;
    }

    getMisTurnosTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="turnos-page"></div>
        `;
    }

    getNotificacionesTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="notificaciones-page"></div>
        `;
    }

    getConfiguracionTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="configuracion-page"></div>
        `;
    }

    getPerfilTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="perfil-page"></div>
        `;
    }

    getValidacionesTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="validaciones-page">
                <div class="container mt-5">
                    <h3>Validaciones y Seguridad</h3>
                    <div class="card">
                        <div class="card-body">
                            <h5>Funciones de Validación Disponibles:</h5>
                            <ul class="list-unstyled">
                                <li><i class="fas fa-check text-success"></i> Validación de DNI argentino</li>
                                <li><i class="fas fa-check text-success"></i> Validación de teléfonos argentinos</li>
                                <li><i class="fas fa-check text-success"></i> Validación de contraseñas seguras</li>
                                <li><i class="fas fa-check text-success"></i> Validación de emails con formato personalizado</li>
                                <li><i class="fas fa-check text-success"></i> Sanitización de inputs contra XSS</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getInstalacionTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="instalacion-page">
                <div class="container mt-5">
                    <h3>Instalación del Sistema</h3>
                    <div class="card">
                        <div class="card-body">
                            <h5>Guía de Instalación</h5>
                            <div class="alert alert-success">
                                <i class="fas fa-check-circle"></i>
                                Sistema instalado correctamente
                            </div>
                            <div class="mt-4">
                                <h6>Próximos Pasos:</h6>
                                <ol>
                                    <li>Configurar usuarios y roles</li>
                                    <li>Personalizar información municipal</li>
                                    <li>Configurar notificaciones por email</li>
                                    <li>Establecer horarios de atención</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAdminUsersTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="admin-users-page">
                <div class="container mt-4">
                    <h2>Administración de Usuarios</h2>
                    <div class="card">
                        <div class="card-body">
                            <p>Panel de administración de usuarios en construcción...</p>
                            <div class="alert alert-info">
                                <i class="fas fa-users-cog"></i>
                                Próximamente podrá gestionar usuarios, roles y permisos del sistema.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAdminDashboardTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="admin-dashboard-page">
                <div class="container mt-4">
                    <h2>Panel de Administración</h2>
                    <div class="card">
                        <div class="card-body">
                            <h4 class="text-primary">Panel Admin</h4>
                            <p>Vista completa para administradores del sistema</p>
                            <div class="row mt-4">
                                <div class="col-md-3">
                                    <div class="stat-card bg-danger">
                                        <div class="stat-icon">
                                            <i class="fas fa-users"></i>
                                        </div>
                                        <div class="stat-content">
                                            <h4>50</h4>
                                            <p class="stat-label">Usuarios</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="stat-card bg-warning">
                                        <div class="stat-icon">
                                            <i class="fas fa-calendar-check"></i>
                                        </div>
                                        <div class="stat-content">
                                            <h4>125</h4>
                                            <p class="stat-label">Turnos Hoy</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="stat-card bg-info">
                                        <div class="stat-icon">
                                            <i class="fas fa-tasks"></i>
                                        </div>
                                        <div class="stat-content">
                                            <h4>35</h4>
                                            <p class="stat-label">Trámites Activos</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="stat-card bg-success">
                                        <div class="stat-icon">
                                            <i class="fas fa-building"></i>
                                        </div>
                                        <div class="stat-content">
                                            <h4>12</h4>
                                            <p class="stat-label">Oficinas</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-4">
                                <h5>Acciones Rápidas</h5>
                                <div class="d-grid gap-2">
                                    <button class="btn btn-primary" onclick="adminAction('users')">
                                        <i class="fas fa-users me-2"></i>Gestionar Usuarios
                                    </button>
                                    <button class="btn btn-info" onclick="adminAction('turnos')">
                                        <i class="fas fa-calendar me-2"></i>Ver Turnos
                                    </button>
                                    <button class="btn btn-warning" onclick="adminAction('settings')">
                                        <i class="fas fa-cog me-2"></i>Configuración
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAdminTurnosTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="admin-turnos-page">
                <div class="container mt-4">
                    <h2>Gestión de Turnos Administrativos</h2>
                    <div class="card">
                        <div class="card-body">
                            <p>Panel administrativo para gestión completa de turnos del sistema</p>
                            <div class="alert alert-info">
                                <i class="fas fa-info-circle"></i>
                                Esta sección permitirá: ver todos los turnos, reprogramar, cancelar y gestionar la disponibilidad de oficinas.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAdminSettingsTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="admin-settings-page">
                <div class="container mt-4">
                    <h2>Configuración Administrativa</h2>
                    <div class="card">
                        <div class="card-body">
                            <h4 class="mb-3">Configuración del Sistema</h4>
                            <div class="list-group">
                                <a href="#" class="list-group-item list-group-item-action">
                                    <i class="fas fa-palette me-2"></i>Personalización de Interfaz
                                </a>
                                <a href="#" class="list-group-item list-group-item-action">
                                    <i class="fas fa-bell me-2"></i>Configuración de Notificaciones
                                </a>
                                <a href="#" class="list-group-item list-group-item-action">
                                    <i class="fas fa-shield-alt me-2"></i>Seguridad y Permisos
                                </a>
                                <a href="#" class="list-group-item list-group-item-action">
                                    <i class="fas fa-database me-2"></i>Gestión de Base de Datos
                                </a>
                                <a href="#" class="list-group-item list-group-item-action">
                                    <i class="fas fa-file-alt me-2"></i>Respaldos y Restauración
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAdminLogsTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="admin-logs-page">
                <div class="container mt-4">
                    <h2>Logs del Sistema</h2>
                    <div class="card">
                        <div class="card-body">
                            <h5 class="mb-3">Registro de Actividad</h5>
                            <div class="table-responsive">
                                <table class="table table-striped">
                                    <thead>
                                        <tr>
                                            <th>Fecha/Hora</th>
                                            <th>Usuario</th>
                                            <th>Acción</th>
                                            <th>IP</th>
                                            <th>Resultado</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>2024-01-15 09:30</td>
                                            <td>admin</td>
                                            <td>Login exitoso</td>
                                            <td>192.168.1.100</td>
                                            <td><span class="badge bg-success">OK</span></td>
                                        </tr>
                                        <tr>
                                            <td>2024-01-15 10:15</td>
                                            <td>usuario1</td>
                                            <td>Creación de turno</td>
                                            <td>192.168.1.105</td>
                                            <td><span class="badge bg-success">OK</span></td>
                                        </tr>
                                        <tr>
                                            <td>2024-01-14 16:45</td>
                                            <td>usuario2</td>
                                            <td>Cancelación de turno</td>
                                            <td>192.168.1.106</td>
                                            <td><span class="badge bg-warning">Cancelado</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAdminReportesTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="admin-reportes-page">
                <div class="container mt-4">
                    <h2>Generador de Reportes</h2>
                    <div class="card">
                        <div class="card-body">
                            <h5 class="mb-3">Reportes Disponibles</h5>
                            <div class="row">
                                <div class="col-md-6 mb-3">
                                    <button class="btn btn-primary w-100" onclick="generarReporte('usuarios')">
                                        <i class="fas fa-users me-2"></i>
                                        Reporte de Usuarios
                                    </button>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <button class="btn btn-info w-100" onclick="generarReporte('tramites')">
                                        <i class="fas fa-file-alt me-2"></i>
                                        Reporte de Trámites
                                    </button>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <button class="btn btn-success w-100" onclick="generarReporte('turnos')">
                                        <i class="fas fa-calendar-check me-2"></i>
                                        Reporte de Turnos
                                    </button>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <button class="btn btn-warning w-100" onclick="generarReporte('oficinas')">
                                        <i class="fas fa-building me-2"></i>
                                        Reporte de Oficinas
                                    </button>
                                </div>
                                <div class="col-md-6 mb-3">
                                    <button class="btn btn-secondary w-100" onclick="generarReporte('estadisticas')">
                                        <i class="fas fa-chart-bar me-2"></i>
                                        Reporte de Estadísticas
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getForgotPasswordTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="forgot-password-page">
                <div class="container mt-5">
                    <div class="row justify-content-center">
                        <div class="col-md-6 col-lg-4">
                            <div class="card shadow">
                                <div class="card-body">
                                    <h3 class="text-center mb-4">
                                        <i class="fas fa-key text-primary"></i>
                                        Recuperar Contraseña
                                    </h3>
                                    <form id="forgotPasswordForm">
                                        <div class="form-group mb-3">
                                            <label for="email" class="form-label">Email registrado</label>
                                            <div class="input-group">
                                                <span class="input-group-text">
                                                    <i class="fas fa-envelope"></i>
                                                </span>
                                                <input type="email" class="form-control" id="email" placeholder="Ingrese su email" required>
                                            </div>
                                        </div>
                                        <div class="d-grid gap-2 mt-4">
                                            <button type="submit" class="btn btn-primary">
                                                <i class="fas fa-paper-plane me-2"></i>
                                                Enviar Instrucciones
                                            </button>
                                            <a href="#/login" class="btn btn-outline-secondary">
                                                <i class="fas fa-arrow-left me-2"></i>
                                                Volver al Login
                                            </a>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAyudaTemplate() {
        return `
            <link rel="stylesheet" href="css/style-unified.css">
            <div class="ayuda-page">
                <div class="container mt-5">
                    <h2 class="text-center mb-4">
                        <i class="fas fa-question-circle text-primary"></i>
                        Centro de Ayuda
                    </h2>
                    <div class="row">
                        <div class="col-md-4 mb-4">
                            <div class="card h-100">
                                <div class="card-body">
                                    <h5 class="text-center">
                                        <i class="fas fa-book text-primary mb-3"></i>
                                        Guía de Uso
                                    </h5>
                                    <ul class="list-unstyled">
                                        <li><a href="#" class="link-primary">Cómo iniciar un trámite</a></li>
                                        <li><a href="#" class="link-primary">Ver estado de mi trámite</a></li>
                                        <li><a href="#" class="link-primary">Cancelar o reprogramar turno</a></li>
                                        <li><a href="#" class="link-primary">Documentación requerida</a></li>
                                        <li><a href="#" class="link-primary">Preguntas frecuentes</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-4">
                            <div class="card h-100">
                                <div class="card-body">
                                    <h5 class="text-center">
                                        <i class="fas fa-video text-primary mb-3"></i>
                                        Video Tutoriales
                                    </h5>
                                    <ul class="list-unstyled">
                                        <li><a href="#" class="link-primary">Tutorial: Como reservar turno</a></li>
                                        <li><a href="#" class="link-primary">Tutorial: Uso de la app móvil</a></li>
                                        <li><a href="#" class="link-primary">Tutorial: Subir documentos</a></li>
                                        <li><a href="#" class="link-primary">Tutorial: Pago en línea</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4 mb-4">
                            <div class="card h-100">
                                <div class="card-body">
                                    <h5 class="text-center">
                                        <i class="fas fa-headset text-primary mb-3"></i>
                                        Soporte Técnico
                                    </h5>
                                    <ul class="list-unstyled">
                                        <li><strong>Teléfono:</strong> (011) 1234-5678</li>
                                        <li><strong>Email:</strong> soporte@tramitesfacil.gob.ar</li>
                                        <li><strong>Chat en línea:</strong> Disponible 24/7</li>
                                        <li><strong>Horario:</strong> Lunes a Viernes 8:00 a 18:00 hs</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Métodos auxiliares
    getEstadoClass(estado) {
        const clases = {
            'confirmada': 'bg-success',
            'pendiente': 'bg-warning',
            'en proceso': 'bg-info',
            'completada': 'bg-success',
            'cancelada': 'bg-danger'
        };
        return clases[estado] || 'bg-secondary';
    }

    getProgresoTramite(estado) {
        const progresos = {
            'Iniciado': 10,
            'En proceso': 50,
            'En revisión': 75,
            'Completado': 100,
            'Cancelado': 0
        };
        return progresos[estado] || 0;
    }

    loadCSS(href) {
        return new Promise((resolve, reject) => {
            // Verificar si ya está cargado
            if (document.querySelector(`link[href="${href}"]`)) {
                resolve();
                return;
            }

            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.onload = resolve;
            link.onerror = reject;
            document.head.appendChild(link);
        });
    }

    get404Template() {
        return `
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-md-6 text-center mt-5">
                        <i class="fas fa-exclamation-triangle fa-5x text-warning mb-4"></i>
                        <h1 class="display-4 mb-4">Página No Encontrada</h1>
                        <p class="lead mb-4">La página que buscas no existe o fue movida.</p>
                        <a href="/moyano/" class="btn btn-primary btn-lg">
                            <i class="fas fa-home me-2"></i>Volver al Inicio
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    updateActiveNavigation(path) {
        // Remover clase activa de todos los enlaces
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Agregar clase activa al enlace actual
        const activeLink = document.querySelector(`.nav-link[href="${path}"], .nav-link[href="/moyano${path}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    initLogin() {
        // Implementar lógica de login con auth demo simple
        if (window.simpleAuthDemo) {
            window.simpleAuthDemo.setupLoginForm();
        }
    }

    initRegister() {
        // Implementar lógica de registro con auth demo simple
        if (window.simpleAuthDemo) {
            window.simpleAuthDemo.setupRegisterForm();
        }
    }

    initDashboard() {
        // Implementar lógica de dashboard
        if (window.dashboardDemo) {
            window.dashboardDemo.init();
        }
    }

    initReservar() {
        // Implementar lógica de reserva
        if (window.reservaDemo) {
            window.reservaDemo.init();
        }
    }

    logout() {
        if (confirm('¿Está seguro que desea cerrar sesión?')) {
            if (window.simpleAuthDemo) {
                window.simpleAuthDemo.logout();
            } else {
                localStorage.removeItem('currentUser');
                this.navigate('/login');
            }
        }
    }

    animateElements(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach((element, index) => {
            // Agregar clase de animación con delay escalonado
            element.classList.add('animate-fade-in');
            element.style.animationDelay = `${index * 0.1}s`;

            // Remover clases después de la animación
            setTimeout(() => {
                element.classList.remove('animate-fade-in');
                element.style.animationDelay = '';
            }, 1000 + (index * 100));
        });
    }
}

// Inicializar el router cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.frontendRouter = new FrontendRouter();
});