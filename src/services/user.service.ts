import { AppError } from "../errors/AppError";
import {
  createUser,
  findActiveUsers,
  findAllUsers,
  findUserByEmail,
  findUserById,
  findUsersCount,
  findUsersByRole,
  findInactiveUsers
} from "../repositories/user.repository";

type CreateDebugUserInput = {
  name: unknown;
  email: unknown;
  password: unknown;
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

export async function getUsersService() {
  return findAllUsers();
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

export async function createDebugUserService(input: CreateDebugUserInput) {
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