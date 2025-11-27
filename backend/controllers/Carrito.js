const { carrito, carrito_detalle } = require("../models");

// Obtener el carrito de un usuario
exports.getCarritoByUser = async (req, res) => {
  try {
    const { id_usuario } = req.params;

    const cart = await carrito.findOne({
      where: { id_usuario },
      include: [{ model: carrito_detalle }]
    });

    if (!cart) return res.status(404).json({ message: "El usuario no tiene carrito" });

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear carrito para un usuario
exports.createCarrito = async (req, res) => {
  try {
    const { id_usuario } = req.body;

    const existing = await carrito.findOne({ where: { id_usuario } });
    if (existing) return res.status(400).json({ message: "El usuario ya tiene un carrito" });

    const newCart = await carrito.create({ id_usuario, estado: "activo" });

    res.status(201).json(newCart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Vaciar carrito
exports.clearCarrito = async (req, res) => {
  try {
    const { id_carrito } = req.params;

    await carrito_detalle.destroy({ where: { id_carrito } });

    res.json({ message: "Carrito vaciado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar (desactivar) carrito
exports.disableCarrito = async (req, res) => {
  try {
    const { id_carrito } = req.params;

    const cart = await carrito.findByPk(id_carrito);
    if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });

    cart.estado = "inactivo";
    await cart.save();

    res.json({ message: "Carrito desactivado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
    getCarritoByUser,
    createCarrito,
    clearCarrito,
    disableCarrito
};

