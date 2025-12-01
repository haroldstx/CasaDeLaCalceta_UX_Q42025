const { carrito, carrito_detalle, usuario } = require("../models");

// Obtener el carrito de un usuario
const getCarritoByUser = async (req, res) => {
  try {
    const { id_usuario } = req.params;

    // Validar que envíen el parámetro
    if (!id_usuario) {
      return res.status(400).json({ message: "Falta el id_usuario" });
    }

    // Validar que el usuario exista
    const user = await usuario.findByPk(id_usuario);
    if (!user) {
      return res.status(404).json({ message: "El usuario no existe" });
    }

    // Buscar su carrito
    const cart = await carrito.findOne({
      where: { id_usuario },
      include: [{ model: carrito_detalle, as: "carrito_detalle" }],
    });

    if (!cart) {
      return res.status(404).json({ message: "El usuario no tiene carrito" });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Crear carrito para un usuario
const createCarrito = async (req, res) => {
  try {
    const { id_usuario } = req.body;

    if (!id_usuario) {
      return res.status(400).json({ message: "Debe enviar el id_usuario" });
    }

    // Validar que el usuario exista
    const user = await usuario.findByPk(id_usuario);
    if (!user) {
      return res.status(404).json({ message: "El usuario no existe" });
    }

    // Validar si ya tiene carrito
    const existing = await carrito.findOne({ where: { id_usuario } });
    if (existing) {
      return res.status(400).json({ message: "El usuario ya tiene un carrito" });
    }

    // Crear carrito
    const newCart = await carrito.create({
      id_usuario,
      estado: "activo",
    });

    res.status(201).json(newCart);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Vaciar carrito
const clearCarrito = async (req, res) => {
  try {
    const { id_carrito } = req.params;

    if (!id_carrito) {
      return res.status(400).json({ message: "Debe enviar id_carrito" });
    }

    // Validar carrito existente
    const cart = await carrito.findByPk(id_carrito);
    if (!cart) {
      return res.status(404).json({ message: "Carrito no encontrado" });
    }

    // Borrar detalles
    await carrito_detalle.destroy({ where: { id_carrito } });

    res.json({ message: "Carrito vaciado correctamente" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Desactivar carrito
const disableCarrito = async (req, res) => {
  try {
    const { id_carrito } = req.params;

    if (!id_carrito) {
      return res.status(400).json({ message: "Debe enviar id_carrito" });
    }

    const cart = await carrito.findByPk(id_carrito);
    if (!cart) {
      return res.status(404).json({ message: "Carrito no encontrado" });
    }

    if (cart.estado === "inactivo") {
      return res.status(400).json({ message: "El carrito ya está inactivo" });
    }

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
  disableCarrito,
};
