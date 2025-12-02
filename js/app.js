// TrámitesFacil - Frontend JavaScript Application

class TramitesFacil {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkAuthStatus();
        this.initializeAnimations();
    }

    setupEventListeners() {
        // Navigation menu
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                this.handleNavigation(e);
            });
        });

        // Form submissions
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => {
                this.handleFormSubmit(e);
            });
        });

        // Service cards
        document.querySelectorAll('.service-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.handleServiceClick(e);
            });
        });
    }

    async handleNavigation(e) {
        e.preventDefault();
        const href = e.target.getAttribute('href');

        if (href.startsWith('/')) {
            e.preventDefault();
            window.location.href = href;
        }
    }

    async handleFormSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');

        // Show loading state
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Procesando...';
        }

        try {
            const response = await fetch(form.action, {
                method: form.method || 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json',
                }
            });

            const data = await response.json();

            if (data.success) {
                this.showNotification('success', data.message || 'Operación realizada con éxito');
                if (data.redirect) {
                    setTimeout(() => {
                        window.location.href = data.redirect;
                    }, 1500);
                }
            } else {
                this.showNotification('error', data.message || 'Error en la operación');
            }
        } catch (error) {
            console.error('Error:', error);
            this.showNotification('error', 'Error de conexión. Intente nuevamente.');
        } finally {
            // Reset button state
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = submitBtn.getAttribute('data-original-text') || 'Enviar';
            }
        }
    }

    handleServiceClick(e) {
        const card = e.currentTarget;
        const serviceId = card.getAttribute('data-service-id');
        if (serviceId) {
            window.location.href = `/?ruta=reservar_turno&servicio=${serviceId}`;
        }
    }

    async checkAuthStatus() {
        try {
            const response = await fetch('/backend/api/auth-status.php');
            const data = await response.json();

            if (data.authenticated) {
                this.updateNavigationForAuthenticated(data.user);
            }
        } catch (error) {
            console.log('No authenticated session');
        }
    }

    updateNavigationForAuthenticated(user) {
        const navbar = document.querySelector('.navbar-nav.ms-auto');
        if (navbar) {
            navbar.innerHTML = `
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown">
                        <i class="fas fa-user me-1"></i>${user.nombre || 'Usuario'}
                    </a>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="/?ruta=dashboard">
                            <i class="fas fa-tachometer-alt me-2"></i>Mi Panel
                        </a></li>
                        <li><a class="dropdown-item" href="/?ruta=reservar_turno">
                            <i class="fas fa-calendar-plus me-2"></i>Nuevo Turno
                        </a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item" href="/?ruta=logout">
                            <i class="fas fa-sign-out-alt me-2"></i>Cerrar Sesión
                        </a></li>
                    </ul>
                </li>
            `;
        }
    }

    showNotification(type, message) {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show position-fixed top-0 end-0 m-3`;
        notification.style.zIndex = '9999';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    initializeAnimations() {
        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observe all sections
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }

    // Utility methods
    formatDate(date) {
        return new Date(date).toLocaleDateString('es-AR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS'
        }).format(amount);
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    validateDNI(dni) {
        const re = /^\d{7,8}$/;
        return re.test(dni.replace(/[-.\s]/g, ''));
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.tramitesFacil = new TramitesFacil();
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TramitesFacil;
}