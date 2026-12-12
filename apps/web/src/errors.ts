import { ApiError } from "./api";

const REASONS: Record<string, string> = {
  slug_taken: "Já existe um registro ativo com este identificador (slug).",
  portfolio_archived: "O portfólio está arquivado.",
  project_archived: "O projeto está arquivado.",
  already_archived: "O registro já está arquivado.",
  has_active_projects: "Arquive os projetos ativos antes de arquivar o portfólio.",
  classification_below_portfolio: "A classificação do projeto não pode ser menos restritiva que a do portfólio.",
  project_classification_below_portfolio: "Há projetos ativos menos restritivos que a nova classificação do portfólio.",
  invalid_payload: "Os dados enviados são inválidos."
};

export function describeError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.reason && REASONS[error.reason]) return REASONS[error.reason] ?? "Operação recusada.";
    if (error.status === 404) return "Registro não encontrado ou sem permissão de acesso.";
    if (error.status === 403) return "Ação não permitida. Recarregue a página e tente novamente.";
    if (error.status === 503) return "Serviço indisponível no momento. Nenhuma alteração foi feita.";
  }
  return "Não foi possível concluir a operação. Verifique a conexão com a API.";
}
