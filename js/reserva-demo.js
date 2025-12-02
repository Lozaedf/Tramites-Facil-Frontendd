// Reserva Demo - Funciona sin backend
class ReservaDemo {
    constructor() {
        this.currentStep = 1;
        this.selectedTramite = null;
        this.selectedOficina = null;
        this.selectedFecha = null;
        this.selectedHora = null;

        this.demoData = {
            tramites: [
                { id: 1, nombre: 'DNI - Renovación', descripcion: 'Renovación de DNI para mayores de 16 años', costo: 450, icon: 'fas fa-id-card' },
                { id: 2, nombre: 'Partida de Nacimiento', descripcion: 'Obtención de partida de nacimiento', costo: 150, icon: 'fas fa-certificate' },
                { id: 3, nombre: 'Licencia de Conducir', descripcion: 'Renovación de licencia de conducir', costo: 850, icon: 'fas fa-car' },
                { id: 4, nombre: 'Habilitación Comercial', descripcion: 'Habilitación para locales comerciales', costo: 5000, icon: 'fas fa-store' },
                { id: 5, nombre: 'Certificado de Antecedentes', descripcion: 'Certificado de antecedentes penales', costo: 200, icon: 'fas fa-shield-alt' }
            ],
            oficinas: [
                { id: 1, nombre: 'Municipalidad Central', direccion: 'Av. Principal 123, Centro', telefono: '351-1234567', horario: 'L-V 8:00-14:00' },
                { id: 2, nombre: 'Registro Civil', direccion: 'Calle San Martín 456', telefono: '351-2345678', horario: 'L-V 7:30-13:30' },
                { id: 3, nombre: 'Centro de Atención Norte', direccion: 'Av. Donato Álvarez 789', telefono: '351-3456789', horario: 'L-V 8:00-16:00' }
            ],
            disponibilidad: {
                '2024-01-15': ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30'],
                '2024-01-16': ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
                '2024-01-17': ['08:30', '09:30', '10:30', '11:30', '14:30', '15:30']
            }
        };

        this.init();
    }

    init() {
        this.loadTramites();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Form submission
        const form = document.getElementById('reservaForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleReserva(e));
        }

        // Date change
        const fechaInput = document.getElementById('fecha');
        if (fechaInput) {
            fechaInput.addEventListener('change', (e) => this.loadDisponibilidad(e.target.value));
        }

        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        if (fechaInput) {
            fechaInput.min = today;
        }
    }

