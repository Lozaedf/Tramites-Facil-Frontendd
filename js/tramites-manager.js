// Gestor de Trámites Municipales
class TramitesManager {
    constructor() {
        this.tramites = [
            // Salud
            {
                id: 1,
                nombre: "Certificado Médico",
                categoria: "salud",
                descripcion: "Obtenga su certificado médico para presentaciones laborales o académicas",
                icono: "fa-file-medical",
                tiempo: "2-3 días hábiles",
                requisitos: ["DNI", "Formulario de solicitud", "Constancia de turno médico"],
                costo: "$500",
                popularidad: 95
            },
            {
                id: 2,
                nombre: "Carnet de Discapacidad",
                categoria: "salud",
                descripcion: "Trámite para obtener el certificado de discapacidad",
                icono: "fa-wheelchair",
                tiempo: "15 días hábiles",
                requisitos: ["DNI", "Certificados médicos", "Fotos 4x4"],
                costo: "Sin costo",
                popularidad: 85
            },
            // Educación
            {
                id: 3,
                nombre: "Certificado de Estudios",
                categoria: "educacion",
                descripcion: "Obtenga certificados de estudios primarios, secundarios o terciarios",
                icono: "fa-graduation-cap",
                tiempo: "5 días hábiles",
                requisitos: ["DNI", "Título original", "Constancia de finalización"],
                costo: "$300",
                popularidad: 90
            },
            {
                id: 4,
                nombre: "Beca Estudiantil",
                categoria: "educacion",
                descripcion: "Solicite becas para estudiantes de nivel inicial, primario o secundario",
                icono: "fa-award",
                tiempo: "30 días hábiles",
                requisitos: ["DNI del estudiante", "DNI de los padres", "Certificado de estudios", "Comprobante de ingresos"],
                costo: "Sin costo",
                popularidad: 88
            },
            // Comercio
            {
                id: 5,
                nombre: "Habilitación Comercial",
                categoria: "comercio",
                descripcion: "Tramite la habilitación para su local comercial",
                icono: "fa-store",
                tiempo: "10-15 días hábiles",
                requisitos: ["DNI", "Título de propiedad", "Planos", "Inspección municipal"],
                costo: "$2.500",
                popularidad: 82
            },
            {
                id: 6,
                nombre: "Libreta Sanitaria",
                categoria: "comercio",
                descripcion: "Obtenga su libreta sanitaria para manipular alimentos",
                icono: "fa-utensils",
                tiempo: "5 días hábiles",
                requisitos: ["DNI", "Certificado médico", "Fotos", "Curso de manipulación"],
                costo: "$800",
                popularidad: 75
            },
            // Construcción
            {
                id: 7,
                nombre: "Permiso de Obra",
                categoria: "construccion",
                descripcion: "Solicite permisos para obras menores o mayores",
                icono: "fa-hard-hat",
                tiempo: "7-10 días hábiles",
                requisitos: ["DNI", "Planos", "Título de propiedad", "Firma del profesional"],
                costo: "$1.800",
                popularidad: 70
            },
            {
                id: 8,
                nombre: "Certificado de Final de Obra",
                categoria: "construccion",
                descripcion: "Obtenga el certificado que avala la finalización de su obra",
                icono: "fa-check-circle",
                tiempo: "5 días hábiles",
                requisitos: ["DNI", "Permiso de obra", "Planos final", "Inspección final"],
                costo: "$1.200",
                popularidad: 65
            },
            // Vehículos
            {
                id: 9,
                nombre: "Cédula Verde",
                categoria: "vehiculos",
                descripcion: "Renueve su cédula verde de vehículo",
                icono: "fa-car",
                tiempo: "48 horas",
                requisitos: ["DNI", "Cédula anterior", "Verificación policial", "Seguro vigente"],
                costo: "$600",
                popularidad: 95
            },
            {
                id: 10,
                nombre: "Patente Vehicular",
                categoria: "vehiculos",
                descripcion: "Tramite su patente vehicular anual",
                icono: "fa-id-card",
                tiempo: "Inmediato",
                requisitos: ["DNI", "Cédula verde", "Seguro vigente", "Verificación vehicular"],
                costo: "Variable según vehículo",
                popularidad: 92
            },
            // Varios
            {
                id: 11,
                nombre: "Partida de Nacimiento",
                categoria: "varios",
                descripcion: "Obtenga copia de partida de nacimiento",
                icono: "fa-baby",
                tiempo: "48 horas",
                requisitos: ["DNI", "Datos del nacido", "DNI de los padres"],
                costo: "$150",
                popularidad: 88
            },
            {
                id: 12,
                nombre: "Certificado de Convivencia",
                categoria: "varios",
                descripcion: "Obtenga certificado de convivencia para trámites varios",
                icono: "fa-home",
                tiempo: "3 días hábiles",
                requisitos: ["DNI", "Comprobante de domicilio", "Testigos"],
                costo: "$200",
                popularidad: 78
            }
        ];

        this.tramiteSeleccionado = null;
        this.datosFormulario = {};
        this.init();
    }

