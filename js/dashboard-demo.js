// Dashboard Demo - Funciona sin backend
class DashboardDemo {
    constructor() {
        this.demoData = {
            stats: {
                proximos_turnos: 3,
                turnos_completados: 12,
                turnos_cancelados: 2,
                proxima_fecha: '15/01/2024 10:30'
            },
            turnos: [
                {
                    id: 1,
                    numero_turno: 'A025',
                    oficina: 'Municipalidad Central',
                    tramite: 'DNI - Renovación',
                    fecha_hora: '2024-01-15 10:30:00',
                    estado: 'confirmado'
                },
                {
                    id: 2,
                    numero_turno: 'B018',
                    oficina: 'Registro Civil',
                    tramite: 'Partida de Nacimiento',
                    fecha_hora: '2024-01-18 14:00:00',
                    estado: 'confirmado'
                },
                {
                    id: 3,
                    numero_turno: 'C042',
                    oficina: 'Centro de Atención Norte',
                    tramite: 'Licencia de Conducir',
                    fecha_hora: '2024-01-22 09:00:00',
                    estado: 'pendiente'
                }
            ],
            notifications: [
                {
                    id: 1,
                    titulo: 'Turno Confirmado',
                    mensaje: 'Tu turno A025 ha sido confirmado para el 15/01/2024 a las 10:30',
                    tipo: 'success',
                    leida: 0
                },
                {
                    id: 2,
                    titulo: 'Recordatorio',
                    mensaje: 'No olvides presentar tu DNI y documentación necesaria',
                    tipo: 'info',
                    leida: 0
                }
            ]
        };
        this.init();
    }

    init() {
        this.loadStats();
        this.loadRecentTurnos();
        this.loadNotifications();
        this.updateUserInfo();

        // Simulate real-time updates
        setInterval(() => {
            this.simulateUpdate();
        }, 30000); // Update every 30 seconds
    }

    loadStats() {
        // Update stats cards
        document.getElementById('proximosTurnos').textContent = this.demoData.stats.proximos_turnos;
        document.getElementById('turnosCompletados').textContent = this.demoData.stats.turnos_completados;
        document.getElementById('turnosCancelados').textContent = this.demoData.stats.turnos_cancelados;
        document.getElementById('proximaFecha').textContent = this.demoData.stats.proxima_fecha;
    }

    loadRecentTurnos() {
        const tbody = document.getElementById('recentTurnosTable');
        tbody.innerHTML = '';

        this.demoData.turnos.forEach(turno => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${turno.numero_turno}</strong></td>
                <td>${turno.oficina}</td>
                <td>${turno.tramite}</td>
                <td>${this.formatDate(turno.fecha_hora)}</td>
                <td>${this.getEstadoBadge(turno.estado)}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="viewTurno(${turno.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    ${turno.estado === 'confirmado' ? `
                        <button class="btn btn-sm btn-outline-danger ms-1" onclick="cancelTurno(${turno.id})">
                            <i class="fas fa-times"></i>
                        </button>
                    ` : ''}
                </td>
            `;
            tbody.appendChild(row);
        });
    }

    loadNotifications() {
        const widget = document.getElementById('notificationsWidget');
        widget.innerHTML = '';

        if (this.demoData.notifications.length === 0) {
            widget.innerHTML = '<p class="text-muted small">No tienes notificaciones</p>';
            return;
        }

        this.demoData.notifications.forEach(notif => {
            const notifEl = document.createElement('div');
            notifEl.className = `alert alert-${notif.tipo} alert-dismissible fade show p-2 mb-2`;
            notifEl.innerHTML = `
                <small class="d-block">
                    <strong>${notif.titulo}</strong><br>
                    ${notif.mensaje}
                </small>
                ${!notif.leida ? '<span class="badge bg-primary ms-1">Nueva</span>' : ''}
            `;
            widget.appendChild(notifEl);
        });
    }

    updateUserInfo() {
        // Get user info from localStorage or use demo
        const user = JSON.parse(localStorage.getItem('user') || '{"nombre": "Usuario Demo"}');

        const welcomeNombre = document.getElementById('welcomeNombre');
        const userNombre = document.getElementById('userNombre');

        if (welcomeNombre) welcomeNombre.textContent = user.nombre;
        if (userNombre) userNombre.textContent = user.nombre;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-AR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    getEstadoBadge(estado) {
        const badges = {
            'confirmado': '<span class="badge bg-success">Confirmado</span>',
            'pendiente': '<span class="badge bg-warning">Pendiente</span>',
            'cancelado': '<span class="badge bg-danger">Cancelado</span>',
            'completado': '<span class="badge bg-info">Completado</span>'
        };
        return badges[estado] || '<span class="badge bg-secondary">Desconocido</span>';
    }

    simulateUpdate() {
        // Simulate receiving a new notification
        if (Math.random() > 0.7) {
            const newNotif = {
                id: Date.now(),
                titulo: 'Actualización del Sistema',
                mensaje: 'Recordatorio: Tu turno es mañana',
                tipo: 'info',
                leida: 0
            };
            this.demoData.notifications.unshift(newNotif);
            this.loadNotifications();
        }
    }

    // Demo actions
    refreshData() {
        // Show loading spinner
        document.getElementById('loadingSpinner').classList.remove('d-none');

        setTimeout(() => {
            this.loadStats();
            this.loadRecentTurnos();
            this.loadNotifications();
            document.getElementById('loadingSpinner').classList.add('d-none');
            this.showAlert('success', 'Datos actualizados');
        }, 1000);
    }

    showAlert(type, message) {
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.getElementById('alertContainer')?.appendChild(alert);

        setTimeout(() => alert.remove(), 5000);
    }
}

// Demo functions
window.viewTurno = function(id) {
    const turno = window.dashboardDemo.demoData.turnos.find(t => t.id === id);
    if (turno) {
        alert(`Detalles del Turno ${turno.numero_turno}\n\nTrámite: ${turno.tramite}\nOficina: ${turno.oficina}\nFecha: ${window.dashboardDemo.formatDate(turno.fecha_hora)}`);
    }
};

window.cancelTurno = function(id) {
    if (confirm('¿Está seguro que desea cancelar este turno?')) {
        const index = window.dashboardDemo.demoData.turnos.findIndex(t => t.id === id);
        if (index > -1) {
            window.dashboardDemo.demoData.turnos[index].estado = 'cancelado';
            window.dashboardDemo.loadRecentTurnos();
            window.dashboardDemo.showAlert('warning', 'Turno cancelado exitosamente');
        }
    }
};

window.viewHistory = function() {
    alert('Historial completo de turnos (Función demo)');
};

window.loadRecentTurnos = function() {
    window.dashboardDemo.refreshData();
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.dashboardDemo = new DashboardDemo();
});