import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt';
import { createError } from '../middleware/errorHandler';
import { LoginDTO } from '../types';

const prisma = new PrismaClient();

/**
 * Admin login
 */
export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password }: LoginDTO = req.body;

    // Find admin user
    const admin = await prisma.adminUser.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!admin) {
      throw createError('Invalid credentials', 401);
    }

    // Verify password
    const isValid = await bcrypt.compare(password, admin.passwordHash);
    if (!isValid) {
      throw createError('Invalid credentials', 401);
    }

    // Update last login
    await prisma.adminUser.update({
      where: { id: admin.id },
      data: { lastLogin: new Date() },
    });

    // Generate JWT token
    const token = generateToken({
      userId: admin.id,
      email: admin.email,
      role: admin.role,
    });

    res.json({
      token,
      user: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get current admin user
 */
export async function getCurrentUser(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      throw createError('Not authenticated', 401);
    }

    const admin = await prisma.adminUser.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        email: true,
        role: true,
        lastLogin: true,
        createdAt: true,
      },
    });

    if (!admin) {
      throw createError('User not found', 404);
    }

    res.json(admin);
  } catch (error) {
    next(error);
  }
}
