// Demo Simple - 100% Frontend sin backend
class SimpleAuthDemo {
    constructor() {
        this.users = [
            {
                id: 1,
                nombre: 'Usuario Demo',
                email: 'usuario@demo.com',
                password: 'Password123',
                rol: 'ciudadano',
                dni: '12345678'
            },
            {
                id: 2,
                nombre: 'Admin Demo',
                email: 'admin@demo.com',
                password: 'Password123',
                rol: 'admin',
                dni: '87654321'
            }
        ];
        this.currentUser = this.getCurrentUser();
        this.init();

        // Si ya está logueado, redirigir al dashboard
        if (this.currentUser) {
            console.log('Usuario ya logueado, redirigiendo al dashboard');
            setTimeout(() => {
                window.location.hash = '#/dashboard';
            }, 100);
        }
    }

    init() {
        // Check auth status
        if (this.currentUser) {
            console.log('Usuario ya logueado:', this.currentUser);
        }

        // Setup forms
        this.setupLoginForm();
        this.setupRegisterForm();
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    }

    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
        console.log('Usuario guardado:', user);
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

        // Obtener valores
        const email = form.email.value.trim();
        const password = form.password.value.trim();

        // Validar campos vacíos
        if (!email || !password) {
            this.showAlert('error', 'Por favor, complete todos los campos');
            return;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showAlert('error', 'Por favor, ingrese un email válido');
            return;
        }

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

                // Redirección automática después de 1.5 segundos
                setTimeout(() => {
                    window.location.hash = '#/dashboard';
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

        // Obtener valores y limpiar espacios
        const nombre = form.nombre.value.trim();
        const dni = form.dni.value.trim();
        const email = form.email.value.trim();
        const password = form.password.value.trim();
        const confirmPassword = form.confirm_password.value.trim();

        // Validar campos vacíos
        if (!nombre || !dni || !email || !password || !confirmPassword) {
            this.showAlert('error', 'Por favor, complete todos los campos');
            return;
        }

        // Validaciones específicas
        if (password !== confirmPassword) {
            this.showAlert('error', 'Las contraseñas no coinciden');
            return;
        }

        if (password.length < 8) {
            this.showAlert('error', 'La contraseña debe tener al menos 8 caracteres');
            return;
        }

        if (!/^\d{7,8}$/.test(dni.replace(/[-.\s]/g, ''))) {
            this.showAlert('error', 'DNI inválido (debe tener 7 u 8 dígitos)');
            return;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showAlert('error', 'Por favor, ingrese un email válido');
            return;
        }

        // Check if email exists
        if (this.users.find(u => u.email === email)) {
            this.showAlert('error', 'El email ya está registrado');
            return;
        }

        // Check if DNI exists
        if (this.users.find(u => u.dni === dni)) {
            this.showAlert('error', 'El DNI ya está registrado');
            return;
        }

        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Registrando...';

        // Simulate API call (demo only)
        setTimeout(() => {
            const newUser = {
                id: this.users.length + 1,
                nombre: nombre,
                email: email,
                dni: dni,
                rol: 'ciudadano'
            };

            this.users.push(newUser);
            this.showAlert('success', '¡Registro exitoso! Redirigiendo al login...');

            // Redirección automática al login después de 2 segundos
            setTimeout(() => {
                window.location.hash = '#/login';
            }, 2000);

            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }, 1500);
    }

    logout() {
        if (confirm('¿Está seguro que desea cerrar sesión?')) {
            localStorage.removeItem('currentUser');
            this.currentUser = null;
            window.location.hash = '#/';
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
window.simpleLogout = function() {
    if (window.simpleAuthDemo) {
        window.simpleAuthDemo.logout();
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.simpleAuthDemo = new SimpleAuthDemo();
});