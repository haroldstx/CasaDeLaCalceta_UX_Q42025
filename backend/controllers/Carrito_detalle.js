const { carrito_detalle, producto } = require("../models");

// Agregar producto al carrito
exports.addToCarrito = async (req, res) => {
  try {
    const { id_carrito, id_producto, cantidad } = req.body;

    // Ver si ya existe el producto en el carrito
    const existing = await carrito_detalle.findOne({
      where: { id_carrito, id_producto },
    });

    if (existing) {
      existing.cantidad += cantidad;
      await existing.save();
      return res.json(existing);
    }

    const detalle = await carrito_detalle.create({
      id_carrito,
      id_producto,
      cantidad,
    });

    res.status(201).json(detalle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar cantidad de un producto en el carrito
exports.updateCantidad = async (req, res) => {
  try {
    const { id_carrito } = req.params;
    const { cantidad } = req.body;

    const detalle = await carrito_detalle.findByPk(id_carrito);
    if (!detalle) return res.status(404).json({ message: "Detalle no encontrado" });

    detalle.cantidad = cantidad;
    await detalle.save();

    res.json(detalle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar producto del carrito
exports.removeFromCarrito = async (req, res) => {
  try {
    const { id_carrito } = req.params;

    await carrito_detalle.destroy({ where: { id_carrito } });

    res.json({ message: "Producto eliminado del carrito" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
module.exports = {
  addToCarrito,
  updateCantidad,
  removeFromCarrito,
};

