const { carrito_detalle, carrito, producto } = require("../models");

// Agregar producto al carrito
const addToCarrito = async (req, res) => {
  try {
    const { id_carrito, id_producto, cantidad } = req.body;

    // Validar datos requeridos
    if (!id_carrito || !id_producto || !cantidad) {
      return res.status(400).json({ message: "Faltan datos (id_carrito, id_producto, cantidad)" });
    }

    if (cantidad <= 0) {
      return res.status(400).json({ message: "La cantidad debe ser mayor a 0" });
    }

    // Validar carrito existente
    const cart = await carrito.findByPk(id_carrito);
    if (!cart) {
      return res.status(404).json({ message: "El carrito no existe" });
    }
    //Validar que el carrito esté activo
    if (cart.estado !== "activo") {
      return res.status(400).json({ message: "No se pueden agregar productos a un carrito inactivo" });
    }
    // Validar producto existente
    const prod = await producto.findByPk(id_producto);
    if (!prod) {
      return res.status(404).json({ message: "El producto no existe" });
    }

    // Validar si ya existe un detalle para ese producto
    const existing = await carrito_detalle.findOne({
      where: { id_carrito, id_producto },
    });

    if (existing) {
      existing.cantidad += cantidad;
      await existing.save();
      return res.json(existing);
    }

    // Crear nuevo detalle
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
const updateCantidad = async (req, res) => {
  try {
    const { id_detalle } = req.params;
    const { cantidad } = req.body;

    if (!id_detalle) {
      return res.status(400).json({ message: "Debe enviar id_detalle" });
    }

    if (!cantidad) {
      return res.status(400).json({ message: "Debe enviar la cantidad" });
    }

    if (cantidad <= 0) {
      return res.status(400).json({ message: "La cantidad debe ser mayor a 0" });
    }

    // Validar que exista el detalle
    const detalle = await carrito_detalle.findByPk(id_detalle);
    if (!detalle) {
      return res.status(404).json({ message: "Detalle no encontrado" });
    }
    const cart = await carrito.findByPk(detalle.id_carrito);
    if (cart.estado !== "activo") {
      return res.status(400).json({ message: "No se puede actualizar un carrito inactivo" });
    }
    detalle.cantidad = cantidad;
    await detalle.save();

    res.json(detalle);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar producto del carrito
const removeFromCarrito = async (req, res) => {
  try {
    const { id_detalle } = req.params;

    if (!id_detalle) {
      return res.status(400).json({ message: "Debe enviar id_detalle" });
    }

    // Validar que el detalle exista
    const existing = await carrito_detalle.findByPk(id_detalle);
    if (!existing) {
      return res.status(404).json({ message: "El detalle no existe" });
    }
    const cart = await carrito.findByPk(existing.id_carrito);
    if (cart.estado !== "activo") {
      return res.status(400).json({ message: "No se puede eliminar productos de un carrito inactivo" });
   }
    await carrito_detalle.destroy({ where: { id: id_detalle } });

    res.json({ message: "Producto eliminado del carrito" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener detalles del carrito por id_carrito
const getDetallesByCarrito = async (req, res) => {
  try {
    const { id_carrito } = req.params;

    if (!id_carrito) {
      return res.status(400).json({ message: "Debe enviar id_carrito" });
    }

    // Validar que exista el carrito
    const cart = await carrito.findByPk(id_carrito);
    if (!cart) {
      return res.status(404).json({ message: "Carrito no encontrado" });
    }
    if (cart.estado !== "activo") {
      return res.status(400).json({ message: "Este carrito está inactivo" });
    }
    
    const detalles = await carrito_detalle.findAll({
      where: { id_carrito }
    });
    if (detalles.length === 0) {
        return res.status(200).json({
    message: "El carrito no tiene productos",
    detalles: []
  });
}
    res.json(detalles);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addToCarrito,
  updateCantidad,
  removeFromCarrito,
  getDetallesByCarrito,
};


