const { producto, producto_imagen } = require("../models");

const getAllProductos = async (req, res) => {
  try {
    const products = await producto.findAll({
      include: [
        {
          model: producto_imagen,
          as: "imagenes",
          attributes: ["id", "imagen", "id_producto"],
        },
      ],
    });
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
  try {
    // 1. Validaciones básicas
    // Nota: Con FormData (Multer), req.body puede parecer vacío si no envías campos de texto,
    // pero validamos que existan datos o un archivo.
    if (Object.keys(req.body).length === 0 && !req.file) {
      return res.status(400).json({
        status: "JSON Vacio o incompleto",
        message: "Envie todos los datos requeridos",
      });
    }

    // 2. Crear el Producto (Datos de texto: nombre, precio, etc.)
    const Newproducto = await producto.create(req.body);

    if (!Newproducto) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No se pudo crear el producto",
      });
    } else {
      // 3. Lógica de Imagen (Si Multer procesó un archivo correctamente)
      if (req.file) {
        // Construimos la URL relativa que se guardará en la BD
        // Asumiendo que guardaste en 'public/uploads/productos'
        const urlImagen = `public/uploads/productos/${req.file.filename}`;

        // Insertamos en la tabla relacionada 'producto_imagenes'
        await producto_imagen.create({
          imagen: urlImagen, // La URL generada
          id_producto: Newproducto.id, // La Foreign Key del producto recién creado
        });
      }

      // 4. Responder al cliente
      // Opcional: Puedes buscar el producto de nuevo con sus imagenes para devolverlo completo
      // O simplemente devolver el producto creado.
      return res.status(201).json({
        status: "CREATED",
        message: "Producto creado con éxito",
        data: Newproducto,
      });
    }
  } catch (error) {
    console.error(error);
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
