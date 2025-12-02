// Gestor de Citas Municipales
class CitasManager {
    constructor() {
        this.pasoActual = 1;
        this.datosCita = {};
        this.oficinas = [];
        this.citasGuardadas = JSON.parse(localStorage.getItem('misCitas') || '[]');
        this.init();
    }

    init() {
        // Cargar oficinas del localStorage o usar datos de ejemplo
        const oficinasGuardadas = localStorage.getItem('oficinasRegistradas');
        if (oficinasGuardadas) {
            this.oficinas = JSON.parse(oficinasGuardadas);
        } else {
            // Usar oficinas de ejemplo
            this.cargarOficinasEjemplo();
        }

        this.cargarOficinas();
        this.setupEventListeners();
        this.generarCalendario();
    }

    setupEventListeners() {
        // Filtros
        document.getElementById('servicioBusqueda')?.addEventListener('change', () => {
            this.cargarOficinas();
        });

        document.getElementById('zonaBusqueda')?.addEventListener('change', () => {
            this.cargarOficinas();
        });

        // Formulario de datos
        document.getElementById('datosCitaForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.siguientePaso();
        });
    }

    cargarOficinasEjemplo() {
        this.oficinas = [
            {
                id: 1,
                nombre: "Municipalidad Central",
                direccion: "Av. Rivadavia 1234",
                zona: "centro",
                servicios: ["tramites", "comercio", "hacienda"],
                horarios: {
                    lunes: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    martes: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    miercoles: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    jueves: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    viernes: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    sabado: { abierto: false }
                },
                turnosDia: 200,
                turnosOcupados: 120
            },
            {
                id: 2,
                nombre: "Centro de Salud Municipal",
                direccion: "Calle Mitre 567",
                zona: "norte",
                servicios: ["salud"],
                horarios: {
                    lunes: { abierto: true, apertura: "07:00", cierre: "20:00" },
                    martes: { abierto: true, apertura: "07:00", cierre: "20:00" },
                    miercoles: { abierto: true, apertura: "07:00", cierre: "20:00" },
                    jueves: { abierto: true, apertura: "07:00", cierre: "20:00" },
                    viernes: { abierto: true, apertura: "07:00", cierre: "20:00" },
                    sabado: { abierto: true, apertura: "08:00", cierre: "12:00" }
                },
                turnosDia: 150,
                turnosOcupados: 85
            },
            {
                id: 3,
                nombre: "Dirección de Educación",
                direccion: "Belgrano 789",
                zona: "centro",
                servicios: ["educacion"],
                horarios: {
                    lunes: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    martes: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    miercoles: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    jueves: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    viernes: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    sabado: { abierto: false }
                },
                turnosDia: 120,
                turnosOcupados: 60
            }
        ];
    }

    cargarOficinas() {
        const servicio = document.getElementById('servicioBusqueda')?.value || '';
        const zona = document.getElementById('zonaBusqueda')?.value || '';

        let oficinasFiltradas = this.oficinas;

        if (servicio) {
            oficinasFiltradas = oficinasFiltradas.filter(o => o.servicios.includes(servicio));
        }

        if (zona) {
            oficinasFiltradas = oficinasFiltradas.filter(o => o.zona === zona);
        }

        const contenedor = document.getElementById('listaOficinasCita');
        if (!contenedor) return;

        contenedor.innerHTML = oficinasFiltradas.map(oficina => {
            const disponibilidad = Math.round((1 - oficina.turnosOcupados / oficina.turnosDia) * 100);

            return `
                <div class="col-md-6 col-lg-4 mb-3">
                    <div class="card h-100 oficina-cita-card" onclick="citasManager.seleccionarOficina(${oficina.id})">
                        <div class="card-body">
                            <h6 class="card-title">${oficina.nombre}</h6>
                            <p class="card-text small text-muted">
                                <i class="fas fa-map-marker-alt"></i> ${oficina.direccion}
                            </p>
                            <div class="mb-2">
                                ${oficina.servicios.map(serv => `
                                    <span class="badge bg-light text-dark me-1">${this.getNombreServicio(serv)}</span>
                                `).join('')}
                            </div>
                            <div class="d-flex justify-content-between align-items-center">
                                <small class="text-${disponibilidad > 30 ? 'success' : 'warning'}">
                                    ${disponibilidad}% disponible
                                </small>
                                <button class="btn btn-sm btn-primary">
                                    Seleccionar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Agregar animación
        const cards = contenedor.querySelectorAll('.oficina-cita-card');
        cards.forEach((card, index) => {
            card.style.animation = `fadeInUp 0.3s ease ${index * 0.05}s`;
        });
    }

    getNombreServicio(servicio) {
        const nombres = {
            tramites: 'Trámites',
            salud: 'Salud',
            educacion: 'Educación',
            comercio: 'Comercio',
            hacienda: 'Hacienda',
            dni: 'DNI'
        };
        return nombres[servicio] || servicio;
    }

    seleccionarOficina(id) {
        const oficina = this.oficinas.find(o => o.id === id);
        if (!oficina) return;

        this.datosCita.oficina = oficina;
        this.datosCita.servicio = document.getElementById('servicioBusqueda')?.value || 'tramites';

        // Actualizar información en paso 2
        document.getElementById('nombreOficinaSeleccionada').textContent = oficina.nombre;
        document.getElementById('direccionOficinaSeleccionada').textContent = oficina.direccion;
        document.getElementById('servicioSeleccionado').textContent = this.getNombreServicio(this.datosCita.servicio);

        // Pasar al paso 2
        this.siguientePaso();
    }

    generarCalendario() {
        const calendario = document.getElementById('calendarioCita');
        if (!calendario) return;

        const hoy = new Date();
        const año = hoy.getFullYear();
        const mes = hoy.getMonth();

        // Obtener primer día del mes y cantidad de días
        const primerDia = new Date(año, mes, 1).getDay();
        const diasMes = new Date(año, mes + 1, 0).getDate();

        // Nombres de días y meses
        const nombresMeses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                              'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        const nombresDias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

        // Generar HTML del calendario
        let html = `
            <div class="calendar-header d-flex justify-content-between align-items-center mb-3">
                <button class="btn btn-sm btn-outline-primary" onclick="citasManager.cambiarMes(-1)">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <h5 class="mb-0">${nombresMeses[mes]} ${año}</h5>
                <button class="btn btn-sm btn-outline-primary" onclick="citasManager.cambiarMes(1)">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            <div class="calendar-grid">
                <div class="calendar-weekdays">
                    ${nombresDias.map(dia => `<div class="calendar-weekday">${dia}</div>`).join('')}
                </div>
                <div class="calendar-days">
        `;

        // Agregar días vacíos al inicio
        for (let i = 0; i < primerDia; i++) {
            html += '<div class="calendar-day empty"></div>';
        }

        // Agregar los días del mes
        for (let dia = 1; dia <= diasMes; dia++) {
            const fecha = new Date(año, mes, dia);
            const diaSemana = fecha.getDay();
            const esHoy = dia === hoy.getDate() && mes === hoy.getMonth() && año === hoy.getFullYear();
            const esPasado = fecha < hoy;
            const esFinDeSemana = diaSemana === 0 || diaSemana === 6;
            const hayDisponibilidad = !esPasado && this.verificarDisponibilidad(fecha);

            let clases = 'calendar-day';
            if (esHoy) clases += ' today';
            if (esPasado) clases += ' disabled';
            if (esFinDeSemana) clases += ' weekend';
            if (hayDisponibilidad) clases += ' available';

            html += `
                <div class="${clases}" onclick="citasManager.seleccionarFecha(${año}, ${mes}, ${dia})">
                    ${dia}
                    ${hayDisponibilidad ? '<small class="d-block text-success">Disponible</small>' : ''}
                </div>
            `;
        }

        html += '</div></div>';
        calendario.innerHTML = html;
    }

    cambiarMes(direccion) {
        // Implementar navegación de meses
        this.generarCalendario(); // Por ahora solo regenera el mes actual
    }

    verificarDisponibilidad(fecha) {
        // Simular verificación de disponibilidad
        // En una implementación real, esto consultaría la API
        const diaSemana = fecha.getDay();
        if (diaSemana === 0) return false; // Domingos no hay atención

        // Probabilidad aleatoria de disponibilidad
        return Math.random() > 0.3;
    }

    seleccionarFecha(año, mes, dia) {
        const fecha = new Date(año, mes, dia);
        const hoy = new Date();

        if (fecha < hoy) {
            this.showAlert('error', 'No puede seleccionar una fecha pasada');
            return;
        }

        this.datosCita.fecha = fecha;

        // Actualizar calendario
        document.querySelectorAll('.calendar-day').forEach(el => {
            el.classList.remove('selected');
        });
        event.target.closest('.calendar-day').classList.add('selected');

        // Cargar horarios disponibles
        this.cargarHorariosDisponibles();
    }

    cargarHorariosDisponibles() {
        const contenedor = document.getElementById('horariosDisponibles');
        if (!contenedor || !this.datosCita.oficina) return;

        // Generar horarios según la oficina
        const diaSemana = this.datosCita.fecha.getDay();
        const nombresDias = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
        const diaActual = nombresDias[diaSemana];

        const horarioOficina = this.datosCita.oficina.horarios[diaActual];

        if (!horarioOficina || !horarioOficina.abierto) {
            contenedor.innerHTML = `
                <div class="alert alert-warning">
                    <i class="fas fa-exclamation-triangle"></i> La oficina no atiende este día
                </div>
            `;
            return;
        }

        const horaApertura = parseInt(horarioOficina.apertura.split(':')[0]);
        const horaCierre = parseInt(horarioOficina.cierre.split(':')[0]);

        let horarios = [];
        for (let hora = horaApertura; hora < horaCierre; hora++) {
            // Cada hora hay turnos
            for (let minuto = 0; minuto < 60; minuto += 20) { // Turnos cada 20 minutos
                const horaStr = `${hora.toString().padStart(2, '0')}:${minuto.toString().padStart(2, '0')}`;
                // Simular disponibilidad aleatoria
                if (Math.random() > 0.4) {
                    horarios.push(horaStr);
                }
            }
        }

        contenedor.innerHTML = `
            <h6>Horarios Disponibles</h6>
            <div class="time-slots-grid">
                ${horarios.map(hora => `
                    <button class="time-slot" onclick="citasManager.seleccionarHorario('${hora}')">
                        ${hora}
                    </button>
                `).join('')}
            </div>
        `;
    }

    seleccionarHorario(hora) {
        this.datosCita.hora = hora;

        // Actualizar UI
        document.querySelectorAll('.time-slot').forEach(el => {
            el.classList.remove('selected');
        });
        event.target.classList.add('selected');

        // Habilitar botón de siguiente
        setTimeout(() => this.siguientePaso(), 300);
    }

    siguientePaso() {
        if (this.pasoActual < 4) {
            // Validar paso actual
            if (!this.validarPasoActual()) return;

            // Ocultar paso actual
            document.getElementById(`paso${this.getNombrePaso(this.pasoActual)}`)?.classList.add('d-none');

            // Actualizar progreso
            document.getElementById(`paso${this.pasoActual}`)?.classList.remove('active');
            this.pasoActual++;
            document.getElementById(`paso${this.pasoActual}`)?.classList.add('active');

            // Mostrar siguiente paso
            document.getElementById(`paso${this.getNombrePaso(this.pasoActual)}`)?.classList.remove('d-none');

            // Acciones específicas por paso
            if (this.pasoActual === 4) {
                this.prepararConfirmacion();
            }
        }
    }

    anteriorPaso() {
        if (this.pasoActual > 1) {
            // Ocultar paso actual
            document.getElementById(`paso${this.getNombrePaso(this.pasoActual)}`)?.classList.add('d-none');

            // Actualizar progreso
            document.getElementById(`paso${this.pasoActual}`)?.classList.remove('active');
            this.pasoActual--;
            document.getElementById(`paso${this.pasoActual}`)?.classList.add('active');

            // Mostrar paso anterior
            document.getElementById(`paso${this.getNombrePaso(this.pasoActual)}`)?.classList.remove('d-none');
        }
    }

    getNombrePaso(paso) {
        const nombres = {
            1: 'SeleccionOficina',
            2: 'SeleccionFecha',
            3: 'DatosPersonales',
            4: 'Confirmacion'
        };
        return nombres[paso] || '';
    }

    validarPasoActual() {
        switch(this.pasoActual) {
            case 1:
                if (!this.datosCita.oficina) {
                    this.showAlert('error', 'Debe seleccionar una oficina');
                    return false;
                }
                break;
            case 2:
                if (!this.datosCita.fecha || !this.datosCita.hora) {
                    this.showAlert('error', 'Debe seleccionar fecha y hora');
                    return false;
                }
                break;
            case 3:
                return this.validarFormularioDatos();
        }
        return true;
    }

    validarFormularioDatos() {
        let valido = true;
        const form = document.getElementById('datosCitaForm');

        // Validar campos requeridos
        const camposRequeridos = form.querySelectorAll('[required]');
        camposRequeridos.forEach(campo => {
            if (!campo.value.trim()) {
                campo.classList.add('is-invalid');
                valido = false;
            } else {
                campo.classList.remove('is-invalid');
            }
        });

        // Validar DNI
        const dni = document.getElementById('dniCita');
        if (dni && !/^\d{7,8}$/.test(dni.value.replace(/[-.\s]/g, ''))) {
            dni.classList.add('is-invalid');
            valido = false;
        }

        // Validar email
        const email = document.getElementById('emailCita');
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            email.classList.add('is-invalid');
            valido = false;
        }

        // Validar teléfono
        const telefono = document.getElementById('telefonoCita');
        if (telefono && !/^\d{10}$/.test(telefono.value.replace(/[-.\s()]/g, ''))) {
            telefono.classList.add('is-invalid');
            valido = false;
        }

        // Validar términos
        const aceptaTerminos = document.getElementById('aceptaTerminosCita');
        if (aceptaTerminos && !aceptaTerminos.checked) {
            this.showAlert('error', 'Debe aceptar los términos y condiciones');
            valido = false;
        }

        return valido;
    }

    prepararConfirmacion() {
        // Recopilar datos del formulario
        this.datosCita.nombre = document.getElementById('nombreCita')?.value;
        this.datosCita.dni = document.getElementById('dniCita')?.value;
        this.datosCita.email = document.getElementById('emailCita')?.value;
        this.datosCita.telefono = document.getElementById('telefonoCita')?.value;
        this.datosCita.motivo = document.getElementById('motivoCita')?.value;
        this.datosCita.comoSeEntero = document.getElementById('comoSeEntero')?.value;
        this.datosCita.preferenciaContacto = document.getElementById('preferenciaContacto')?.value;
        this.datosCita.recordatorioEmail = document.getElementById('recordatorioEmail')?.checked;
        this.datosCita.recordatorioSms = document.getElementById('recordatorioSms')?.checked;
        this.datosCita.confirmacionInmediata = document.getElementById('confirmacionInmediata')?.checked;

        // Generar número de cita
        this.datosCita.numeroCita = 'CIT-' + Date.now().toString().slice(-8);

        // Formatear fecha
        const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const fechaFormateada = this.datosCita.fecha.toLocaleDateString('es-AR', opciones);

        // Actualizar confirmación
        document.getElementById('numeroCitaGenerado').textContent = this.datosCita.numeroCita;
        document.getElementById('confirmacionOficina').textContent = this.datosCita.oficina.nombre;
        document.getElementById('confirmacionDireccion').textContent = this.datosCita.oficina.direccion;
        document.getElementById('confirmacionFecha').textContent = fechaFormateada;
        document.getElementById('confirmacionHora').textContent = this.datosCita.hora;
        document.getElementById('confirmacionSolicitante').textContent = this.datosCita.nombre;
        document.getElementById('confirmacionDNI').textContent = this.datosCita.dni;
        document.getElementById('confirmacionContacto').textContent = `${this.datosCita.email} / ${this.datosCita.telefono}`;
    }

    async confirmarCita() {
        // Mostrar loading
        this.showAlert('info', 'Confirmando cita...');

        // Simular confirmación
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Guardar cita
        const nuevaCita = {
            id: Date.now(),
            numero: this.datosCita.numeroCita,
            oficina: this.datosCita.oficina.nombre,
            direccion: this.datosCita.oficina.direccion,
            fecha: this.datosCita.fecha.toISOString(),
            hora: this.datosCita.hora,
            servicio: this.getNombreServicio(this.datosCita.servicio),
            solicitante: this.datosCita.nombre,
            dni: this.datosCita.dni,
            email: this.datosCita.email,
            telefono: this.datosCita.telefono,
            motivo: this.datosCita.motivo,
            estado: 'confirmada',
            creado: new Date().toISOString()
        };

        this.citasGuardadas.push(nuevaCita);
        localStorage.setItem('misCitas', JSON.stringify(this.citasGuardadas));

        // Ocultar confirmación y mostrar éxito
        document.getElementById('pasoConfirmacion')?.classList.add('d-none');
        document.getElementById('mensajeExitoCita')?.classList.remove('d-none');
        document.getElementById('codigoCitaFinal').textContent = this.datosCita.numeroCita;

        // Enviar confirmaciones si se solicitó
        if (this.datosCita.confirmacionInmediata) {
            this.enviarConfirmacion();
        }

        // Resetear proceso
        setTimeout(() => {
            this.resetearProceso();
        }, 5000);
    }

    enviarConfirmacion() {
        // Simular envío de email
        console.log('Enviando confirmación a:', this.datosCita.email);
        this.showAlert('success', 'Confirmación enviada a su email');
    }

    agregarCalendario() {
        // Crear enlace para agregar a Google Calendar
        const fechaInicio = new Date(this.datosCita.fecha);
        const [horas, minutos] = this.datosCita.hora.split(':');
        fechaInicio.setHours(parseInt(horas), parseInt(minutos));

        const fechaFin = new Date(fechaInicio);
        fechaFin.setMinutes(fechaFin.getMinutes() + 30); // 30 minutos de duración

        const urlGoogleCalendar = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Cita+Municipal&dates=${fechaInicio.toISOString().replace(/-|:|\.\d\d\d/g, '')}/${fechaFin.toISOString().replace(/-|:|\.\d\d\d/g, '')}&details=Cita+en+${encodeURIComponent(this.datosCita.oficina.nombre)}&location=${encodeURIComponent(this.datosCita.oficina.direccion)}`;

        window.open(urlGoogleCalendar, '_blank');
    }

    verMisCitas() {
        window.location.hash = '#/mis-citas';
    }

    nuevaCita() {
        this.resetearProceso();
        window.location.hash = '#/citas';
    }

    resetearProceso() {
        this.pasoActual = 1;
        this.datosCita = {};

        // Resetear progreso
        document.querySelectorAll('[id^="paso"]').forEach(el => {
            el.classList.remove('active');
        });
        document.getElementById('paso1')?.classList.add('active');

        // Ocultar todos los pasos menos el primero
        document.querySelectorAll('.step-content').forEach(el => {
            el.classList.add('d-none');
        });
        document.getElementById('pasoSeleccionOficina')?.classList.remove('d-none');

        // Limpiar formulario
        document.getElementById('datosCitaForm')?.reset();
        document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

        // Limpiar selección en calendario y horarios
        document.querySelectorAll('.calendar-day.selected, .time-slot.selected').forEach(el => {
            el.classList.remove('selected');
        });
    }

    showAlert(type, message) {
        const alertHTML = `
            <div class="alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed top-0 end-0 m-3" style="z-index: 9999;">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', alertHTML);

        setTimeout(() => {
            const alert = document.body.lastElementChild;
            if (alert && alert.classList.contains('alert')) {
                alert.remove();
            }
        }, 5000);
    }
}

// Inicializar cuando se carga el módulo
let citasManager;
document.addEventListener('DOMContentLoaded', () => {
    citasManager = new CitasManager();
});