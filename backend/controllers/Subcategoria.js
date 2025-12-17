const { categoria, subcategoria } = require("../models");

const getAllSubcategorias = async (req, res) => {
  try {
    const subcategorias = await subcategoria.findAll();

    if (subcategorias.length === 0) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen subcategorias en la Base de datos",
      });
    } else {
      return res.status(200).json({ status: "OK", data: subcategorias });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const getSubcategoriaById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ status: "BAD REQUEST", message: "Dato vacio" });
    }

    const subcategoriaById = await subcategoria.findByPk(id);

    if (!subcategoriaById) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Subcategoria no encontrada" });
    } else {
      return res.status(200).json({ status: "OK", data: subcategoriaById });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const editarNombreDelaSubCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_subcategoria } = req.body;

    if (!id) {
      return res
        .status(400)
        .json({ status: "BAD REQUEST", message: "Dato vacio" });
    }

    const subcategoriaById = await subcategoria.findByPk(id);

    if (!subcategoriaById) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Subcategoria no encontrada" });
    } else {
      subcategoriaById.nombre_subcategoria = nombre_subcategoria;
      await subcategoriaById.save();
      return res.status(200).json({ status: "OK", data: subcategoriaById });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const createSubcategoria = async (req, res) => {
  try {
    const { id_categoria } = req.params;

    console.log("params:", req.params);

    const { nombre_subcategoria } = req.body;

    const idCategoriaExist = await categoria.findByPk(id_categoria);

    console.log(id_categoria);

    if (!idCategoriaExist) {
      return res.status(404).json({
        status: "NOT FOUND",
        message: "La categoria no existe o no encontrada",
      });
    }

    const idSubcategoriaExist = await subcategoria.findOne({
      where: { nombre_subcategoria },
    });
    if (idSubcategoriaExist) {
      return res.status(404).json({
        status: "NOT FOUND",
        message:
          "La subcategoria existe, no se puede crear otra con el mismo ID",
      });
    }

    if (!nombre_subcategoria) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "Faltan el nombre de la subcategoria",
      });
    }

    const SubcategoriaExist = await subcategoria.findOne({
      where: {
        nombre_subcategoria: nombre_subcategoria,
      },
    });

    if (SubcategoriaExist) {
      return res.status(409).json({
        status: "CONFLICT",
        message: "La subcategoria ya existe en la Base de datos",
      });
    }

    const newSubcategoria = await subcategoria.create({
      id_categoria,
      nombre_subcategoria,
    });
    return res.status(201).json({ status: "CREATED", data: newSubcategoria });
  } catch (error) {
    console.error("Error creating subcategoria:", error);
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const deleteSubcategoria = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(400)
        .json({ status: "BAD REQUEST", message: "Dato vacio" });
    }

    const subcategoriaToDelete = await subcategoria.findByPk(id);

    if (!subcategoriaToDelete) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Subcategoria no encontrada" });
    } else {
      await subcategoriaToDelete.destroy();
      return res.status(200).json({
        status: "OK",
        message: "Subcategoria eliminada exitosamente",
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

module.exports = {
  getAllSubcategorias,
  editarNombreDelaSubCategoria,
  createSubcategoria,
  getSubcategoriaById,
  deleteSubcategoria,
};
