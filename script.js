// ===== VARIABLES GLOBALES =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const header = document.getElementById('header');
const form = document.getElementById('contactForm');

// ===== NAVEGACIÓN MÓVIL =====
hamburger.addEventListener('click', function() {
    navbar.classList.toggle('active');
    
    // Animación del hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navbar.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'rotate(0) translate(0, 0)';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'rotate(0) translate(0, 0)';
    }
});

// Cerrar menú móvil al hacer clic en un enlace
document.querySelectorAll('#navbar a').forEach(function(link) {
    link.addEventListener('click', function() {
        navbar.classList.remove('active');
        
        // Resetear hamburger
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'rotate(0) translate(0, 0)';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'rotate(0) translate(0, 0)';
    });
});

// ===== FUNCIÓN PARA SCROLL SUAVE A SECCIONES =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = header.offsetHeight;
        const sectionPosition = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: sectionPosition,
            behavior: 'smooth'
        });
    }
}

// ===== REGLAS DE VALIDACIÓN DEL FORMULARIO =====
const validationRules = {
    nombre: {
        required: true,
        minLength: 2,
        pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
        message: 'El nombre debe contener solo letras y tener al menos 2 caracteres'
    },
    email: {
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Por favor ingresa un email válido'
    },
    telefono: {
        pattern: /^[\d\s\-\+\(\)]+$/,
        minLength: 10,
        message: 'El teléfono debe tener al menos 10 dígitos y solo números'
    },
    mensaje: {
        required: true,
        minLength: 10,
        maxLength: 500,
        message: 'El mensaje debe tener entre 10 y 500 caracteres'
    },
    terminos: {
        required: true,
        message: 'Debes aceptar los términos y condiciones'
    }
};

// ===== FUNCIÓN DE VALIDACIÓN INDIVIDUAL =====
function validateField(fieldName, value) {
    const rules = validationRules[fieldName];
    if (!rules) return { isValid: true };

    // Campo requerido
    if (rules.required && (!value || value.trim() === '')) {
        return {
            isValid: false,
            message: 'Este campo es obligatorio'
        };
    }

    // Si el campo está vacío y no es requerido, es válido
    if (!value || value.trim() === '') {
        return { isValid: true };
    }

    // Longitud mínima
    if (rules.minLength && value.length < rules.minLength) {
        return {
            isValid: false,
            message: rules.message || 'Mínimo ' + rules.minLength + ' caracteres'
        };
    }

    // Longitud máxima
    if (rules.maxLength && value.length > rules.maxLength) {
        return {
            isValid: false,
            message: rules.message || 'Máximo ' + rules.maxLength + ' caracteres'
        };
    }

    // Patrón
    if (rules.pattern && !rules.pattern.test(value)) {
        return {
            isValid: false,
            message: rules.message
        };
    }

    return { isValid: true };
}

// ===== FUNCIONES PARA MOSTRAR ESTADOS DE VALIDACIÓN =====
function showFieldError(fieldName, message) {
    const input = document.querySelector('input[name="' + fieldName + '"], textarea[name="' + fieldName + '"], input[name="' + fieldName + '"][type="checkbox"]');
    const formGroup = input.closest('.form-group');
    const errorSpan = formGroup.querySelector('.error-message');
    
    formGroup.classList.add('error');
    formGroup.classList.remove('success');
    errorSpan.textContent = message;
    errorSpan.classList.add('show');
}

function showFieldSuccess(fieldName) {
    const input = document.querySelector('input[name="' + fieldName + '"], textarea[name="' + fieldName + '"], input[name="' + fieldName + '"][type="checkbox"]');
    const formGroup = input.closest('.form-group');
    const errorSpan = formGroup.querySelector('.error-message');
    
    formGroup.classList.remove('error');
    formGroup.classList.add('success');
    errorSpan.classList.remove('show');
}

function clearFieldValidation(fieldName) {
    const input = document.querySelector('input[name="' + fieldName + '"], textarea[name="' + fieldName + '"], input[name="' + fieldName + '"][type="checkbox"]');
    const formGroup = input.closest('.form-group');
    const errorSpan = formGroup.querySelector('.error-message');
    
    formGroup.classList.remove('error', 'success');
    errorSpan.classList.remove('show');
}

