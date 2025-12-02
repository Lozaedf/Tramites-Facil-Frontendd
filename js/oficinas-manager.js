// Gestor de Oficinas Municipales
class OficinasManager {
    constructor() {
        this.oficinas = [
            {
                id: 1,
                nombre: "Municipalidad Central",
                tipo: "municipal",
                direccion: "Av. Rivadavia 1234",
                codigoPostal: "1650",
                telefono: "4200-0000",
                email: "info@municipalidad.gob.ar",
                web: "https://municipalidad.gob.ar",
                latitud: -34.603683,
                longitud: -58.381557,
                zona: "centro",
                servicios: ["tramites", "comercio", "hacienda", "urbanismo"],
                horarios: {
                    lunes: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    martes: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    miercoles: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    jueves: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    viernes: { abierto: true, apertura: "08:00", cierre: "17:00" },
                    sabado: { abierto: false, apertura: "", cierre: "" }
                },
                capacidad: 100,
                tiempoAtencion: 20,
                turnosDia: 200,
                calificacion: 4.5,
                imagenes: ["oficina1.jpg", "oficina2.jpg"]
            },
            {
                id: 2,
                nombre: "Centro de Salud Municipal",
                tipo: "municipal",
                direccion: "Calle Mitre 567",
                codigoPostal: "1650",
                telefono: "4200-1111",
                email: "salud@municipalidad.gob.ar",
                web: "",
                latitud: -34.607383,
                longitud: -58.395557,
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
                capacidad: 50,
                tiempoAtencion: 30,
                turnosDia: 150,
                calificacion: 4.2,
                imagenes: ["salud1.jpg"]
            },
            {
                id: 3,
                nombre: "Dirección de Educación",
                tipo: "municipal",
                direccion: "Belgrano 789",
                codigoPostal: "1650",
                telefono: "4200-2222",
                email: "educacion@municipalidad.gob.ar",
                web: "",
                latitud: -34.598383,
                longitud: -58.376557,
                zona: "centro",
                servicios: ["educacion"],
                horarios: {
                    lunes: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    martes: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    miercoles: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    jueves: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    viernes: { abierto: true, apertura: "08:30", cierre: "16:30" },
                    sabado: { abierto: false, apertura: "", cierre: "" }
                },
                capacidad: 40,
                tiempoAtencion: 25,
                turnosDia: 120,
                calificacion: 4.0,
                imagenes: ["educacion1.jpg", "educacion2.jpg"]
            },
            {
                id: 4,
                nombre: "Centro de Gestión Zona Sur",
                tipo: "municipal",
                direccion: "San Martín 2345",
                codigoPostal: "1650",
                telefono: "4200-3333",
                email: "zonasur@municipalidad.gob.ar",
                web: "",
                latitud: -34.620383,
                longitud: -58.381557,
                zona: "sur",
                servicios: ["tramites", "comercio", "hacienda"],
                horarios: {
                    lunes: { abierto: true, apertura: "08:00", cierre: "16:00" },
                    martes: { abierto: true, apertura: "08:00", cierre: "16:00" },
                    miercoles: { abierto: true, apertura: "08:00", cierre: "16:00" },
                    jueves: { abierto: true, apertura: "08:00", cierre: "16:00" },
                    viernes: { abierto: true, apertura: "08:00", cierre: "16:00" },
                    sabado: { abierto: false, apertura: "", cierre: "" }
                },
                capacidad: 60,
                tiempoAtencion: 18,
                turnosDia: 180,
                calificacion: 4.3,
                imagenes: ["centrosur1.jpg"]
            },
            {
                id: 5,
                nombre: "Registro Nacional de las Personas",
                tipo: "nacional",
                direccion: "Paseo Colon 234",
                codigoPostal: "1650",
                telefono: "4200-4444",
                email: "",
                web: "https://www.argentina.gob.ar/renaper",
                latitud: -34.613383,
                longitud: -58.372557,
                zona: "centro",
                servicios: ["dni"],
                horarios: {
                    lunes: { abierto: true, apertura: "07:00", cierre: "13:00" },
                    martes: { abierto: true, apertura: "07:00", cierre: "13:00" },
                    miercoles: { abierto: true, apertura: "07:00", cierre: "13:00" },
                    jueves: { abierto: true, apertura: "07:00", cierre: "13:00" },
                    viernes: { abierto: true, apertura: "07:00", cierre: "13:00" },
                    sabado: { abierto: false, apertura: "", cierre: "" }
                },
                capacidad: 80,
                tiempoAtencion: 15,
                turnosDia: 240,
                calificacion: 3.8,
                imagenes: ["renaper1.jpg"]
            }
        ];

        this.vistaActual = 'lista';
        this.oficinasFiltradas = [...this.oficinas];
        this.init();
    }

