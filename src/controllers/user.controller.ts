import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";
import {
  createDebugUserService,
  createUserService,
  deactivateUserService,
  getActiveUsersService,
  getUserByEmailService,
  getUserByIdService,
  getUsersByRoleService,
  getUsersCountService,
  getUsersService,
  getInactiveUsersService,
  listUsersService,
  reactivateUserService,
  updateUserService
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

export async function listUsers(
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
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      throw new AppError("El ID debe ser un número", 400, {
        received: req.params.id
      });
    }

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
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      throw new AppError("El ID debe ser un número", 400, {
        received: req.params.id
      });
    }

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
    const id =Number(req.params.id);

    if (Number.isNaN(id)) {
      throw new AppError("El ID debe ser un número", 400, {
        received: req.params.id
      });
    }

    const reactivateUser = await reactivateUserService(id);

    return res.status(200).json({
      message: "Usuario activado correctamente",
      data: reactivateUser
    });

  } catch(error) {
    next(error);
  }
}