// Authentication Module
class AuthManager {
    constructor() {
        this.baseURL = '/moyano/backend/api';
        this.init();
    }

    init() {
        // Check if user is logged in
        this.checkAuthStatus();

        // Setup login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Setup register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }
    }

    async checkAuthStatus() {
        try {
            const response = await fetch(`${this.baseURL}/auth-status.php`);
            const data = await response.json();

            if (data.authenticated) {
                this.updateUIForAuthenticated(data.user);
            } else {
                this.redirectIfProtected();
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
        }
    }

    async handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        // Add action
        formData.append('action', 'login');

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Iniciando sesión...';

        try {
            const response = await fetch(`${this.baseURL}/auth.php`, {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                this.showAlert('success', data.message);
                setTimeout(() => {
                    window.location.href = data.redirect;
                }, 1500);
            } else {
                this.showAlert('error', data.message);
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showAlert('error', 'Error de conexión. Intente nuevamente.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        // Add action
        formData.append('action', 'register');

        // Validate passwords match
        const password = formData.get('password');
        const confirmPassword = formData.get('confirm_password');

        if (password !== confirmPassword) {
            this.showAlert('error', 'Las contraseñas no coinciden');
            return;
        }

        // Validate password strength
        if (!this.validatePassword(password)) {
            this.showAlert('error', 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número');
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Registrando...';

        try {
            const response = await fetch(`${this.baseURL}/auth.php`, {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                this.showAlert('success', data.message);
                setTimeout(() => {
                    window.location.href = data.redirect;
                }, 1500);
            } else {
                this.showAlert('error', data.message);
            }
        } catch (error) {
            console.error('Register error:', error);
            this.showAlert('error', 'Error de conexión. Intente nuevamente.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    async logout() {
        try {
            const response = await fetch(`${this.baseURL}/auth.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: 'action=logout'
            });

            const data = await response.json();

            if (data.success) {
                window.location.href = data.redirect;
            }
        } catch (error) {
            console.error('Logout error:', error);
            window.location.href = '/moyano/frontend/index.html';
        }
    }

    validatePassword(password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        return regex.test(password);
    }

    updateUIForAuthenticated(user) {
        // Update user name in navigation
        const userNombre = document.getElementById('userNombre');
        const welcomeNombre = document.getElementById('welcomeNombre');

        if (userNombre) userNombre.textContent = user.nombre;
        if (welcomeNombre) welcomeNombre.textContent = user.nombre;
    }

    redirectIfProtected() {
        // Redirect to login if accessing protected pages
        const protectedPages = ['dashboard.html', 'reservar-turno.html'];
        const currentPage = window.location.pathname.split('/').pop();

        if (protectedPages.includes(currentPage)) {
            window.location.href = '/moyano/frontend/login.html';
        }
    }

    showAlert(type, message) {
        const alertContainer = document.getElementById('alertContainer');
        if (!alertContainer) return;

        const alert = document.createElement('div');
        alert.className = `alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        alertContainer.appendChild(alert);

        setTimeout(() => {
            alert.remove();
        }, 5000);
    }
}

// Global logout function
window.logout = function() {
    if (confirm('¿Está seguro que desea cerrar sesión?')) {
        window.authManager.logout();
    }
}

// Initialize AuthManager
document.addEventListener('DOMContentLoaded', () => {
    window.authManager = new AuthManager();
});