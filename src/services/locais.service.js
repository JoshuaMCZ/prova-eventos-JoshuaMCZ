// SERVIÇO de Local — regras de negócio. Métodos: listar(), criar(dados).
import { AppError } from "../utils/appError.js"

export class LocaisService {
  constructor(repo) { this.repo = repo; }

  async listar(){
    return this.repo.listarTodos();
  }

  async criar(dados){
    return this.repo.criar(dados);
  }
}
