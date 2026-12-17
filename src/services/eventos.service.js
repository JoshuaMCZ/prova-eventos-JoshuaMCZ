import { AppError } from '../utils/appError.js';
// SERVIÇO de Evento — inclui a REGRA DO 1-N: o local informado precisa EXISTIR
// (senão lance `new AppError('local inexistente', 404)`).
// Métodos: listar(), buscarPorId(id), criar({ titulo, data, vagas, localId }).
export class EventosService {
  constructor(repo, locaisRepo) { this.repo = repo; this.locaisRepo = locaisRepo; }
  // TODO: implemente os métodos.
  async listar(){
    return this.repo.listarTodos();
  }
  async buscarPorId(id){
    return this.repo.buscarPorId(id);
  }
  async criar(dados){
    const local = await this.locaisRepo.buscarPorId(dados.localId);
    if (!local) throw new AppError("Local não existe.", 404);
    return this.repo.criar(dados);
  }
}
