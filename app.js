'use strict';

// =========================
// Referencias HTML
// =========================
const resultadoDiv = document.getElementById("resultado");
const btnComenzar = document.getElementById("comenzar");
const btnReiniciar = document.getElementById("reiniciar");

// =========================
// Función principal
// =========================
async function iniciar() {

    btnComenzar.disabled = true;
    btnReiniciar.disabled = true;
    resultadoDiv.innerHTML = "";

    // 1️⃣ Instrucciones
    await Swal.fire({
        title: "Calculadora de Triángulos 🔺",
        html: `
            <p>Calcularemos el <b>área de un triángulo</b>.</p>
            <p>Fórmula:</p>
            <p><b>Área = (base × altura) / 2</b></p>
        `,
        icon: "info",
        confirmButtonText: "Continuar"
    });

    // 2️⃣ Base
    const { value: base } = await Swal.fire({
        title: "Base del triángulo",
        input: "number",
        inputAttributes: { min: 0.01, step: 0.01 },
        inputValidator: v => {
            if (!v || v <= 0) return "Ingresa una base válida";
        }
    });

    // 3️⃣ Altura
    const { value: altura } = await Swal.fire({
        title: "Altura del triángulo",
        input: "number",
        inputAttributes: { min: 0.01, step: 0.01 },
        inputValidator: v => {
            if (!v || v <= 0) return "Ingresa una altura válida";
        }
    });

    // 4️⃣ Tipo (select)
    const { value: tipo } = await Swal.fire({
        title: "Tipo de triángulo",
        input: "select",
        inputOptions: {
            EQUILATERO: "Equilátero",
            ISOSCELES: "Isósceles",
            ESCALENO: "Escaleno",
            RECTANGULO: "Rectángulo"
        },
        inputPlaceholder: "Selecciona un tipo",
        inputValidator: v => {
            if (!v) return "Debes seleccionar un tipo";
        }
    });

    // 5️⃣ Cálculo
    const area = (Number(base) * Number(altura)) / 2;

    // 6️⃣ Mostrar resultado
    resultadoDiv.innerHTML = `
        Triángulo <b>${tipo}</b><br>
        Base: ${base}<br>
        Altura: ${altura}<br>
        Área: <b>${area.toFixed(2)}</b>
    `;

    await Swal.fire({
        title: "Resultado ✅",
        text: `El área del triángulo es ${area.toFixed(2)}`,
        icon: "success"
    });

    btnReiniciar.disabled = false;
}

// =========================
// Reiniciar
// =========================
function reiniciar() {
    resultadoDiv.innerHTML = "";
    btnComenzar.disabled = false;
    btnReiniciar.disabled = true;
}

// =========================
// Eventos
// =========================
btnComenzar.addEventListener("click", iniciar);
btnReiniciar.addEventListener("click", reiniciar);
