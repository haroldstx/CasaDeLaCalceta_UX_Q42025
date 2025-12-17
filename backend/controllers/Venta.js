const { venta, venta_detalle, usuario } = require("../models");

// Crear venta
const createVenta = async (req, res) => {
  try {
    const { id_cliente, id_empleado, metodo_pago, total } = req.body;

    // Validaciones
    if (!id_cliente)
      return res.status(400).json({ message: "Debe enviar el id cliente" });
    if (!id_empleado)
      return res.status(400).json({ message: "Debe enviar el id empleado" });
    if (!metodo_pago)
      return res.status(400).json({ message: "Debe enviar el metodo de pago" });
    if (total == null)
      return res.status(400).json({ message: "Debe enviar total de la venta" });
    if (total < 0)
      return res
        .status(400)
        .json({ message: "El total no puede ser negativo" });

    // Validar existencia de relaciones
    const clienteExist = await usuario.findByPk(id_cliente);
    if (!clienteExist) {
      return res.status(404).json({ message: "Cliente no encontrado" });
    }

    const empleadoExist = await usuario.findByPk(id_empleado);
    if (!empleadoExist) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    // Crear venta
    const newVenta = await venta.create({
      id_cliente,
      id_empleado,
      metodo_pago,
      total,
      estado_pago: "pendiente",
    });

    res.status(201).json(newVenta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener venta por ID
const getVentaById = async (req, res) => {
  try {
    const { id_venta } = req.params;

    if (!id_venta)
      return res.status(400).json({ message: "Debe enviar id_venta" });

    const sale = await venta.findByPk(id_venta, {
      include: [{ model: venta_detalle, as: "detalles" }],
    });

    if (!sale) return res.status(404).json({ message: "Venta no encontrada" });

    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener todas las ventas
const getVentas = async (req, res) => {
  try {
    const ventas = await venta.findAll();

    if (!ventas || ventas.length === 0) {
      return res.status(404).json({ message: "No hay ventas registradas" });
    }

    res.json(ventas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const updateEstadoVenta = async (req, res) => {
  try {
    const { id_venta } = req.params;
    const { estado_pago } = req.body;
    if (!id_venta)
      return res.status(400).json({ message: "Debe enviar el id venta" });
    if (!estado_pago)
      return res.status(400).json({ message: "Debe enviar el estado pago" });

    const sale = await venta.findByPk(id_venta);
    if (!sale) return res.status(404).json({ message: "Venta no encontrada" });
    sale.estado_pago = estado_pago;
    await sale.save();
    res.json(sale);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createVenta,
  getVentaById,
  getVentas,
  updateEstadoVenta,
};
