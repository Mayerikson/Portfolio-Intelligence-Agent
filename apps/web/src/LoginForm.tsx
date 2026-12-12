import { useState, type FormEvent } from "react";
import { ApiError } from "./api";

function describeLoginError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 401) return "Usuário ou senha inválidos.";
    if (error.status === 429) return "Muitas tentativas. Aguarde um minuto e tente novamente.";
    if (error.status === 403) return "Origem não permitida. Abra o app em http://localhost:5173.";
    if (error.status === 503) return "Serviço indisponível no momento. Tente novamente.";
  }
  return "Não foi possível entrar. Verifique a conexão com a API.";
}

export function LoginForm({ onLogin }: { onLogin: (username: string, password: string) => Promise<void> }) {
  const [username, setUsername] = useState("owner");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setMessage(null);
    try {
      await onLogin(username, password);
    } catch (error) {
      setMessage(describeLoginError(error));
      setBusy(false);
    }
  };

  return (
    <section className="auth-card" aria-labelledby="login-title">
      <h2 id="login-title">Entrar no PIA</h2>
      <p>Ambiente local. Use as credenciais do owner configuradas no seu .env.</p>
      <form
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          void submit();
        }}
      >
        <label>
          Usuário
          <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
        </label>
        <label>
          Senha
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
        </label>
        {message && <p className="form-error" role="alert">{message}</p>}
        <button className="btn primary" type="submit" disabled={busy || password.length === 0}>{busy ? "Entrando…" : "Entrar"}</button>
      </form>
    </section>
  );
}