// ===== VALIDACIÓN EN TIEMPO REAL =====
form.addEventListener('input', function(e) {
    const fieldName = e.target.name;
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    
    if (fieldName === 'terminos') {
        if (value) {
            showFieldSuccess(fieldName);
        } else {
            clearFieldValidation(fieldName);
        }
        return;
    }

    const validation = validateField(fieldName, value);
    
    if (value.trim() === '') {
        clearFieldValidation(fieldName);
    } else if (validation.isValid) {
        showFieldSuccess(fieldName);
    } else {
        showFieldError(fieldName, validation.message);
    }
});

// ===== EVENTO BLUR PARA VALIDACIÓN =====
form.addEventListener('blur', function(e) {
    const fieldName = e.target.name;
    if (fieldName && validationRules[fieldName]) {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        
        if (fieldName === 'terminos') {
            if (!value && validationRules[fieldName].required) {
                showFieldError(fieldName, validationRules[fieldName].message);
            }
            return;
        }

        const validation = validateField(fieldName, value);
        if (!validation.isValid) {
            showFieldError(fieldName, validation.message);
        }
    }
}, true);

// ===== MANEJO DEL ENVÍO DEL FORMULARIO =====
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const formData = new FormData(form);
    const data = {};
    let hasErrors = false;

    // Validar todos los campos
    for (const [fieldName, value] of formData.entries()) {
        data[fieldName] = value;
        
        if (fieldName === 'terminos') {
            if (!form.querySelector('input[name="' + fieldName + '"]').checked) {
                showFieldError(fieldName, validationRules[fieldName].message);
                hasErrors = true;
            } else {
                showFieldSuccess(fieldName);
            }
            continue;
        }
        
        const validation = validateField(fieldName, value);
        if (!validation.isValid) {
            showFieldError(fieldName, validation.message);
            hasErrors = true;
        } else {
            showFieldSuccess(fieldName);
        }
    }

    // Verificar campos requeridos que no se enviaron
    Object.keys(validationRules).forEach(function(fieldName) {
        if (validationRules[fieldName].required && !data[fieldName]) {
            if (fieldName === 'terminos') {
                if (!form.querySelector('input[name="' + fieldName + '"]').checked) {
                    showFieldError(fieldName, validationRules[fieldName].message);
                    hasErrors = true;
                }
            } else {
                showFieldError(fieldName, 'Este campo es obligatorio');
                hasErrors = true;
            }
        }
    });

    if (hasErrors) {
        // Scroll al primer error
        const firstError = form.querySelector('.form-group.error');
        if (firstError) {
            firstError.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' 
            });
        }
        return;
    }

    // Simular envío del formulario
    submitForm(data);
});

// ===== FUNCIÓN PARA SIMULAR ENVÍO =====
async function submitForm(data) {
    const submitBtn = form.querySelector('.submit-btn');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    try {
        // Simular llamada a API (2 segundos de espera)
        await new Promise(function(resolve) {
            setTimeout(resolve, 2000);
        });
        
        // Mostrar mensaje de éxito
        showSuccessMessage();
        
        // Resetear formulario
        form.reset();
        
        // Limpiar todas las validaciones
        form.querySelectorAll('.form-group').forEach(function(group) {
            group.classList.remove('error', 'success');
            const errorMessage = group.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.classList.remove('show');
            }
        });
        
        console.log('Formulario enviado exitosamente:', data);
        
    } catch (error) {
        console.error('Error al enviar formulario:', error);
        showErrorMessage();
    } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
}

