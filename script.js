const modelos = {
    equilibrado: {
        "Honrar a Dios": 10,
        "Gastos esenciales": 40,
        "Ahorro / Previsión": 15,
        "Deudas / Compromisos": 15,
        "Necesidades variables": 10,
        "Recreación": 10
    },
    ahorro: {
        "Honrar a Dios": 10,
        "Gastos esenciales": 35,
        "Ahorro / Previsión": 25,
        "Deudas / Compromisos": 10,
        "Necesidades variables": 10,
        "Recreación": 10
    },
    deudas: {
        "Honrar a Dios": 10,
        "Gastos esenciales": 40,
        "Ahorro / Previsión": 10,
        "Deudas / Compromisos": 25,
        "Necesidades variables": 10,
        "Recreación": 5
    },
    basico: {
        "Honrar a Dios": 10,
        "Gastos esenciales": 50,
        "Ahorro / Previsión": 10,
        "Deudas / Compromisos": 10,
        "Necesidades variables": 10,
        "Recreación": 10
    }
};

function calcular() {
    const ingreso = parseFloat(document.getElementById("ingreso").value);
    const modelo = document.getElementById("modelo").value;
    const tabla = document.getElementById("resultado");

    tabla.innerHTML = "";

    if (isNaN(ingreso) || ingreso <= 0) {
        alert("Ingresá un monto válido");
        return;
    }

    const rubros = modelos[modelo];

    for (let rubro in rubros) {
        const porcentaje = rubros[rubro];
        const monto = ingreso * porcentaje / 100;

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${rubro}</td>
            <td>${porcentaje}%</td>
            <td>$ ${monto.toFixed(2)}</td>
        `;

        tabla.appendChild(fila);
    }
}

// PWA
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}
