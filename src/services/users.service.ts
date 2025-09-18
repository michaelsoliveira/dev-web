import prisma from '../prisma/client';

type UpsertUser = {
  email?: string;
  name?: string | null;
  password?: string;
};

export async function list() {
  return prisma.user.findMany({ orderBy: { id: 'asc' } });
}

export async function getById(id: number) {
  return prisma.user.findUnique({ where: { id } });
}

export async function create(data: { email: string; name?: string | null; password: string }) {
  return prisma.user.create({ data });
}

export async function update(id: number, data: UpsertUser) {
  return prisma.user.update({
    where: { id },
    data,
  });
}

export async function remove(id: number) {
  return prisma.user.delete({ where: { id } });
}
