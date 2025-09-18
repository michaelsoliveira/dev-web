import { Request, Response } from 'express';
import * as UsersService from '../services/users.service';

export async function list(_req: Request, res: Response) {
  const users = await UsersService.list();
  res.json(users);
}

export async function getById(req: Request, res: Response) {
  const id = Number(req.params.id);
  const user = await UsersService.getById(id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

export async function create(req: Request, res: Response) {
  const { email, name, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }
  const user = await UsersService.create({ email, name, password });
  res.status(201).json(user);
}

export async function update(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { email, name, password } = req.body;
  try {
    const user = await UsersService.update(id, { email, name, password });
    res.json(user);
  } catch (err: any) {
    if (err?.code === 'P2025') {
      return res.status(404).json({ message: 'User not found' });
    }
    throw err;
  }
}

export async function remove(req: Request, res: Response) {
  const id = Number(req.params.id);
  try {
    await UsersService.remove(id);
    res.status(204).send();
  } catch (err: any) {
    if (err?.code === 'P2025') {
      return res.status(404).json({ message: 'User not found' });
    }
    throw err;
  }
}
