export const FUNCTIONS = [
  {
    titulo: "Ver Nombre de la Tienda",
    descripcion: "Consultar el nombre registrado de la tienda de tenis de fútbol",
    nombreFuncion: "ver_nombre",
    soloLectura: "1",
    Entradas: []
  },
  {
    titulo: "Registrar Nuevo Tenis",
    descripcion: "Agregar un nuevo tenis al inventario con su marca, estado y precio",
    nombreFuncion: "agregar_tenis",
    soloLectura: "0",
    Entradas: [
      {
        name: "marca",
        type: "string",
        label: "Marca del Tenis",
        required: true,
        options: ["Nike", "Adidas", "Puma", "Pirma", "Charly", "Joma"]
      },
      {
        name: "estado",
        type: "string",
        label: "Estado",
        required: true,
        options: ["Nuevo", "Usado", "Reacondicionado", "Dañado"]
      },
      {
        name: "precio",
        type: "u64",
        label: "Precio del Tenis",
        required: true,
        min: 100, // Validación mínima
        max: 10000 // Validación máxima
      }
    ]
  },
  {
    titulo: "Comprar Tenis",
    descripcion: "Registrar la compra de un tenis por su ID",
    nombreFuncion: "comprar_tenis",
    soloLectura: "0",
    Entradas: [
      {
        name: "id_tenis",
        type: "string",
        label: "ID del Tenis",
        required: true
      },
      {
        name: "id_cliente",
        type: "u16",
        label: "ID del Cliente",
        required: true
      }
    ]
  },
  {
    titulo: "Consultar Inventario",
    descripcion: "Ver la lista completa de tenis disponibles en la tienda",
    nombreFuncion: "consultar_inventario",
    soloLectura: "1",
    Entradas: []
  },
  {
    titulo: "Actualizar Precio",
    descripcion: "Modificar el precio de un tenis existente",
    nombreFuncion: "actualizar_precio",
    soloLectura: "0",
    Entradas: [
      {
        name: "id_tenis",
        type: "string",
        label: "ID del Tenis",
        required: true
      },
      {
        name: "nuevo_precio",
        type: "u64",
        label: "Nuevo Precio",
        required: true,
        min: 100,
        max: 10000
      }
    ]
  }
];

/**
 * Función auxiliar para obtener la configuración por nombre
 * @param {string} nombreFuncion
 * @returns {object|null}
 */
export function getFunctionConfig(nombreFuncion) {
  return FUNCTIONS.find(func => func.nombreFuncion === nombreFuncion) || null;
}

export const PACKAGE_ID = "0x711124fe1fb7cf3e9c27e8678844f55850700b96ac930cff0edf1bcfdf230a0b"; 


