import { prisma } from '../config/database.js';
// REPOSITÓRIO de Local — a única camada que conversa com o Prisma.
// Métodos: listarTodos(), buscarPorId(id), criar({ nome, cidade }). Tudo assíncrono.
export class LocaisRepositoryPrisma {
  async listarTodos(){
    return this.prisma.local.findMany({ orderBy: {nome: "asc"} });
  }

  async buscarPorId(id){
    return prisma.local.findUnique({ where: { id } });
  }

  async criar(dados){
    return prisma.local.create({ data: dados });
  }
}
