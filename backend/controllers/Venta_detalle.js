const { venta_detalle, venta, producto, alerta_stock } = require("../models");
const { up } = require("../seeders/20251120214328-demo_rol");

// Crear detalle de venta
const createVentaDetalle = async (req, res) => {
  try {
    const { id_venta, id_producto, cantidad, precio_unitario, subtotal } = req.body;

    // Validaciones
    if (!id_venta) return res.status(400).json({ message: "Debe enviar id_venta" });
    if (!id_producto) return res.status(400).json({ message: "Debe enviar id_producto" });
    if (cantidad == null) return res.status(400).json({ message: "Debe enviar cantidad" });
    if (cantidad <= 0) return res.status(400).json({ message: "La cantidad debe ser mayor a 0" });
    if (precio_unitario == null) return res.status(400).json({ message: "Debe enviar precio_unitario" });
    if (precio_unitario < 0) return res.status(400).json({ message: "El precio unitario no puede ser negativo" });
    if (subtotal == null) return res.status(400).json({ message: "Debe enviar subtotal" });
    if (subtotal < 0) return res.status(400).json({ message: "El subtotal no puede ser negativo" });

    // Validar existencia de venta y producto
    const ventaExist = await venta.findByPk(id_venta);
    if (!ventaExist) return res.status(404).json({ message: "Venta no encontrada" });

    const productoExist = await producto.findByPk(id_producto);
    if (!productoExist) return res.status(404).json({ message: "Producto no encontrado" });

    const stockActual = parseInt(productoExist.stock);

    // Validar stock insuficiente
    if (cantidad > stockActual) {
      return res.status(400).json({
        message: `Stock insuficiente. Stock actual: ${stockActual}, solicitado: ${cantidad}`
      });
    }

    // Crear detalle
    const detalle = await venta_detalle.create({
      id_venta,
      id_producto,
      cantidad,
      precio_unitario,
      subtotal
    });

    // Actualizar stock del producto
    productoExist.stock -= cantidad;
    await productoExist.save();

    // Generar alerta automática
    const STOCK_MINIMO = 3;
    if (productoExist.stock <= STOCK_MINIMO) {
      await alerta_stock.create({
        id_producto: productoExist.id,
        mensaje: `El producto ${productoExist.nombre} está en nivel crítico de stock`,
        nivel_stock: productoExist.stock,
        fecha: new Date(),
        checked: false
      });
    }

    res.status(201).json(detalle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener detalles por venta
const getDetalleByVenta = async (req, res) => {
  try {
    const { id_venta } = req.params;

    if (!id_venta) return res.status(400).json({ message: "Debe enviar id_venta" });

    const detalles = await venta_detalle.findAll({ where: { id_venta } });
    if (!detalles || detalles.length === 0) {
      return res.status(404).json({ message: "No hay detalles para esta venta" });
    }

    res.json(detalles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createVentaDetalle,
  getDetalleByVenta,
};