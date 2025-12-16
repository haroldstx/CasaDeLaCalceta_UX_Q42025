//end points for users
const e = require("express");
const { usuario, rol } = require("../models");
const { Model } = require("sequelize");

const getAllUsers = async (req, res) => {
  try {
    const users = await usuario.findAll();
    if (users === null || users.length > 0) {
      res.status(200).json(users);
    } else {
      res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen usuarios en la Base de datos",
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error internal Server :c", error: error.message });
  }
};

const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await usuario.findByPk(id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: "User not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error retrieving user" });
  }
};

const checkUserRole = async (req, res) => {
  const { correo } = req.body;

  if (!correo) {
    return res.status(400).json({
      status: "BAD REQUEST",
      message: "Envie el correo del usuario a verificar",
    });
  }

  try {
    // Buscar usuario con sus roles
    const user = await usuario.findOne({
      where: { correo },
      include: {
        model: rol,
        as: "roles",
        attributes: ["nombre"],
        through: { attributes: [] }, // ignorar tabla intermedia
      },
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    // Extraer los nombres de los roles
    const roleNames = user.roles.map((r) => r.nombre);

    if (roleNames.includes("admin")) {
      return res.json(roleNames);
    } else if (roleNames.includes("cliente")) {
      return res.json(roleNames);
    } else {
      return res.json(roleNames);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error interno del servidor" });
  }
};

const createUser = async (req, res) => {
  try {
    console.log("este es el req, recibido: ", req.body);
    const clienteRole = await rol.findOne({ where: { nombre: "cliente" } });
    console.log("Rol encontrado:", clienteRole);
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        status: "JSON EMPTY",
        message: "Envie todos los datos requeridos",
      });
    }

    const userExists = await usuario.findOne({
      where: { correo: req.body.correo },
    });
    if (userExists) {
      return res.status(409).json({
        status: "CONFLICT",
        message: "El correo ya esta registrado en la Base de datos",
      });
    }
    const newUser = await usuario.create(req.body);
    await newUser.addRole(clienteRole.id);
    if (!newUser) {
      return res.status(400).json({
        status: "BAD REQUEST",
        error: "Valide la informacion enviada",
      });
    } else {
      return res
        .status(201)
        .json({ message: "Usuario creado Exitosamente!", newUser });
    }
  } catch (error) {
    return res.status(500).json({ error: "Error Internal Server" });
  }
};

const DeshabilitarUser = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      status: "BAD REQUEST",
      message: "Envie el id del usuario a deshabilitar",
    });
  }

  try {
    const user = await usuario.findByPk(id);
    console.log(user);

    if (!user) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen ese usuario la Base de datos",
      });
    }
    if (user.Habilitado) {
      user.Habilitado = 0;
      await user.save();
      return res
        .status(200)
        .json({ status: "SUCCESS", message: `Usuario Deshabilitado` });
    } else {
      return res
        .status(400)
        .json({ message: "EL Usuario ya esta deshabilitado" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error Internal Server" });
  }
};

const HabilitarUser = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({
      status: "BAD REQUEST",
      message: "Envie el id del usuario a habilitar",
    });
  }

  try {
    const user = await usuario.findByPk(id);
    console.log(user);

    if (!user) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "No Existen ese usuario la Base de datos",
      });
    }

    if (!user.Habilitado) {
      user.Habilitado = true;
      await user.save();
      return res
        .status(200)
        .json({ status: "SUCCESS", message: `Usuario Habilitado` });
    } else {
      return res.status(400).json({ message: "EL Usuario ya esta Habilitado" });
    }
  } catch (error) {
    res.status(500).json({ error: "Error Internal Server" });
  }
};

const MakeLogin = async (req, res) => {
  const { correo, password } = req.body;

  try {
    if (!correo || !password) {
      return res.status(400).json({
        status: "BAD REQUEST",
        message: "Envie email y password",
      });
    }

    const user = await usuario.findOne({
      where: { correo, password },
      include: [
        {
          model: rol,
          as: "roles",
          attributes: ["nombre"],
        },
      ],
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json({ message: "Login successful", user });
  } catch (error) {
    return res.status(500).json({ error: "Error Internal Server" });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  DeshabilitarUser,
  HabilitarUser,
  MakeLogin,
  checkUserRole,
};
