import { AppError } from "../errors/AppError";
import {
  createUser,
  deactivateUser,
  findActiveUsers,
  findAllUsers,
  findInactiveUsers,
  findUserByEmail,
  findUserById,
  findUsersByRole,
  findUsersCount,
  reactivateUser,
  updateUser
} from "../repositories/user.repository";

type CreateUserInput = {
  name: unknown;
  email: unknown;
  password: unknown;
};

type UpdateUserInput = {
  name?: unknown;
  email?: unknown;
  isActive?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isValidBasicEmail(value: string): boolean {
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
  return emailRegex.test(value);
}

function isValidPassword(value: string): boolean {
  const regex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/;
  return regex.test(value);
}

export async function listUsersService() {
  return findAllUsers();
}

export async function getUsersService() {
  return listUsersService();
}

export async function getActiveUsersService() {
  return findActiveUsers();
}

export async function getUserByIdService(id: number) {
  const user = await findUserById(id);

  if (!user) {
    throw new AppError("Usuario no encontrado", 404, { id });
  }

  return user;
}

export async function getUsersCountService(){
    return findUsersCount();
}

export async function getUsersByRoleService(role: string){
    const cleanRole = String(role).trim().toUpperCase();

    if (cleanRole !== "USER" && cleanRole !== "ADMIN") {
        throw new AppError("El rol proporcionado no es válido. Debe ser 'USER' o 'ADMIN'.", 400, {
            received: cleanRole
        })
    }

    const usersByRole = await findUsersByRole(cleanRole)

    return {
        usersByRole,
        cleanRole
    };
}

export async function getUserByEmailService(email: string) {
    
    const cleanEmail = normalizeEmail(email);

    const data = await findUserByEmail(email);

    if(!data) {
        throw new AppError("Usuario no encontrado", 404, {
            email: cleanEmail
        })
    }

    return data;
}

export async function getInactiveUsersService() {
  return findInactiveUsers();
}

export async function createUserService(input: CreateUserInput) {
  const { name, email, password } = input;

  if (!isNonEmptyString(name)) {
    throw new AppError("El nombre debe ser un texto no vacío", 400);
  }

  if (!isNonEmptyString(email)) {
    throw new AppError("El email debe ser un texto no vacío", 400);
  }

  if (!isNonEmptyString(password)) {
    throw new AppError("La contraseña debe ser un texto no vacío", 400);
  }

  const cleanName = name.trim();
  const cleanEmail = normalizeEmail(email);
  const cleanPassword = password.trim();

  if (!isValidBasicEmail(cleanEmail)) {
    throw new AppError("El email no tiene un formato válido", 400);
  }

  if (!isValidPassword(cleanPassword)) {
    throw new AppError("La contraseña debe tener al menos 8 caracteres e incluir al menos una letra, un número y un carácter especial", 400);
  }

  const existingUser = await findUserByEmail(cleanEmail);

  if (existingUser) {
    throw new AppError("El email ya está registrado", 409, {
      email: cleanEmail
    });
  }

  return createUser({
    name: cleanName,
    email: cleanEmail,
    passwordHash: `hash_temporal_${cleanPassword}`
  });
}

export async function createDebugUserService(input: CreateUserInput) {
  return createUserService(input);
}

export async function updateUserService(id: number, input: UpdateUserInput) {
  const currentUser = await findUserById(id);

  if (!currentUser) {
    throw new AppError("Usuario no encontrado", 404, { id });
  }

  const dataToUpdate: {
    name?: string;
    email?: string;
    isActive?: boolean;
  } = {};

  if (input.name !== undefined) {
    if (!isNonEmptyString(input.name)) {
      throw new AppError("El nombre debe ser un texto no vacío", 400);
    }

    dataToUpdate.name = input.name.trim();
  }

  if (input.email !== undefined) {
    if (!isNonEmptyString(input.email)) {
      throw new AppError("El email debe ser un texto no vacío", 400);
    }

    const cleanEmail = normalizeEmail(input.email);

    if (!isValidBasicEmail(cleanEmail)) {
      throw new AppError("El email no tiene un formato válido", 400);
    }

    const existingUser = await findUserByEmail(cleanEmail);

    if (existingUser && existingUser.id !== id) {
      throw new AppError("El email ya está registrado", 409, {
        email: cleanEmail
      });
    }

    dataToUpdate.email = cleanEmail;
  }

  if (input.isActive !== undefined) {
    if (typeof input.isActive !== "boolean") {
      throw new AppError("isActive debe ser true o false", 400);
    }

    dataToUpdate.isActive = input.isActive;
  }

  const hasChanges = Object.keys(dataToUpdate).length > 0;

  if (!hasChanges) {
    throw new AppError("Debes enviar al menos un campo para actualizar", 400);
  }

  return updateUser(id, dataToUpdate);
}

export async function deactivateUserService(id: number) {
  const user = await findUserById(id);

  if (!user) {
    throw new AppError("Usuario no encontrado", 404, { id });
  }

  if (!user.isActive) {
    throw new AppError("El usuario ya estaba desactivado", 409, { id });
  }

  return deactivateUser(id);
}

export async function reactivateUserService(id: number) {
  const user = await findUserById(id);

  if (!user) {
    throw new AppError("Usuario no encontrado", 404, { id });
  }

  if (user.isActive) {
    throw new AppError("El usuario ya estaba activado", 409, { id });
  }

  return reactivateUser(id);
}