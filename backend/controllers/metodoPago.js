var { metodo_pago, usuario } = require("../models");

const listarMetodoPagoByUser = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res
      .status(400)
      .json({ status: "BAD REQUEST", message: "Dato vacio" });
  }

  try {
    const user = await usuario.findByPk(id);

    if (!user) {
      return res
        .status(404)
        .json({ status: "NOT FOUND", message: "Usuario no encontrado" });
    }

    const metodoPago = await metodo_pago.findAll({ where: { id_usuario: id } });
  } catch (error) {
    return res.status(500).json({
      message: "Error internal Server :c",
      error: error.message,
    });
  }
};