    init() {
        this.cargarCatalogo();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Búsqueda
        document.getElementById('searchTramite')?.addEventListener('input', (e) => {
            this.filtrarTramites(e.target.value);
        });

        // Ordenamiento
        document.getElementById('ordenTramites')?.addEventListener('change', (e) => {
            this.ordenarTramites(e.target.value);
        });

        // Categorías
        document.getElementById('categoriaList')?.addEventListener('click', (e) => {
            if (e.target.closest('.list-group-item')) {
                e.preventDefault();
                this.seleccionarCategoria(e.target.closest('.list-group-item'));
            }
        });

        // Formulario
        document.getElementById('tramiteForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.enviarTramite();
        });
    }

    cargarCatalogo(categoria = 'todos') {
        const catalogo = document.getElementById('catalogoTramites');
        if (!catalogo) return;

        let tramitesFiltrados = categoria === 'todos'
            ? this.tramites
            : this.tramites.filter(t => t.categoria === categoria);

        catalogo.innerHTML = tramitesFiltrados.map(tramite => `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 shadow-sm tramite-card" data-id="${tramite.id}">
                    <div class="card-body">
                        <div class="d-flex align-items-center mb-3">
                            <div class="icon-circle bg-primary text-white me-3">
                                <i class="fas ${tramite.icono}"></i>
                            </div>
                            <div>
                                <h6 class="card-title mb-1">${tramite.nombre}</h6>
                                <small class="text-muted">
                                    <i class="fas fa-clock"></i> ${tramite.tiempo}
                                </small>
                            </div>
                        </div>
                        <p class="card-text text-muted small">${tramite.descripcion}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-light text-dark">${tramite.costo}</span>
                            <button class="btn btn-sm btn-primary" onclick="tramitesManager.seleccionarTramite(${tramite.id})">
                                Iniciar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Agregar animación de entrada
        const cards = catalogo.querySelectorAll('.tramite-card');
        cards.forEach((card, index) => {
            card.style.animation = `fadeInUp 0.3s ease ${index * 0.05}s`;
        });
    }

    seleccionarCategoria(element) {
        // Actualizar active
        document.querySelectorAll('#categoriaList .list-group-item').forEach(item => {
            item.classList.remove('active');
        });
        element.classList.add('active');

        // Filtrar por categoría
        const categoria = element.dataset.categoria;
        this.cargarCatalogo(categoria);
    }

    filtrarTramites(termino) {
        const cards = document.querySelectorAll('.tramite-card');
        const terminoLower = termino.toLowerCase();

        cards.forEach(card => {
            const titulo = card.querySelector('.card-title').textContent.toLowerCase();
            const descripcion = card.querySelector('.card-text').textContent.toLowerCase();

            if (titulo.includes(terminoLower) || descripcion.includes(terminoLower)) {
                card.style.display = '';
                card.style.animation = 'fadeIn 0.3s ease';
            } else {
                card.style.display = 'none';
            }
        });
    }

    ordenarTramites(criterio) {
        let tramitesOrdenados = [...this.tramites];

        switch(criterio) {
            case 'nombre':
                tramitesOrdenados.sort((a, b) => a.nombre.localeCompare(b.nombre));
                break;
            case 'popularidad':
                tramitesOrdenados.sort((a, b) => b.popularidad - a.popularidad);
                break;
            case 'tiempo':
                tramitesOrdenados.sort((a, b) => {
                    const tiempoA = parseInt(a.tiempo) || 999;
                    const tiempoB = parseInt(b.tiempo) || 999;
                    return tiempoA - tiempoB;
                });
                break;
        }

        this.tramites = tramitesOrdenados;
        this.cargarCatalogo();
    }

    seleccionarTramite(id) {
        this.tramiteSeleccionado = this.tramites.find(t => t.id === id);
        if (!this.tramiteSeleccionado) return;

        // Ocultar catálogo y mostrar formulario
        document.getElementById('catalogoTramites')?.classList.add('d-none');
        document.getElementById('formularioTramite')?.classList.remove('d-none');

        // Cargar datos del trámite
        document.getElementById('nombreTramiteSeleccionado').textContent = this.tramiteSeleccionado.nombre;
        document.getElementById('descripcionTramiteSeleccionado').textContent = this.tramiteSeleccionado.descripcion;
        document.getElementById('tituloFormulario').innerHTML = `
            <i class="fas ${this.tramiteSeleccionado.icono}"></i>
            ${this.tramiteSeleccionado.nombre}
        `;

        // Cargar campos específicos según el trámite
        this.cargarCamposEspecificos();
        this.cargarDocumentosRequeridos();

        // Scroll al formulario
        document.getElementById('formularioTramite')?.scrollIntoView({ behavior: 'smooth' });
    }

    cargarCamposEspecificos() {
        const contenedor = document.getElementById('camposEspecificos');
        if (!contenedor) return;

        let camposHTML = '<h6 class="mb-3">Información Adicional</h6>';

        // Campos según tipo de trámite
        switch(this.tramiteSeleccionado.categoria) {
            case 'salud':
                camposHTML += `
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label">Obra Social</label>
                            <input type="text" class="form-control" id="obraSocial">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Número de afiliado</label>
                            <input type="text" class="form-control" id="nroAfiliado">
                        </div>
                    </div>
                `;
                break;
            case 'educacion':
                camposHTML += `
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label">Institución Educativa</label>
                            <input type="text" class="form-control" id="institucion">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Año/Cursada</label>
                            <input type="text" class="form-control" id="cursada">
                        </div>
                    </div>
                `;
                break;
            case 'comercio':
                camposHTML += `
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label">Nombre del Comercio</label>
                            <input type="text" class="form-control" id="nombreComercio">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Rubro</label>
                            <select class="form-select" id="rubro">
                                <option value="">Seleccionar...</option>
                                <option value="alimentos">Alimentos</option>
                                <option value="ropa">Ropa y calzado</option>
                                <option value="electronica">Electrónica</option>
                                <option value="servicios">Servicios</option>
                                <option value="otros">Otros</option>
                            </select>
                        </div>
                    </div>
                `;
                break;
            case 'construccion':
                camposHTML += `
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <label class="form-label">Dirección de la Obra</label>
                            <input type="text" class="form-control" id="direccionObra">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">Tipo de Obra</label>
                            <select class="form-select" id="tipoObra">
                                <option value="">Seleccionar...</option>
                                <option value="menor">Obra Menor</option>
                                <option value="mayor">Obra Mayor</option>
                                <option value="ampliacion">Ampliación</option>
                                <option value="demolicion">Demolición</option>
                            </select>
                        </div>
                    </div>
                `;
                break;
            case 'vehiculos':
                camposHTML += `
                    <div class="row mb-3">
                        <div class="col-md-4">
                            <label class="form-label">Dominio del Vehículo</label>
                            <input type="text" class="form-control" id="dominio" placeholder="ABC123">
                        </div>
                        <div class="col-md-4">
                            <label class="form-label">Marca</label>
                            <input type="text" class="form-control" id="marcaVehiculo">
                        </div>
                        <div class="col-md-4">
                            <label class="form-label">Modelo</label>
                            <input type="text" class="form-control" id="modeloVehiculo">
                        </div>
                    </div>
                `;
                break;
        }

        contenedor.innerHTML = camposHTML;
    }

    cargarDocumentosRequeridos() {
        const contenedor = document.getElementById('documentosRequeridos');
        if (!contenedor || !this.tramiteSeleccionado) return;

        const documentosHTML = this.tramiteSeleccionado.requisitos.map((req, index) => `
            <div class="d-flex align-items-center mb-2">
                <i class="fas fa-file-upload text-primary me-2"></i>
                <span class="flex-grow-1">${req}</span>
                <button type="button" class="btn btn-sm btn-outline-primary" onclick="tramitesManager.abrirModalDocumento(${index})">
                    Subir
                </button>
            </div>
        `).join('');

        contenedor.innerHTML = documentosHTML;
    }

    abrirModalDocumento(index) {
        // Simular carga de documento
        const modal = new bootstrap.Modal(document.getElementById('documentoModal'));
        modal.show();
    }

    subirDocumento() {
        // Simulación de carga
        const progressBar = document.querySelector('#documentoModal .progress-bar');
        const progress = document.querySelector('#documentoModal .progress');

        progress.style.display = 'block';
        let width = 0;

        const interval = setInterval(() => {
            width += 20;
            progressBar.style.width = width + '%';

            if (width >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    bootstrap.Modal.getInstance(document.getElementById('documentoModal')).hide();
                    progress.style.display = 'none';
                    progressBar.style.width = '0%';

                    // Mostrar éxito
                    this.showAlert('success', 'Documento subido correctamente');
                }, 500);
            }
        }, 200);
    }

    guardarBorrador() {
        // Recopilar datos del formulario
        this.recopilarDatosFormulario();

        // Guardar en localStorage
        const borrador = {
            tramiteId: this.tramiteSeleccionado?.id,
            datos: this.datosFormulario,
            fecha: new Date().toISOString()
        };

        localStorage.setItem('tramiteBorrador', JSON.stringify(borrador));
        this.showAlert('success', 'Borrador guardado correctamente');
    }

    recopilarDatosFormulario() {
        this.datosFormulario = {
            nombreCompleto: document.getElementById('nombreCompleto')?.value,
            dni: document.getElementById('dni')?.value,
            email: document.getElementById('email')?.value,
            telefono: document.getElementById('telefono')?.value,
            aceptaTerminos: document.getElementById('aceptaTerminos')?.checked
        };

        // Agregar campos específicos
        if (this.tramiteSeleccionado) {
            switch(this.tramiteSeleccionado.categoria) {
                case 'salud':
                    this.datosFormulario.obraSocial = document.getElementById('obraSocial')?.value;
                    this.datosFormulario.nroAfiliado = document.getElementById('nroAfiliado')?.value;
                    break;
                case 'educacion':
                    this.datosFormulario.institucion = document.getElementById('institucion')?.value;
                    this.datosFormulario.cursada = document.getElementById('cursada')?.value;
                    break;
                // ... otros casos
            }
        }
    }

    async enviarTramite() {
        // Validar formulario
        if (!this.validarFormulario()) return;

        // Recopilar datos
        this.recopilarDatosFormulario();

        // Mostrar loading
        const submitBtn = document.querySelector('#tramiteForm button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Enviando...';

        // Simular envío
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Generar número de seguimiento
        const numeroSeguimiento = 'TRM-' + Date.now().toString().slice(-8);

        // Ocultar formulario y mostrar confirmación
        document.getElementById('formularioTramite')?.classList.add('d-none');
        document.getElementById('confirmacionTramite')?.classList.remove('d-none');
        document.getElementById('numeroSeguimiento').textContent = numeroSeguimiento;

        // Guardar en localStorage (simulación)
        const tramitesGuardados = JSON.parse(localStorage.getItem('misTramites') || '[]');
        tramitesGuardados.push({
            id: Date.now(),
            tramite: this.tramiteSeleccionado.nombre,
            numero: numeroSeguimiento,
            fecha: new Date().toISOString(),
            estado: 'En proceso',
            datos: this.datosFormulario
        });
        localStorage.setItem('misTramites', JSON.stringify(tramitesGuardados));

        // Limpiar borrador
        localStorage.removeItem('tramiteBorrador');

        // Restaurar botón
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Mostrar notificación
        this.showAlert('success', 'Trámite enviado correctamente');
    }

    validarFormulario() {
        let valido = true;
        const form = document.getElementById('tramiteForm');

        // Validación básica de campos requeridos
        const camposRequeridos = form.querySelectorAll('[required]');
        camposRequeridos.forEach(campo => {
            if (!campo.value.trim()) {
                campo.classList.add('is-invalid');
                valido = false;
            } else {
                campo.classList.remove('is-invalid');
            }
        });

        // Validación de email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email && !emailRegex.test(email.value)) {
            email.classList.add('is-invalid');
            valido = false;
        }

        // Validación de DNI
        const dni = document.getElementById('dni');
        if (dni && !/^\d{7,8}$/.test(dni.value.replace(/[-.\s]/g, ''))) {
            dni.classList.add('is-invalid');
            valido = false;
        }

        // Validación de términos
        const aceptaTerminos = document.getElementById('aceptaTerminos');
        if (aceptaTerminos && !aceptaTerminos.checked) {
            this.showAlert('error', 'Debe aceptar los términos y condiciones');
            valido = false;
        }

        return valido;
    }

    cancelarFormulario() {
        // Confirmar si hay datos sin guardar
        if (Object.keys(this.datosFormulario).length > 0) {
            if (!confirm('¿Está seguro que desea cancelar? Los datos no guardados se perderán.')) {
                return;
            }
        }

        // Resetear formulario
        document.getElementById('formularioTramite')?.classList.add('d-none');
        document.getElementById('catalogoTramites')?.classList.remove('d-none');
        document.getElementById('tramiteForm')?.reset();
        document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));

        this.tramiteSeleccionado = null;
        this.datosFormulario = {};
    }

    verSeguimiento() {
        window.location.hash = '#/seguimiento';
    }

    nuevoTramite() {
        document.getElementById('confirmacionTramite')?.classList.add('d-none');
        document.getElementById('catalogoTramites')?.classList.remove('d-none');
        this.tramiteSeleccionado = null;
        this.datosFormulario = {};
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

// Inicializar cuando se carga el módulo
let tramitesManager;
document.addEventListener('DOMContentLoaded', () => {
    tramitesManager = new TramitesManager();
});