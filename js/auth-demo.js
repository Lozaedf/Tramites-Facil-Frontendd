// Auth Demo - Funciona sin backend (localStorage)
class AuthDemo {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.getCurrentUser();
        this.init();
    }

    init() {
        // Check auth status
        if (this.currentUser) {
            this.updateUIForAuthenticated();
        }

        // Setup forms
        this.setupLoginForm();
        this.setupRegisterForm();
    }

    loadUsers() {
        const defaultUsers = [
            {
                id: 1,
                nombre: 'Admin Demo',
                email: 'admin@demo.com',
                password: 'Password123',
                rol: 'admin',
                dni: '12345678'
            },
            {
                id: 2,
                nombre: 'Usuario Demo',
                email: 'usuario@demo.com',
                password: 'Password123',
                rol: 'ciudadano',
                dni: '87654321'
            }
        ];

        const stored = localStorage.getItem('demoUsers');
        return stored ? JSON.parse(stored) : defaultUsers;
    }

    saveUsers() {
        localStorage.setItem('demoUsers', JSON.stringify(this.users));
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    setupLoginForm() {
        const form = document.getElementById('loginForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleLogin(e));
        }
    }

    setupRegisterForm() {
        const form = document.getElementById('registerForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleRegister(e));
        }
    }

    handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Iniciando sesión...';

        // Simulate API call (demo only)
        setTimeout(() => {
            const user = this.users.find(u => u.email === email && u.password === password);

            if (user) {
                this.setCurrentUser(user);
                this.showAlert('success', '¡Bienvenido! Redirigiendo al dashboard...');

                setTimeout(() => {
                    if (window.frontendRouter) {
                        window.frontendRouter.navigate('/dashboard');
                    } else {
                        window.location.href = '/moyano/frontend/';
                    }
                }, 1500);
            } else {
                this.showAlert('error', 'Email o contraseña incorrectos');
            }

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1000);
    }

    handleRegister(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const nombre = formData.get('nombre');
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirm_password');
        const dni = formData.get('dni');

        // Validations
        if (password !== confirmPassword) {
            this.showAlert('error', 'Las contraseñas no coinciden');
            return;
        }

        if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
            this.showAlert('error', 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número');
            return;
        }

        if (!/^\d{7,8}$/.test(dni.replace(/[-.\s]/g, ''))) {
            this.showAlert('error', 'DNI inválido');
            return;
        }

        // Check if email exists
        if (this.users.find(u => u.email === email)) {
            this.showAlert('error', 'El email ya está registrado');
            return;
        }

        if (this.users.find(u => u.dni === dni)) {
            this.showAlert('error', 'El DNI ya está registrado');
            return;
        }

        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Registrando...';

        // Simulate API call
        setTimeout(() => {
            const newUser = {
                id: this.users.length + 1,
                nombre,
                email,
                password,
                dni,
                rol: 'ciudadano'
            };

            this.users.push(newUser);
            this.saveUsers();

            this.showAlert('success', '¡Registro exitoso! Redirigiendo al login...');

            setTimeout(() => {
                if (window.frontendRouter) {
                    window.frontendRouter.navigate('/login');
                } else {
                    window.location.href = '/moyano/frontend/';
                }
            }, 2000);

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    }

    logout() {
        if (confirm('¿Está seguro que desea cerrar sesión?')) {
            localStorage.removeItem('currentUser');
            this.currentUser = null;
            if (window.frontendRouter) {
                window.frontendRouter.navigate('/');
            } else {
                window.location.href = '/moyano/frontend/';
            }
        }
    }

    updateUIForAuthenticated() {
        if (this.currentUser) {
            // Update user name in elements
            const userElements = document.querySelectorAll('[id*="Nombre"]');
            userElements.forEach(el => {
                el.textContent = this.currentUser.nombre;
            });

            // Update navigation if logged in
            const navItems = document.querySelectorAll('.nav-link');
            navItems.forEach(item => {
                if (item.textContent.includes('Iniciar Sesión')) {
                    item.style.display = 'none';
                }
            });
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
    if (window.authDemo) {
        window.authDemo.logout();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.authDemo = new AuthDemo();
});