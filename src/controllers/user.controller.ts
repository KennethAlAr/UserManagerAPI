import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import {
  createUserService,
  deactivateUserService,
  getActiveUsersService,
  getUserByEmailService,
  getUserByIdService,
  getUsersByRoleService,
  getInactiveUsersService,
  listUsersService,
  reactivateUserService,
  updateUserService
} from "../services/user.service";
import { parseIdParam } from "../utils/parse.utils";

export async function getUserByEmailController(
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

export async function getUserByIdController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = parseIdParam(req.params.id as string);

    const user = await getUserByIdService(id);

    return res.status(200).json({
      message: "Usuario encontrado con Prisma",
      data: user
    });
  } catch (error) {
    next(error);
  }
}

export async function getUsersByRoleController(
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

export async function listUsersController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const activeQuery = req.query.active;

    if (!activeQuery) {
      const users = await listUsersService();

      return res.status(200).json({
        message: "Usuarios obtenidos correctamente",
        total: users.length,
        data: users
      });
    }

    if(activeQuery !== "true" && activeQuery !== "false") {
      throw new AppError("El parámetro 'active' solo puede ser 'true' o 'false'", 400, {
            received: activeQuery
        })
    }

    if(activeQuery === "true") {
      const activeUsers = await getActiveUsersService();

      return res.status(200).json({
        message: "Lista de usuarios activos",
        total: activeUsers.length,
        data: activeUsers
      });
    }

    if(activeQuery === "false") {
      const inactiveUsers = await getInactiveUsersService();

      return res.status(200).json({
        message: "Lista de usuarios inactivos",
        total: inactiveUsers.length,
        data: inactiveUsers
      });
    }
    
  } catch (error) {
    next(error);
  }
}

export async function createUserController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const createUser = await createUserService(req.body);

    return res.status(201).json({
      message: "Usuario creado correctamente",
      data: createUser
    });
  } catch (error) {
    next(error);
  }
}

export async function updateUserController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = parseIdParam(req.params.id as string);

    const updatedUser = await updateUserService(id, req.body);

    return res.status(200).json({
      message: "Usuario actualizado correctamente",
      data: updatedUser
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteUserController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = parseIdParam(req.params.id as string);

    const deactivateUser = await deactivateUserService(id);

    return res.status(200).json({
      message: "Usuario desactivado correctamente",
      data: deactivateUser
    });
  } catch (error) {
    next(error);
  }
}

export async function reactivateUserController(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const id = parseIdParam(req.params.id as string);

    const reactivateUser = await reactivateUserService(id);

    return res.status(200).json({
      message: "Usuario activado correctamente",
      data: reactivateUser
    });

  } catch(error) {
    next(error);
  }
}