import { prisma } from '../config/database.js';
// REPOSITÓRIO de Evento.
// IMPORTANTE: na listagem, TRAGA JUNTO o local de cada evento (include) — a API e a
// tela precisam do nome do local. Métodos: listarTodos(), buscarPorId(id), criar(dados).
export class EventosRepositoryPrisma {
  // TODO: implemente os métodos (lembre do include do local).
  async listarTodos(){
    return this.prisma.evento.findMany();
  }
  async buscarPorId(id){
    return this.prisma.evento.findUnique({ where: { id } });
  }

  async criar(dados){
    return this.prisma.evento.create({ data: dados, include: { curso: true } });
  }
}
