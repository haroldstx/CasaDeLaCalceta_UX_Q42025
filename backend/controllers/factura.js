const { factura, venta, usuario } = require("../models");

// Listar todas las facturas con info de la venta y del usuario (cliente o empleado)
const getAllFacturas = async (req, res) => {
  try {
    const facturas = await factura.findAll({
      include: [
        {
          model: venta,
          as: 'venta',
          include: [
            { model: usuario, as: 'cliente' } 
          ]
        }
      ]
    });

    if (!facturas || facturas.length === 0) {
      return res.status(200).json({ message: "No hay facturas registradas", data: [] });
    }

    res.status(200).json(facturas);
  } catch (error) {
    console.error("ERROR FACTURAS:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Obtener factura por ID
const getFacturaById = async (req, res) => {
  const { id } = req.params;

  try {
    const facturaObj = await factura.findByPk(id, {
      include: [
        {
          model: venta,
          as: 'venta',
          include: [
            { model: usuario, as: 'cliente' }
          ]
        }
      ]
    });

    if (!facturaObj) {
      return res.status(404).json({ message: "Factura no encontrada" });
    }

    res.status(200).json(facturaObj);
  } catch (error) {
    console.error("ERROR FACTURA ID:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// Crear factura
const createFactura = async (req, res) => {
  try {
    const { id_venta, numero_factura, fecha_emision, total, estado } = req.body;

    if (!id_venta || !numero_factura || !total) {
      return res.status(400).json({
        message: "Faltan campos obligatorios: id_venta, numero_factura o total"
      });
    }

    // Validar venta
    const ventaExistente = await venta.findByPk(id_venta);
    if (!ventaExistente) {
      return res.status(400).json({ message: "La venta especificada no existe" });
    }

    const nueva = await factura.create({
      id_venta,
      numero_factura,
      fecha_emision: fecha_emision || new Date().toISOString(),
      total,
      estado: estado || "Pendiente"
    });

    res.status(201).json({ message: "Factura creada exitosamente", nueva });

  } catch (error) {
    console.error("ERROR CREAR FACTURA:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

module.exports = {
  getAllFacturas,
  getFacturaById,
  createFactura,
};
