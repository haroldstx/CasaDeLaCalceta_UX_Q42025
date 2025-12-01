const { alerta_stock, producto } = require("../models");


const getAllAlertas = async (req, res) => {
  try {
    const alertas = await alerta_stock.findAll({
      include: [{ model: producto, as: "producto" }],
    });
    if (alertas.length === 0) {
      return res.status(200).json({ message: "No hay alertas de stock" });
    }
    res.status(200).json(alertas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAlertaById = async (req, res) => {
  const { id } = req.params;
  try {
    const alerta = await alerta_stock.findByPk(id, {
      include: [{ model: producto, as: "producto" }],
    });
    if (!alerta) {
      return res.status(404).json({ message: "Alerta no encontrada" });
    }
    res.status(200).json(alerta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const createAlerta = async (req, res) => {
  try {
    const { id_producto, mensaje, nivel_stock, checked, fecha } = req.body;
    const nuevaAlerta = await alerta_stock.create({
      id_producto,
      mensaje,
      nivel_stock,
      checked: checked || false,
      fecha: fecha || new Date(),
    });
    res.status(201).json({ message: "Alerta creada", nuevaAlerta });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateAlerta = async (req, res) => {
  const { id } = req.params;
  try {
    const alerta = await alerta_stock.findByPk(id);
    if (!alerta) return res.status(404).json({ message: "Alerta no encontrada" });

    await alerta.update(req.body);
    res.status(200).json({ message: "Alerta actualizada", alerta });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const checkAlerta = async (req, res) => {
  const { id } = req.params;
  try {
    const alerta = await alerta_stock.findByPk(id);
    if (!alerta) return res.status(404).json({ message: "Alerta no encontrada" });

    alerta.checked = true;
    await alerta.save();
    res.status(200).json({ message: "Alerta marcada como revisada", alerta });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteAlerta = async (req, res) => {
  const { id } = req.params;
  try {
    const alerta = await alerta_stock.findByPk(id);
    if (!alerta) return res.status(404).json({ message: "Alerta no encontrada" });

    await alerta.destroy();
    res.status(200).json({ message: "Alerta eliminada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllAlertas,
  getAlertaById,
  createAlerta,
  updateAlerta,
  checkAlerta,
  deleteAlerta,
};
