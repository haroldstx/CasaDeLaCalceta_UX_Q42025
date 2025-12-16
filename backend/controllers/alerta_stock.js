const { alerta_stock, producto } = require("../models");

// Listar todas las alertas de stock, ordenadas por nivel_stock asc y fecha desc
const getAllAlertas = async (req, res) => {
  try {
    const alertas = await alerta_stock.findAll({
      include: [{ model: producto, as: "producto" }],
      order: [
        ["nivel_stock", "ASC"],  // alertas con menor stock primero
        ["fecha", "DESC"]        // las más recientes primero
      ]
    });

    if (!alertas || alertas.length === 0) {
      return res.status(200).json({ message: "No hay alertas de stock", data: [] });
    }

    res.status(200).json({ data: alertas });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor", error: error.message });
  }
};

// Obtener alerta por ID
const getAlertaById = async (req, res) => {
  const { id } = req.params;
  try {
    const alerta = await alerta_stock.findByPk(id, {
      include: [{ model: producto, as: "producto" }]
    });

    if (!alerta) {
      return res.status(404).json({ message: "Alerta no encontrada" });
    }

    res.status(200).json({ data: alerta });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor", error: error.message });
  }
};

// Crear nueva alerta de stock
const createAlerta = async (req, res) => {
  try {
    const { id_producto, mensaje, nivel_stock, checked, fecha } = req.body;

    // Validaciones
    if (!id_producto) return res.status(400).json({ message: "Debe enviar id_producto" });
    if (!mensaje) return res.status(400).json({ message: "Debe enviar mensaje de alerta" });
    if (nivel_stock == null) return res.status(400).json({ message: "Debe enviar nivel_stock" });

    // Verificar existencia del producto
    const productoExist = await producto.findByPk(id_producto);
    if (!productoExist) return res.status(404).json({ message: "Producto no encontrado" });

    // Crear alerta
    const nuevaAlerta = await alerta_stock.create({
      id_producto,
      mensaje,
      nivel_stock,
      checked: checked || false,
      fecha: fecha || new Date()
    });

    res.status(201).json({ message: "Alerta creada exitosamente", data: nuevaAlerta });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor", error: error.message });
  }
};

// Marcar alerta como revisada
const checkAlerta = async (req, res) => {
  const { id } = req.params;
  try {
    const alerta = await alerta_stock.findByPk(id);
    if (!alerta) return res.status(404).json({ message: "Alerta no encontrada" });

    alerta.checked = true;
    await alerta.save();

    res.status(200).json({ message: "Alerta marcada como revisada", data: alerta });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor", error: error.message });
  }
};

module.exports = {
  getAllAlertas,
  getAlertaById,
  createAlerta,
  checkAlerta,
};