    init() {
        this.cargarOficinas();
        this.setupEventListeners();
        this.setupDropZone();
    }

    setupEventListeners() {
        // Búsqueda
        document.getElementById('searchOficina')?.addEventListener('input', (e) => {
            this.filtrarOficinas();
        });

        // Filtros
        document.getElementById('filtroServicio')?.addEventListener('change', () => {
            this.filtrarOficinas();
        });

        document.getElementById('filtroZona')?.addEventListener('change', () => {
            this.filtrarOficinas();
        });
    }

    setupDropZone() {
        const dropZone = document.getElementById('dropZone');
        const fileInput = document.getElementById('fotosOficina');

        if (!dropZone || !fileInput) return;

        dropZone.addEventListener('click', () => fileInput.click());

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('bg-light');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('bg-light');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('bg-light');
            this.manejarArchivos(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
            this.manejarArchivos(e.target.files);
        });
    }

    manejarArchivos(files) {
        const preview = document.getElementById('previewFotos');
        if (!preview) return;

        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const col = document.createElement('div');
                    col.className = 'col-md-4 mb-2';
                    col.innerHTML = `
                        <div class="position-relative">
                            <img src="${e.target.result}" class="img-fluid rounded" alt="Vista previa">
                            <button type="button" class="btn btn-sm btn-danger position-absolute top-0 end-0 m-1"
                                    onclick="this.parentElement.parentElement.remove()">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    preview.appendChild(col);
                };
                reader.readAsDataURL(file);
            }
        });
    }

    cargarOficinas() {
        this.renderizarOficinas();
        this.actualizarContador();
        this.marcarEnMapa();
    }

    renderizarOficinas() {
        const contenedor = document.getElementById('listaOficinas');
        if (!contenedor) return;

        const esVistaGrid = this.vistaActual === 'grid';

        contenedor.innerHTML = this.oficinasFiltradas.map(oficina => {
            if (esVistaGrid) {
                return `
                    <div class="col-12 mb-3">
                        <div class="card oficina-card h-100" data-id="${oficina.id}">
                            <div class="card-body">
                                <div class="d-flex justify-content-between align-items-start mb-2">
                                    <h6 class="card-title mb-0">${oficina.nombre}</h6>
                                    <span class="badge bg-info">${this.getTipoOficina(oficina.tipo)}</span>
                                </div>
                                <p class="card-text small text-muted">
                                    <i class="fas fa-map-marker-alt"></i> ${oficina.direccion}
                                </p>
                                <div class="d-flex flex-wrap gap-1 mb-2">
                                    ${oficina.servicios.map(serv => `
                                        <span class="badge bg-light text-dark">${this.getNombreServicio(serv)}</span>
                                    `).join('')}
                                </div>
                                <div class="d-flex justify-content-between align-items-center">
                                    <div class="small">
                                        <i class="fas fa-star text-warning"></i> ${oficina.calificacion}
                                    </div>
                                    <button class="btn btn-sm btn-primary" onclick="oficinasManager.verDetalles(${oficina.id})">
                                        Ver más
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                return `
                    <div class="col-12 mb-3">
                        <div class="card oficina-card" data-id="${oficina.id}">
                            <div class="card-body p-3">
                                <div class="row align-items-center">
                                    <div class="col-md-8">
                                        <div class="d-flex align-items-center mb-2">
                                            <h6 class="mb-0 me-2">${oficina.nombre}</h6>
                                            <span class="badge bg-info">${this.getTipoOficina(oficina.tipo)}</span>
                                        </div>
                                        <p class="text-muted small mb-2">
                                            <i class="fas fa-map-marker-alt"></i> ${oficina.direccion}
                                            <br>
                                            <i class="fas fa-phone"></i> ${oficina.telefono}
                                            ${oficina.email ? `<br><i class="fas fa-envelope"></i> ${oficina.email}` : ''}
                                        </p>
                                        <div class="d-flex flex-wrap gap-1">
                                            ${oficina.servicios.slice(0, 3).map(serv => `
                                                <span class="badge bg-light text-dark small">${this.getNombreServicio(serv)}</span>
                                            `).join('')}
                                            ${oficina.servicios.length > 3 ? `
                                                <span class="badge bg-secondary small">+${oficina.servicios.length - 3}</span>
                                            ` : ''}
                                        </div>
                                    </div>
                                    <div class="col-md-4 text-end">
                                        <div class="mb-2">
                                            <i class="fas fa-star text-warning"></i> ${oficina.calificacion}
                                        </div>
                                        <div class="d-grid gap-2">
                                            <button class="btn btn-sm btn-outline-primary" onclick="oficinasManager.verDetalles(${oficina.id})">
                                                <i class="fas fa-info-circle"></i> Detalles
                                            </button>
                                            <button class="btn btn-sm btn-primary" onclick="oficinasManager.sacarTurno(${oficina.id})">
                                                <i class="fas fa-calendar-plus"></i> Turno
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }
        }).join('');

        // Agregar animación de entrada
        const cards = contenedor.querySelectorAll('.oficina-card');
        cards.forEach((card, index) => {
            card.style.animation = `fadeInUp 0.3s ease ${index * 0.05}s`;
        });
    }

    cambiarVista(tipo) {
        this.vistaActual = tipo;

        // Actualizar botones
        document.querySelectorAll('[onclick*="cambiarVista"]').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[onclick="oficinasManager.cambiarVista('${tipo}')"]`)?.classList.add('active');

        // Re-renderizar
        this.renderizarOficinas();
    }

    filtrarOficinas() {
        const busqueda = document.getElementById('searchOficina')?.value.toLowerCase() || '';
        const servicio = document.getElementById('filtroServicio')?.value || '';
        const zona = document.getElementById('filtroZona')?.value || '';

        this.oficinasFiltradas = this.oficinas.filter(oficina => {
            const coincideBusqueda = !busqueda ||
                oficina.nombre.toLowerCase().includes(busqueda) ||
                oficina.direccion.toLowerCase().includes(busqueda);

            const coincideServicio = !servicio || oficina.servicios.includes(servicio);

            const coincideZona = !zona || oficina.zona === zona;

            return coincideBusqueda && coincideServicio && coincideZona;
        });

        this.renderizarOficinas();
        this.actualizarContador();
    }

    actualizarContador() {
        const contador = document.getElementById('contadorOficinas');
        if (contador) {
            contador.textContent = this.oficinasFiltradas.length;
        }
    }

    getTipoOficina(tipo) {
        const tipos = {
            municipal: 'Municipal',
            provincial: 'Provincial',
            nacional: 'Nacional',
            privada: 'Privada'
        };
        return tipos[tipo] || tipo;
    }

    getNombreServicio(servicio) {
        const nombres = {
            tramites: 'Trámites',
            salud: 'Salud',
            educacion: 'Educación',
            comercio: 'Comercio',
            hacienda: 'Hacienda',
            urbanismo: 'Urbanismo',
            dni: 'DNI'
        };
        return nombres[servicio] || servicio;
    }

    verDetalles(id) {
        const oficina = this.oficinas.find(o => o.id === id);
        if (!oficina) return;

        // Llenar modal con detalles
        document.getElementById('tituloDetalleOficina').innerHTML = `
            <i class="fas fa-building"></i> ${oficina.nombre}
        `;

        const contenido = document.getElementById('contenidoDetalleOficina');
        contenido.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <h6 class="mb-3">Información General</h6>
                    <p><strong>Dirección:</strong> ${oficina.direccion}</p>
                    <p><strong>Teléfono:</strong> ${oficina.telefono}</p>
                    ${oficina.email ? `<p><strong>Email:</strong> ${oficina.email}</p>` : ''}
                    ${oficina.web ? `<p><strong>Web:</strong> <a href="${oficina.web}" target="_blank">${oficina.web}</a></p>` : ''}
                    <p><strong>Tipo:</strong> ${this.getTipoOficina(oficina.tipo)}</p>
                    <p><strong>Zona:</strong> ${oficina.zona.charAt(0).toUpperCase() + oficina.zona.slice(1)}</p>
                </div>
                <div class="col-md-6">
                    <h6 class="mb-3">Servicios</h6>
                    <div class="d-flex flex-wrap gap-1 mb-3">
                        ${oficina.servicios.map(serv => `
                            <span class="badge bg-primary">${this.getNombreServicio(serv)}</span>
                        `).join('')}
                    </div>
                    <p><strong>Capacidad:</strong> ${oficina.capacidad} personas</p>
                    <p><strong>Tiempo promedio:</strong> ${oficina.tiempoAtencion} min</p>
                    <p><strong>Turnos por día:</strong> ${oficina.turnosDia}</p>
                    <p><strong>Calificación:</strong>
                        <span class="text-warning">
                            ${'★'.repeat(Math.floor(oficina.calificacion))}${'☆'.repeat(5 - Math.floor(oficina.calificacion))}
                        </span> ${oficina.calificacion}
                    </p>
                </div>
            </div>
            <div class="row mt-3">
                <div class="col-12">
                    <h6 class="mb-3">Horarios de Atención</h6>
                    <div class="table-responsive">
                        <table class="table table-sm">
                            <thead>
                                <tr>
                                    <th>Día</th>
                                    <th>Horario</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${Object.entries(oficina.horarios).map(([dia, info]) => `
                                    <tr>
                                        <td>${dia.charAt(0).toUpperCase() + dia.slice(1)}</td>
                                        <td>${info.abierto ? `${info.apertura} - ${info.cierre}` : 'Cerrado'}</td>
                                        <td>
                                            ${info.abierto
                                                ? '<span class="badge bg-success">Abierto</span>'
                                                : '<span class="badge bg-secondary">Cerrado</span>'}
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            ${oficina.imagenes && oficina.imagenes.length > 0 ? `
                <div class="row mt-3">
                    <div class="col-12">
                        <h6 class="mb-3">Fotografías</h6>
                        <div class="row g-2">
                            ${oficina.imagenes.map(img => `
                                <div class="col-md-4">
                                    <img src="https://via.placeholder.com/300x200?text=${img}" class="img-fluid rounded" alt="${oficina.nombre}">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            ` : ''}
        `;

        // Configurar botón de sacar turno
        document.getElementById('btnSacarTurno').onclick = () => {
            bootstrap.Modal.getInstance(document.getElementById('detalleOficinaModal')).hide();
            this.sacarTurno(id);
        };

        // Mostrar modal
        const modal = new bootstrap.Modal(document.getElementById('detalleOficinaModal'));
        modal.show();
    }

    sacarTurno(id) {
        // Guardar oficina seleccionada y redirigir a citas
        localStorage.setItem('oficinaSeleccionadaCita', JSON.stringify({ id }));
        window.location.hash = '#/citas';
    }

    mostrarFormularioRegistro() {
        const modal = new bootstrap.Modal(document.getElementById('registroOficinaModal'));
        modal.show();
    }

    obtenerCoordenadas() {
        // Simular obtención de coordenadas desde el mapa
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((position) => {
                document.getElementById('latitud').value = position.coords.latitude;
                document.getElementById('longitud').value = position.coords.longitude;
                this.showAlert('success', 'Coordenadas obtenidas desde su ubicación actual');
            }, () => {
                // Coordenadas por defecto (Centro de la ciudad)
                document.getElementById('latitud').value = '-34.603683';
                document.getElementById('longitud').value = '-58.381557';
                this.showAlert('info', 'Se usaron coordenadas por defecto (Centro de la ciudad)');
            });
        } else {
            this.showAlert('error', 'Su navegador no soporta geolocalización');
        }
    }

    async registrarOficina() {
        // Validar formulario
        if (!this.validarFormularioOficina()) return;

        // Recopilar datos
        const nuevaOficina = this.recopilarDatosOficina();

        // Simular guardado
        const modal = bootstrap.Modal.getInstance(document.getElementById('registroOficinaModal'));
        modal.hide();

        // Mostrar loading
        this.showAlert('info', 'Registrando oficina...');

        await new Promise(resolve => setTimeout(resolve, 2000));

        // Agregar a la lista
        nuevaOficina.id = Date.now();
        nuevaOficina.calificacion = 0;
        nuevaOficina.imagenes = [];

        this.oficinas.push(nuevaOficina);
        this.oficinasFiltradas = [...this.oficinas];

        // Recargar vista
        this.cargarOficinas();

        // Mostrar éxito
        this.showAlert('success', 'Oficina registrada correctamente');
    }

    validarFormularioOficina() {
        let valido = true;
        const form = document.getElementById('oficinaRegistroForm');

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

        // Validar email si se proporciona
        const email = document.getElementById('emailOficina');
        if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            email.classList.add('is-invalid');
            valido = false;
        }

        // Validar que al menos un servicio esté seleccionado
        const servicios = form.querySelectorAll('#serviciosOficina input:checked');
        if (servicios.length === 0) {
            this.showAlert('error', 'Debe seleccionar al menos un servicio');
            valido = false;
        }

        return valido;
    }

    recopilarDatosOficina() {
        const horarios = {};
        const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

        dias.forEach(dia => {
            horarios[dia] = {
                abierto: document.getElementById(`${dia}Abierto`)?.checked || false,
                apertura: document.getElementById(`horario${dia.charAt(0).toUpperCase() + dia.slice(1)}Inicio`)?.value || '',
                cierre: document.getElementById(`horario${dia.charAt(0).toUpperCase() + dia.slice(1)}Fin`)?.value || ''
            };
        });

        const servicios = [];
        document.querySelectorAll('#serviciosOficina input:checked').forEach(checkbox => {
            servicios.push(checkbox.value);
        });

        return {
            nombre: document.getElementById('nombreOficina')?.value,
            tipo: document.getElementById('tipoOficina')?.value,
            direccion: document.getElementById('direccionOficina')?.value,
            codigoPostal: document.getElementById('codigoPostal')?.value,
            telefono: document.getElementById('telefonoOficina')?.value,
            email: document.getElementById('emailOficina')?.value,
            web: document.getElementById('webOficina')?.value,
            latitud: parseFloat(document.getElementById('latitud')?.value) || 0,
            longitud: parseFloat(document.getElementById('longitud')?.value) || 0,
            zona: this.determinarZona(parseFloat(document.getElementById('latitud')?.value || 0),
                                       parseFloat(document.getElementById('longitud')?.value || 0)),
            servicios: servicios,
            horarios: horarios,
            capacidad: parseInt(document.getElementById('capacidadMaxima')?.value) || 50,
            tiempoAtencion: parseInt(document.getElementById('tiempoAtencion')?.value) || 15,
            turnosDia: parseInt(document.getElementById('turnosDia')?.value) || 100
        };
    }

    determinarZona(lat, lng) {
        // Lógica simple para determinar la zona según coordenadas
        // Esto debería ajustarse según la geografía real de la ciudad
        if (lat > -34.60) return 'norte';
        if (lat < -34.62) return 'sur';
        if (lng > -58.38) return 'este';
        if (lng < -58.39) return 'oeste';
        return 'centro';
    }

    guardarBorrador() {
        const datos = this.recopilarDatosOficina();
        localStorage.setItem('borradorOficina', JSON.stringify(datos));
        this.showAlert('success', 'Borrador guardado correctamente');
    }

    usarMiUbicacion() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;

                // Ordenar oficinas por distancia
                this.oficinasFiltradas.sort((a, b) => {
                    const distA = this.calcularDistancia(latitude, longitude, a.latitud, a.longitud);
                    const distB = this.calcularDistancia(latitude, longitude, b.latitud, b.longitud);
                    return distA - distB;
                });

                this.renderizarOficinas();
                this.showAlert('success', 'Oficinas ordenadas por distancia');
            }, () => {
                this.showAlert('error', 'No se pudo obtener su ubicación');
            });
        } else {
            this.showAlert('error', 'Su navegador no soporta geolocalización');
        }
    }

    calcularDistancia(lat1, lon1, lat2, lon2) {
        // Fórmula de Haversine para calcular distancia entre dos puntos
        const R = 6371; // Radio de la Tierra en km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a =
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }

    marcarEnMapa() {
        // Simular marcado en mapa
        // En una implementación real, esto integraría con Google Maps o Leaflet
        console.log('Marcando oficinas en el mapa...');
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
let oficinasManager;
document.addEventListener('DOMContentLoaded', () => {
    oficinasManager = new OficinasManager();
});