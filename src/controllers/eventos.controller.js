// CONTROLLER de Evento. API: listarApi -> 200 json; criar -> 201 json.
// TELA (SSR): pagina(req,res,next) deve renderizar 'eventos/index' com { titulo, eventos }.
export class EventosController {
  constructor(service) { 
    this.service = service; 
    for (const m of ["listar", "criar"]) this[m] = this[m].bind(this);
  }
  // TODO: listarApi, criar, pagina.
  async listar(req, res, next){
    try { res.json(await this.service.listar());} catch(e) { next(e); }
  }

  async criar(req, res, next){
    try { res.satus(201).json(await this.service.criar(req.body));} catch(e) { next(e); }
  }

}
