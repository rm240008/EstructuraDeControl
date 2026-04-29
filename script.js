/* ===================================================
   SISTEMA DE EVALUACIÓN ACADÉMICA
   Demostración de estructuras de control en JavaScript:
   - Estructura FOR     → recorre las calificaciones
   - Estructura IF/ELSE → determina el estado académico
   - Estructura SWITCH  → asigna calificación literal
   =================================================== */

// Asignar el evento al botón cuando carga la página
document.getElementById('btnEvaluar').addEventListener('click', evaluarEstudiante);

function evaluarEstudiante() {
    
    // -------- 1. OBTENER DATOS DEL FORMULARIO --------
    const nombre = document.getElementById('nombre').value.trim();
    const calificaciones = [
        parseFloat(document.getElementById('cal1').value),
        parseFloat(document.getElementById('cal2').value),
        parseFloat(document.getElementById('cal3').value)
    ];

    // Validación: que el nombre y todas las calificaciones existan
    if (nombre === '' || calificaciones.some(isNaN)) {
        alert('Por favor completa el nombre y las tres calificaciones.');
        return;
    }


    // ============================================
    //  ESTRUCTURA FOR
    //  Recorremos el arreglo de calificaciones
    //  para sumar y construir la lista en HTML.
    // ============================================
    let suma = 0;
    let detalleCalificaciones = '';

    for (let i = 0; i < calificaciones.length; i++) {
        suma += calificaciones[i];
        detalleCalificaciones += `
            <li>
                <span>Parcial ${i + 1}</span>
                <strong>${calificaciones[i].toFixed(1)}</strong>
            </li>
        `;
    }

    const promedio = suma / calificaciones.length;


    // ============================================
    //  ESTRUCTURA IF / ELSE IF / ELSE
    //  Determinamos el estado académico según
    //  el rango del promedio obtenido.
    // ============================================
    let estado;
    let claseEstado;

    if (promedio >= 90) {
        estado = 'Excelente desempeño';
        claseEstado = 'excelente';
    } else if (promedio >= 70) {
        estado = 'Aprobado';
        claseEstado = 'aprobado';
    } else if (promedio >= 60) {
        estado = 'En recuperación';
        claseEstado = 'recuperacion';
    } else {
        estado = 'Reprobado';
        claseEstado = 'reprobado';
    }


    // ============================================
    //  ESTRUCTURA SWITCH
    //  Asignamos una calificación literal (A-F)
    //  y un mensaje según el rango del promedio.
    //  Usamos Math.floor para obtener la decena.
    // ============================================
    let letra;
    let mensaje;
    const rango = Math.floor(promedio / 10);

    switch (rango) {
        case 10:
        case 9:
            letra = 'A';
            mensaje = '¡Felicidades! Has alcanzado un dominio sobresaliente del curso.';
            break;
        case 8:
            letra = 'B';
            mensaje = 'Muy buen trabajo. Sigue esforzándote para llegar a la excelencia.';
            break;
        case 7:
            letra = 'C';
            mensaje = 'Aprobaste la materia, pero hay espacio para mejorar tu promedio.';
            break;
        case 6:
            letra = 'D';
            mensaje = 'Necesitas presentar examen de recuperación. ¡Tú puedes lograrlo!';
            break;
        default:
            letra = 'F';
            mensaje = 'Te recomendamos repasar los temas y consultar con el profesor.';
    }


    // -------- 2. MOSTRAR EL RESULTADO EN PANTALLA --------
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `
        <h2 class="titulo-seccion">
            <span class="num">02</span> Resultado
        </h2>
        <div class="resultado-contenido">
            <div class="nombre-estudiante">${nombre}</div>
            <ul class="lista-cal">${detalleCalificaciones}</ul>
            <div class="promedio">
                Promedio final
                <span>${promedio.toFixed(2)}</span>
            </div>
            <div class="bloque-final">
                <div class="letra ${claseEstado}">${letra}</div>
                <div class="info-final">
                    <div class="estado ${claseEstado}">${estado}</div>
                    <p class="mensaje">${mensaje}</p>
                </div>
            </div>
        </div>
    `;
}
