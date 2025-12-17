const { categoria, subcategoria } = require("../models");

const getAllCategorias = async (req, res) => {
  try {
    const categorias = await categoria.findAll();

    if (categorias.length === 0) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen categorias en la Base de datos",
      });
    } else {
      return res.status(200).json({ status: "OK", data: categorias });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const getCategoriaById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ status: "BAD REQUEST", message: "Dato vacio" });
    }

    const categoriaById = await categoria.findByPk(id);

    if (!categoriaById) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Categoria no encontrada" });
    } else {
      return res.status(200).json({ status: "OK", data: categoriaById });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const editarNombreCategoria = async (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;

  if (!id || !nombre) {
    return res
      .status(400)
      .json({ status: "BAD REQUEST", message: "Datos incompletos" });
  }

  try {
    const categoriaToUpdate = await categoria.findByPk(id);

    if (!categoriaToUpdate) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Categoria no encontrada" });
    } else {
      categoriaToUpdate.nombre = nombre;
      await categoriaToUpdate.save();
      return res.status(200).json({
        status: "ok",
        message: "Nombre de la categoria Actualizada",
        data: categoriaToUpdate,
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const editarDescripcionCategoria = async (req, res) => {
  const { id } = req.params;
  const { descripcion } = req.body;

  if (!id || !descripcion) {
    return res
      .status(400)
      .json({ status: "BAD REQUEST", message: "Datos incompletos" });
  }

  try {
    const categoriaToUpdate = await categoria.findByPk(id);

    if (!categoriaToUpdate) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Categoria no encontrada" });
    } else {
      categoriaToUpdate.descripcion = descripcion;
      await categoriaToUpdate.save();
      return res.status(200).json({
        status: "ok",
        message: "Descripcion de la categoria Actualizada",
        data: categoriaToUpdate,
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const eliminarCategoria = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "Id de categoría requerido",
      });
    }

    const categoriaToDelete = await categoria.findByPk(id);

    if (!categoriaToDelete) {
      return res.status(404).json({
        status: "NOT FOUND",
        message: "Categoría no encontrada",
      });
    }

    // 1️⃣ Eliminar subcategorías asociadas
    await subcategoria.destroy({
      where: { id_categoria: id },
    });

    // 2️⃣ Eliminar categoría
    await categoriaToDelete.destroy();

    return res.status(200).json({
      status: "OK",
      message: "Categoría y subcategorías eliminadas exitosamente",
    });
  } catch (error) {
    return res.status(500).json({
      status: "ERROR",
      message: "Error interno del servidor",
      error: error.message,
    });
  }
};

const crearCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre || !descripcion) {
      return res
        .status(400)
        .json({ status: "BAD REQUEST", message: "Datos incompletos" });
    }

    const nuevaCategoria = await categoria.create({
      nombre,
      descripcion,
    });

    return res.status(201).json({
      status: "CREATED",
      message: "Categoria creada exitosamente",
      data: nuevaCategoria,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

module.exports = {
  getAllCategorias,
  getCategoriaById,
  editarNombreCategoria,
  editarDescripcionCategoria,
  eliminarCategoria,
  crearCategoria,
};
