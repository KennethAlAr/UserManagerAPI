import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import {
  createDebugUserService,
  getActiveUsersService,
  getUserByIdService,
  getUsersService,
  getUsersCountService,
  getUsersByRoleService,
  getUserByEmailService,
  getInactiveUsersService
} from "../services/user.service";

export async function getActiveUsers(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const users = await getActiveUsersService();

    return res.status(200).json({
      message: "Usuarios activos obtenidos con Prisma",
      total: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
}

export async function getUsers(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const users = await getUsersService();

    return res.status(200).json({
      message: "Usuarios obtenidos con Prisma",
      total: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
}

export async function getUsersCount(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try{
    const total = await getUsersCountService();

    return res.status(200).json({
        message: "Número de usuarios en la base de datos",
        total: total
      });
  } catch (error) {
    next(error);
  }
}

export async function getUsersByRole(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try{
    const role = String(req.params.role);
    
    const { usersByRole, cleanRole } = await getUsersByRoleService(role);

    return res.status(200).json({
      message: `Listado de usuarios con rol '${cleanRole}'`,
      total: usersByRole.length,
      data: usersByRole
    })

  } catch (error) {
    next(error);
  }
}

export async function getUserById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      throw new AppError("El ID debe ser un número", 400, {
        received: req.params.id
      });
    }

    const user = await getUserByIdService(id);

    return res.status(200).json({
      message: "Usuario encontrado con Prisma",
      data: user
    });
  } catch (error) {
    next(error);
  }
}

export async function getUserByEmail(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const email = String(req.params.email);
    const data = await getUserByEmailService(email);

    res.status(200).json({
      message: "Búsqueda de usuario por email",
      data: data
    });
  } catch (error) {
    next(error);
  }
}

export async function getInactiveUsers(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const users = await getInactiveUsersService();

    return res.status(200).json({
      message: "Usuarios inactivos obtenidos con Prisma",
      total: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
}

export async function createDebugUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const createdUser = await createDebugUserService(req.body);

    return res.status(201).json({
      message: "Usuario creado con Prisma",
      data: createdUser
    });
  } catch (error) {
    next(error);
  }
}