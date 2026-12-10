import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/userModel.js";
import { MediaSet } from "../models/mediaSetModel.js";
import { deleteMediaSetFiles } from "../utils/cloudinaryUtils.js";

interface CreateUser {
  name: string;
  email: string;
  password: string;
  role: "artist";
  managerId: string;
}

export const getUsers = async (req: Request, res: Response) => {
  try {
    const { role, id } = req.user;
    if (role !== "manager" || !id) {
      return res.status(403).json({ message: "No autorizado" });
    }
    const allUsers = await User.find({
      managerId: id,
    });
    const users = allUsers.map((user) => ({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    }));
    return res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error al traer los usuarios" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Datos incompletos" });
    }
    const { role, id } = req.user;
    if (role !== "manager" || !id) {
      return res.status(403).json({ message: "No autorizado" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Usuario ya registrado" });
    }

    const saltRounds = Number.parseInt(
      String(process.env.BCRYPT_SALT_ROUNDS ?? 10),
      10,
    );

    const hashed = await bcrypt.hash(password, saltRounds);
    const user: CreateUser = {
      name,
      email,
      password: hashed,
      role: "artist",
      managerId: id,
    };
    const newUser = await User.create(user);
    return res.status(201).json({
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      managerId: newUser.managerId,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear al usuario" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id: userId } = req.params;
    const { role, id: managerId } = req.user;

    if (role !== "manager" || !managerId) {
      return res.status(403).json({ message: "Credenciales incorrectas" });
    }

    const user = await User.findOne({ _id: userId, managerId: managerId });
    if (!user) {
      return res.status(404).json({ message: "El usuario no existe" });
    }
    return res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error en la petición" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const { id: userId } = req.params;
    const { role, id: managerId } = req.user;
    const { name, email, password } = req.body;

    if (role !== "manager" || !managerId) {
      return res.status(403).json({ message: "Credenciales invalidas" });
    }
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "No hay cambios que actualizar" });
    }

    if (
      (name !== undefined && typeof name !== "string") ||
      (email !== undefined && typeof email !== "string") ||
      (password !== undefined && typeof password !== "string")
    ) {
      return res.status(400).json({ message: "Datos inválidos" });
    }

    const normalizedName = name !== undefined ? name.trim() : undefined;
    if (normalizedName !== undefined && !normalizedName) {
      return res
        .status(400)
        .json({ message: "El nomrbre no puede estar vacío" });
    }
    const normalizedEmail =
      email !== undefined ? email.trim().toLowerCase() : undefined;
    if (normalizedEmail !== undefined && !normalizedEmail) {
      return res.status(400).json({ message: "El email no puede estar vacío" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (normalizedEmail !== undefined && !emailRegex.test(normalizedEmail)) {
      return res.status(400).json({ message: "Formato de email inválido" });
    }
    if (password !== undefined && password.length < 6) {
      return res
        .status(400)
        .json({ message: "La contraseña debe tener mínimo 6 caracteres" });
    }

    if (!userId) {
      return res.status(400).json({ message: "Credenciales invalidas" });
    }

    if (normalizedEmail !== undefined) {
      const existingUser = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: userId },
      });
      if (existingUser) {
        return res.status(409).json({ message: "Email no disponible" });
      }
    }

    const updateObj: {
      name?: string;
      email?: string;
      password?: string;
    } = {};

    if (normalizedName) updateObj.name = normalizedName;
    if (normalizedEmail) updateObj.email = normalizedEmail;
    if (password) {
      const saltRounds = Number.parseInt(
        String(process.env.BCRYPT_SALT_ROUNDS ?? 10),
        10,
      );
      updateObj.password = await bcrypt.hash(password, saltRounds);
    }

    if (Object.keys(updateObj).length === 0) {
      return res.status(400).json({ message: "No hay cambiso que actualizar" });
    }

    const user = await User.findOneAndUpdate(
      { _id: userId, managerId: managerId },
      updateObj,
      {
        new: true,
      },
    );

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    return res.json(user);
  } catch (error) {
    console.log("ERROR", error);
    return res.status(500).json({ message: "Error en la petición" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id: userId } = req.params;
    const { role, id: managerId } = req.user;

    if (role !== "manager" || !managerId) {
      return res.status(403).json({ message: "Credenciales invalidas" });
    }

    const user = await User.findOne({
      _id: userId,
      managerId: managerId,
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    const mediaSets = await MediaSet.find({ artistId: user._id });

    const results = await Promise.all(
      mediaSets.map((mediaSet) => deleteMediaSetFiles(mediaSet)),
    );

    if (!results.every((result) => result === true)) {
      return res.status(500).json({
        message: "Error al eliminar las imágenes de Cloudinary",
      });
    }

    // 5. Eliminamos las colecciones de MongoDB.
    await MediaSet.deleteMany({ artistId: user._id });

    // 6. Eliminamos al artista.
    await User.findOneAndDelete({
      _id: userId,
      managerId: managerId,
    });

    return res.status(200).json({
      message: "Usuario borrado correctamente",
    });
  } catch (error) {
    return res.status(500).json({ message: "Error en la petición" });
  }
};
