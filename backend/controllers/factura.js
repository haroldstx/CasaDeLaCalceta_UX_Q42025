const { factura } = require("../models");

// Listar todas las facturas
const getAllFacturas = async (req, res) => {
  try {
    const facturas = await factura.findAll();
    if (!facturas || facturas.length === 0) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen facturas en la Base de datos",
      });
    }
    res.status(200).json(facturas);
  } catch (error) {
    res.status(500).json({ error: "Error internal Server :c", errorMsg: error.message });
  }
};

// Obtener factura por ID
const getFacturaById = async (req, res) => {
  const { id } = req.params;
  try {
    const f = await factura.findByPk(id);
    if (!f) {
      return res.status(404).json({ error: "Factura no encontrada" });
    }
    res.status(200).json(f);
  } catch (error) {
    res.status(500).json({ error: "Error internal Server :c", errorMsg: error.message });
  }
};

// Crear nueva factura
const createFactura = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: "JSON EMPTY",
        message: "Envie todos los datos requeridos",
      });
    }
    const nueva = await factura.create(req.body);
    res.status(201).json({ message: "Factura creada exitosamente!", nueva });
  } catch (error) {
    res.status(500).json({ error: "Error internal Server :c", errorMsg: error.message });
  }
};

// Actualizar factura
const updateFactura = async (req, res) => {
  const { id } = req.params;
  try {
    const f = await factura.findByPk(id);
    if (!f) {
      return res.status(404).json({ error: "Factura no encontrada" });
    }
    await f.update(req.body);
    res.status(200).json({ message: "Factura actualizada", f });
  } catch (error) {
    res.status(500).json({ error: "Error internal Server :c", errorMsg: error.message });
  }
};

// Eliminar factura
const deleteFactura = async (req, res) => {
  const { id } = req.params;
  try {
    const f = await factura.findByPk(id);
    if (!f) {
      return res.status(404).json({ error: "Factura no encontrada" });
    }
    await f.destroy();
    res.status(200).json({ message: "Factura eliminada" });
  } catch (error) {
    res.status(500).json({ error: "Error internal Server :c", errorMsg: error.message });
  }
};

module.exports = {
  getAllFacturas,
  getFacturaById,
  createFactura,
  updateFactura,
  deleteFactura,
};
