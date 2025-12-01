const { inventario_transaccion } = require("../models");

const getAllTransacciones = async (req, res) => {
  try {
    const data = await inventario_transaccion.findAll();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

const getTransaccionById = async (req, res) => {
  try {
    const { id } = req.params;
    const transaccion = await inventario_transaccion.findByPk(id);

    if (!transaccion) {
      return res.status(404).json({ message: "Transacción no encontrada" });
    }

    res.status(200).json(transaccion);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const createTransaccion = async (req, res) => {
  try {
    if (!req.body || Object.keys(req.body).length === 0)
      return res.status(400).json({ message: "JSON vacío" });

    const nueva = await inventario_transaccion.create(req.body);
    res.status(201).json({ message: "Transacción creada correctamente", nueva });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

const updateTransaccion = async (req, res) => {
  try {
    const { id } = req.params;
    const transaccion = await inventario_transaccion.findByPk(id);

    if (!transaccion)
      return res.status(404).json({ message: "Transacción no encontrada" });

    await transaccion.update(req.body);
    res.status(200).json({ message: "Actualizado correctamente", transaccion });

  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const deleteTransaccion = async (req, res) => {
  try {
    const { id } = req.params;
    const transaccion = await inventario_transaccion.findByPk(id);

    if (!transaccion)
      return res.status(404).json({ message: "Transacción no encontrada" });

    await transaccion.destroy();
    res.status(200).json({ message: "Transacción eliminada" });

  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  getAllTransacciones,
  getTransaccionById,
  createTransaccion,
  updateTransaccion,
  deleteTransaccion,
};