    loadTramites() {
        const grid = document.getElementById('tramitesGrid');
        grid.innerHTML = '';

        this.demoData.tramites.forEach(tramite => {
            const card = document.createElement('div');
            card.className = 'col-md-6 mb-3';
            card.innerHTML = `
                <div class="card h-100 tramite-card ${this.selectedTramite?.id === tramite.id ? 'border-primary' : ''}"
                     onclick="window.reservaDemo.selectTramite(${tramite.id})" style="cursor: pointer;">
                    <div class="card-body">
                        <div class="d-flex align-items-center mb-3">
                            <i class="${tramite.icon} fa-2x text-primary me-3"></i>
                            <div>
                                <h6 class="card-title mb-0">${tramite.nombre}</h6>
                                <small class="text-muted">$${tramite.costo}</small>
                            </div>
                        </div>
                        <p class="card-text small">${tramite.descripcion}</p>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    selectTramite(id) {
        this.selectedTramite = this.demoData.tramites.find(t => t.id === id);
        this.loadTramites(); // Refresh to show selection
    }

    loadOficinas() {
        const grid = document.getElementById('oficinasGrid');
        grid.innerHTML = '';

        this.demoData.oficinas.forEach(oficina => {
            const card = document.createElement('div');
            card.className = 'col-md-4 mb-3';
            card.innerHTML = `
                <div class="card h-100 oficina-card ${this.selectedOficina?.id === oficina.id ? 'border-primary' : ''}"
                     onclick="window.reservaDemo.selectOficina(${oficina.id})" style="cursor: pointer;">
                    <div class="card-body">
                        <h6 class="card-title">${oficina.nombre}</h6>
                        <p class="card-text small">
                            <i class="fas fa-map-marker-alt me-1"></i>${oficina.direccion}<br>
                            <i class="fas fa-phone me-1"></i>${oficina.telefono}<br>
                            <i class="fas fa-clock me-1"></i>${oficina.horario}
                        </p>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    selectOficina(id) {
        this.selectedOficina = this.demoData.oficinas.find(o => o.id === id);
        this.loadOficinas(); // Refresh to show selection
    }

    loadDisponibilidad(fecha) {
        const select = document.getElementById('hora');
        select.innerHTML = '<option value="">Seleccione una hora</option>';

        if (this.demoData.disponibilidad[fecha]) {
            this.demoData.disponibilidad[fecha].forEach(hora => {
                const option = document.createElement('option');
                option.value = hora;
                option.textContent = hora;
                select.appendChild(option);
            });
        }
    }

    changeStep(direction) {
        // Validate current step
        if (direction > 0 && !this.validateCurrentStep()) {
            return;
        }

        // Hide current step
        document.getElementById(`step${this.currentStep}`).classList.add('d-none');

        // Update step
        this.currentStep += direction;

        // Show new step
        document.getElementById(`step${this.currentStep}`).classList.remove('d-none');

        // Load data for new step
        if (this.currentStep === 2) {
            this.loadOficinas();
        } else if (this.currentStep === 4) {
            this.loadConfirmation();
        }

        // Update buttons
        this.updateButtons();
    }

    validateCurrentStep() {
        switch (this.currentStep) {
            case 1:
                if (!this.selectedTramite) {
                    this.showAlert('error', 'Seleccione un trámite');
                    return false;
                }
                return true;
            case 2:
                if (!this.selectedOficina) {
                    this.showAlert('error', 'Seleccione una oficina');
                    return false;
                }
                return true;
            case 3:
                const fecha = document.getElementById('fecha').value;
                const hora = document.getElementById('hora').value;
                if (!fecha || !hora) {
                    this.showAlert('error', 'Seleccione fecha y hora');
                    return false;
                }
                this.selectedFecha = fecha;
                this.selectedHora = hora;
                return true;
            default:
                return true;
        }
    }

    loadConfirmation() {
        document.getElementById('confirmTramite').textContent = this.selectedTramite.nombre;
        document.getElementById('confirmOficina').textContent = this.selectedOficina.nombre;
        document.getElementById('confirmFecha').textContent = this.formatDate(this.selectedFecha);
        document.getElementById('confirmHora').textContent = this.selectedHora;
    }

    updateButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');

        // Previous button
        if (this.currentStep === 1) {
            prevBtn.classList.add('d-none');
        } else {
            prevBtn.classList.remove('d-none');
        }

        // Next/Submit button
        if (this.currentStep === 4) {
            nextBtn.classList.add('d-none');
            submitBtn.classList.remove('d-none');
        } else {
            nextBtn.classList.remove('d-none');
            submitBtn.classList.add('d-none');
        }
    }

    async handleReserva(e) {
        e.preventDefault();

        const confirmCheck = document.getElementById('confirmCheck');
        if (!confirmCheck.checked) {
            this.showAlert('error', 'Debe confirmar la reserva');
            return;
        }

        // Show loading
        this.showLoading();

        // Simulate API call
        setTimeout(() => {
            const numeroTurno = this.generateNumeroTurno();
            this.hideLoading();

            // Show success
            this.showAlert('success', `Turno #${numeroTurno} reservado exitosamente`);

            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
        }, 1500);
    }

    generateNumeroTurno() {
        const prefix = String.fromCharCode(65 + Math.floor(Math.random() * 26)); // A-Z
        const number = Math.floor(Math.random() * 999) + 1;
        return `${prefix}${number.toString().padStart(3, '0')}`;
    }

    formatDate(dateString) {
        const date = new Date(dateString + 'T00:00:00');
        return date.toLocaleDateString('es-AR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    showAlert(type, message) {
        const container = document.getElementById('alertContainer');
        const alert = document.createElement('div');
        alert.className = `alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        container.appendChild(alert);

        setTimeout(() => {
            alert.remove();
        }, 5000);
    }

    showLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.remove('d-none');
        }
    }

    hideLoading() {
        const spinner = document.getElementById('loadingSpinner');
        if (spinner) {
            spinner.classList.add('d-none');
        }
    }
}

// Global function for step navigation
window.changeStep = function(direction) {
    window.reservaDemo.changeStep(direction);
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.reservaDemo = new ReservaDemo();
});