const { productos } = require("../models");

const getAllProductos = async (req, res) => {
  try {
    const products = await productos.findAll();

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

    const producto = await productos.findByPk(id);

    if (!producto) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Producto no encontrado" });
    } else {
      return res.status(200).json({ status: "OK", data: producto });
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
    const producto = await productos.findByPk(id);
    if (!producto) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Producto no encontrado" });
    } else {
      producto.activo = false;
      await producto.save();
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
    const producto = await productos.findByPk(id);
    if (!producto) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Producto no encontrado" });
    } else {
      producto.activo = true;
      await producto.save();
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
    const Newproducto = await productos.create(req.body);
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
