const { producto, producto_imagen } = require("../models");

const getAllProductos = async (req, res) => {
  try {
    const products = await producto.findAll();
    console.log(products);

    if (products.length === 0) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen productos en la Base de datos",
      });
    } else {
      return res.status(200).json({ status: "OK", data: products });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ status: "BAD REQUEST", message: "Dato vacio" });
    }

    const productoEncontrado = await producto.findByPk(id, {
      include: [
        {
          model: producto_imagen,
          as: "imagenes",
          attributes: ["id", "imagen", "id_producto"],
        },
      ],
    });

    if (!productoEncontrado) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Producto no encontrado" });
    } else {
      return res.status(200).json({ status: "OK", data: productoEncontrado });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const DeshabilitarProducto = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res
      .status(400)
      .json({ status: "BAD REQUEST", message: "Dato vacio" });
  }
  try {
    const productoEncontrado = await producto.findByPk(id);
    if (!productoEncontrado) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Producto no encontrado" });
    } else {
      productoEncontrado.activo = false;
      await productoEncontrado.save();
      return res
        .status(200)
        .json({ status: "OK", message: "Producto deshabilitado exitosamente" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error Internal Server" });
  }
};

const HabilitarProducto = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res
      .status(400)
      .json({ status: "BAD REQUEST", message: "Dato vacio" });
  }
  try {
    const productoEncontrado = await producto.findByPk(id);
    if (!productoEncontrado) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Producto no encontrado" });
    } else {
      productoEncontrado.activo = true;
      await productoEncontrado.save();
      return res
        .status(200)
        .json({ status: "OK", message: "Producto habilitado exitosamente" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error Internal Server" });
  }
};

const CreateProducto = async (req, res) => {
  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({
      status: "JSON Vacio o incompleto",
      message: "Envie todos los datos requeridos",
    });
  }

  try {
    const Newproducto = await producto.create(req.body);
    if (!Newproducto) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No se pudo crear el producto",
      });
    } else {
      return res.status(201).json({ status: "CREATED", data: Newproducto });
    }
  } catch (error) {
    res.status(500).json({ error: "Error Internal Server" });
  }
};

module.exports = {
  getAllProductos,
  getProductById,
  DeshabilitarProducto,
  HabilitarProducto,
  CreateProducto,
};
