// Validação de ENTRADA (formato/obrigatoriedade). Em caso de erro, responda
// `res.status(400).json({ erros: [...] })` e NÃO chame next().
//
// Núcleo:
//   validarLocal  — nome e cidade obrigatórios.
//   validarEvento — titulo obrigatório; data no formato AAAA-MM-DD; vagas inteiro > 0;
//                   localId inteiro válido.

export function validarLocal(req, res, next) {
  // TODO: validar req.body.{nome, cidade}
  const { nome, cidade } = req.body ?? {};
  const erros = [];

  if(!nome) erros.push("Nome do local é obrigatório.")
  if(!cidade) erros.push("Cidade do local é obrigatória.")
  if(erros.length) return res.status(400).json({ erros });

  next();
}

export function validarEvento(req, res, next) {
  // TODO: validar req.body.{titulo, data, vagas, localId}
  const { titulo, data, vagas, localId } = req.body ?? {};
  next();
}

// ── BÔNUS ──
export function validarParticipante(req, res, next) {
  // TODO: validar req.body.{nome, email}
  next();
}

export function validarInscricao(req, res, next) {
  // TODO: validar req.body.{participanteId, eventoId}
  next();
}
