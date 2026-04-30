import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function AdminLogin() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/admin" replace />;
  if (user === null) return null; // checking

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) setError(res.error);
    else navigate("/admin", { replace: true });
  };

  return (
    <div
      className="min-h-screen bg-[#F8F6F4] flex items-center justify-center px-6"
      data-testid="admin-login-page"
    >
      <div className="w-full max-w-md">
        <a
          href="/"
          className="text-xs uppercase tracking-[0.25em] text-[#9F8271] mb-12 flex items-center gap-3"
          data-testid="back-to-site-link"
        >
          <span className="h-px w-10 bg-[#9F8271]" />
          ← Voltar ao site
        </a>

        <h1 className="font-serif text-5xl font-light tracking-tighter leading-[1.05] text-[#2A2725] mt-10">
          Painel <span className="italic text-[#9F8271]">admin</span>
        </h1>
        <p className="mt-4 text-base font-light text-[#2A2725]/70 leading-relaxed">
          Acesso restrito para gerenciar serviços, preços e informações do studio.
        </p>

        <form
          onSubmit={onSubmit}
          className="mt-12 space-y-5"
          data-testid="admin-login-form"
        >
          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-[#9F8271] mb-2 block">
              E-mail
            </label>
            <div className="relative">
              <Mail
                size={18}
                strokeWidth={1.5}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9F8271]"
              />
              <input
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[#2A2725]/15 bg-[#F8F6F4] focus:outline-none focus:border-[#9F8271] transition-colors text-[#2A2725]"
                data-testid="admin-email-input"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-[#9F8271] mb-2 block">
              Senha
            </label>
            <div className="relative">
              <Lock
                size={18}
                strokeWidth={1.5}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9F8271]"
              />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-[#2A2725]/15 bg-[#F8F6F4] focus:outline-none focus:border-[#9F8271] transition-colors text-[#2A2725]"
                data-testid="admin-password-input"
              />
            </div>
          </div>

          {error && (
            <p
              className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
              data-testid="admin-login-error"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded-full bg-[#2A2725] text-[#F8F6F4] hover:bg-[#9F8271] transition-all duration-500 disabled:opacity-50"
            data-testid="admin-login-submit"
          >
            <span className="text-sm uppercase tracking-[0.2em]">
              {loading ? "Entrando..." : "Entrar"}
            </span>
            <ArrowRight
              size={18}
              strokeWidth={1.5}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </form>
      </div>
    </div>
  );
}
