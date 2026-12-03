
const USUARIO_AUTORIZADO = "herramientasprodavid";
const CLAVE_BODEGA = "taladro2026";
const MAX_INTENTOS = 3;
const TARIFA_MORA_DIA = 4000;

let stockHerramientas = 15;
let herramientasPrestadas = 0;

const calcularStockDisponible = (stockActual, cantidadPrestada) => {
  return stockActual - cantidadPrestada;
};

const calcularMultaMora = (diasAtraso, tarifaDiaria) => {
  return diasAtraso * tarifaDiaria;
};

function autenticarOperarioDavid() {
  let intentosFallidos = 0;

  while (intentosFallidos < MAX_INTENTOS) {
    const usuarioIngresado = prompt("🔐 HERRAMIENTASPRODAVID\nIngrese su usuario:");
    const claveIngresada = prompt("🔑 Ingrese su contraseña:");

    // Operadores lógicos (!, ||) para validar campos vacíos
    if (!usuarioIngresado || !claveIngresada) {
      intentosFallidos++;
      const restantes = MAX_INTENTOS - intentosFallidos;
      console.warn(`⚠️ Campos vacíos. Intentos restantes: ${restantes}`);
      alert(`Complete ambos datos. Le quedan ${restantes} intento(s).`);
      continue;
    }

    if (usuarioIngresado === USUARIO_AUTORIZADO && claveIngresada === CLAVE_BODEGA) {
      console.log(`✅ Acceso concedido. Bienvenido a HerramientasProDavid, ${usuarioIngresado}.`);
      alert(`Acceso concedido. Bienvenido, ${usuarioIngresado}.`);
      return true;
    } else {
      intentosFallidos++; // Operador unario
      const restantes = MAX_INTENTOS - intentosFallidos; // Operador aritmético
      console.error(`❌ Credenciales incorrectas. Intentos restantes: ${restantes}`);
      alert(`Usuario o clave incorrectos. Intentos restantes: ${restantes}`);
    }
  }

  console.error("🚫 ACCESO BLOQUEADO: Se agotaron los 3 intentos.");
  alert("Acceso bloqueado tras 3 intentos fallidos.");
  return false;
}

function gestionarMenuHerramientas() {
  let opcion;

  do {
    opcion = prompt(
      `🛠️ MENÚ HERRAMIENTASPRODAVID (Disponibles: ${stockHerramientas})\n` +
      "1. Prestar herramientas\n" +
      "2. Devolver herramientas y calcular mora\n" +
      "3. Consultar estado del inventario\n" +
      "4. Salir\n\n" +
      "Seleccione una opción (1-4):"
    );

    switch (opcion) {
      case "1": {
        const cantidad = Number(prompt(`Disponibles: ${stockHerramientas}.\n¿Cuántas herramientas desea prestar?`));

        if (isNaN(cantidad) || cantidad <= 0 || cantidad > stockHerramientas) {
          console.warn("⚠️ Cantidad inválida o stock insuficiente.");
          alert("Cantidad no válida o supera el stock disponible.");
        } else {
          stockHerramientas = calcularStockDisponible(stockHerramientas, cantidad);
          herramientasPrestadas = herramientasPrestadas + cantidad;
          console.log(`📤 Préstamo exitoso: ${cantidad} unidad(es). Stock actual: ${stockHerramientas}`);
          alert(`Préstamo registrado. Quedan ${stockHerramientas} herramientas.`);
        }
        break;
      }

      case "2": {
        const devueltas = Number(prompt(`Prestadas actualmente: ${herramientasPrestadas}.\n¿Cuántas devuelve?`));
        const diasMora = Number(prompt("Días de retraso en la entrega (0 si es a tiempo):"));

        if (isNaN(devueltas) || devueltas <= 0 || devueltas > herramientasPrestadas || isNaN(diasMora) || diasMora < 0) {
          console.warn("⚠️ Datos de devolución inválidos.");
          alert("Verifique la cantidad devuelta y los días de retraso.");
        } else {
          stockHerramientas = stockHerramientas + devueltas;
          herramientasPrestadas = herramientasPrestadas - devueltas;
          const totalMulta = calcularMultaMora(diasMora, TARIFA_MORA_DIA);

          console.log(`📥 Devolución: +${devueltas} unidad(es). Multa por mora: $${totalMulta}`);
          alert(`Devolución registrada.\nMulta por retraso: $${totalMulta}`);
        }
        break;
      }

      case "3":
        console.log(`📊 INVENTARIO -> Disponibles: ${stockHerramientas} | Prestadas: ${herramientasPrestadas}`);
        alert(`Disponibles: ${stockHerramientas}\nEn préstamo: ${herramientasPrestadas}`);
        break;

      case "4":
        console.log("👋 Sesión cerrada en HerramientasProDavid.");
        alert("Sesión finalizada.");
        break;

      default:
        console.warn("⚠️ Opción no válida en el menú.");
        alert("Opción inválida. Elija entre 1 y 4.");
        break;
    }
  } while (opcion !== "4");
}

function iniciarHerramientasProDavid() {
  console.clear();
  console.log("🚀 Iniciando sistema HerramientasProDavid...");

  if (autenticarOperarioDavid()) {
    gestionarMenuHerramientas();
  } else {
    console.log("⛔ Ejecución detenida por fallo de autenticación.");
  }
}

iniciarHerramientasProDavid();