// ===== FUNCIÓN PARA MOSTRAR MENSAJE DE ÉXITO =====
function showSuccessMessage() {
    // Eliminar cualquier mensaje anterior
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(function(alert) {
        alert.remove();
    });
    
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success';
    successDiv.innerHTML = '<i class="fas fa-check-circle"></i><strong>¡Mensaje enviado satisfactoriamente!</strong> Hemos recibido tu consulta y nos pondremos en contacto contigo dentro de 24 horas.';
    
    // Insertar el mensaje antes del formulario
    const contactSection = document.querySelector('.contact .container');
    const form = document.getElementById('contactForm');
    contactSection.insertBefore(successDiv, form.parentNode);
    
    // Scroll al mensaje con un pequeño delay
    setTimeout(function() {
        successDiv.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 100);
    
    // Eliminar mensaje después de 8 segundos
    setTimeout(function() {
        if (successDiv && successDiv.parentNode) {
            successDiv.style.opacity = '0';
            successDiv.style.transform = 'translateY(-20px)';
            setTimeout(function() {
                successDiv.remove();
            }, 300);
        }
    }, 8000);
    
    console.log('✅ Mensaje de éxito mostrado correctamente');
}

// ===== FUNCIÓN PARA MOSTRAR MENSAJE DE ERROR =====
function showErrorMessage() {
    // Eliminar cualquier mensaje anterior
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(function(alert) {
        alert.remove();
    });
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'alert alert-error';
    errorDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i><strong>Error:</strong> No se pudo enviar la consulta. Por favor, intenta nuevamente o contáctanos directamente.';
    
    // Insertar el mensaje antes del formulario
    const contactSection = document.querySelector('.contact .container');
    const form = document.getElementById('contactForm');
    contactSection.insertBefore(errorDiv, form.parentNode);
    
    // Scroll al mensaje con un pequeño delay
    setTimeout(function() {
        errorDiv.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
    }, 100);
    
    // Eliminar mensaje después de 8 segundos
    setTimeout(function() {
        if (errorDiv && errorDiv.parentNode) {
            errorDiv.style.opacity = '0';
            errorDiv.style.transform = 'translateY(-20px)';
            setTimeout(function() {
                errorDiv.remove();
            }, 300);
        }
    }, 8000);
    
    console.log('⚠️ Mensaje de error mostrado');
}

// ===== FUNCIÓN PARA NEWSLETTER =====
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsletter-email');
    const email = emailInput.value.trim();
    
    if (!email) {
        alert('Por favor ingresa tu email');
        emailInput.focus();
        return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Por favor ingresa un email válido');
        emailInput.focus();
        return;
    }
    
    // Simular suscripción
    alert('¡Gracias por suscribirte a nuestro newsletter de marketing digital! Recibirás contenido valioso cada semana.');
    emailInput.value = '';
}

// ===== EVENTOS AL CARGAR LA PÁGINA =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 MarketPro Solutions Landing Page cargada exitosamente!');
    console.log('✅ Todas las validaciones y eventos están activos');
    
    // Foco inicial en el primer campo del formulario cuando se scrollea a contacto
    const nombreInput = document.getElementById('nombre');
    if (nombreInput) {
        // Observer para auto-focus cuando la sección contacto sea visible
        const contactSection = document.getElementById('contacto');
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                    setTimeout(function() {
                        nombreInput.focus();
                    }, 500);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(contactSection);
    }
});

// ===== EFECTOS ADICIONALES =====

// Cerrar menú móvil al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!navbar.contains(e.target) && !hamburger.contains(e.target)) {
        if (navbar.classList.contains('active')) {
            navbar.classList.remove('active');
            
            // Resetear hamburger
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'rotate(0) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0, 0)';
        }
    }
});

// Prevenir envío del formulario con Enter excepto en textarea
form.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.type !== 'submit') {
        e.preventDefault();
    }
});

// Auto-resize para textarea
const textarea = document.getElementById('mensaje');
if (textarea) {
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
}

// ===== MANEJO DE ERRORES GLOBALES =====
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
});

// ===== FUNCIÓN PARA MOSTRAR/OCULTAR CONTRASEÑA (si se añade campo) =====
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const type = field.getAttribute('type') === 'password' ? 'text' : 'password';
    field.setAttribute('type', type);
}

// ===== UTILIDADES ADICIONALES =====

// Función para validar teléfonos ecuatorianos específicamente
function validateEcuadorianPhone(phone) {
    // Formato: +593 9 XXXX XXXX o 09 XXXX XXXX
    const patterns = [
        /^\+593\s?[0-9]\s?\d{4}\s?\d{4}$/,
        /^0[0-9]\s?\d{4}\s?\d{4}$/,
        /^[0-9]\s?\d{4}\s?\d{4}$/
    ];
    
    return patterns.some(pattern => pattern.test(phone.replace(/\s/g, '')));
}

// Función para formatear números de teléfono mientras se escribe
function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.startsWith('593')) {
            value = '+' + value;
        } else if (value.length === 10 && value.startsWith('0')) {
            value = value.substring(0, 2) + ' ' + value.substring(2, 6) + ' ' + value.substring(6);
        }
    }
    input.value = value;
}

// Aplicar formateo de teléfono si existe el campo
const phoneInput = document.getElementById('telefono');
if (phoneInput) {
    phoneInput.addEventListener('input', function() {
        formatPhone(this);
    });
}