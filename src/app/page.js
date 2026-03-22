"use client";

import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { Send, LogIn, LogOut, CheckCircle2, AlertCircle } from "lucide-react";

export default function Home() {
  const { data: session, status } = useSession();
  const [requestText, setRequestText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const isAuthLoading = status === "loading";

  const handleSubmit = async (isAnonymous) => {
    if (!requestText.trim()) {
      setMessage({ type: "error", text: "Por favor, descreva o seu pedido." });
      return;
    }

    setIsLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const payload = {
        request_text: requestText,
        is_anonymous: isAnonymous,
        user_email: isAnonymous ? null : session?.user?.email,
      };

      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Ocorreu um erro ao processar o pedido.");
      }

      setMessage({ type: "success", text: "Pedido recebido com sucesso! Em breve você será contatado." });
      setRequestText("");
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <main className="main-container">
        <div className="header">
          <h1>Eu Quero...</h1>
          <p>
            Conte-nos o seu desejo. Se for algo pelo qual você está disposto a pagar,
            nós resolveremos para você. Sem complicações, direto ao ponto.
          </p>
        </div>

        <div className="glass-card">
          {session ? (
            <div className="user-profile">
              {session.user?.image && (
                <img src={session.user.image} alt={session.user.name || "Usuario"} />
              )}
              <div>
                <strong>{session.user?.name}</strong>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                  {session.user?.email}
                </div>
              </div>
              <button 
                onClick={() => signOut()} 
                className="btn btn-secondary" 
                style={{ padding: "0.5rem 1rem", minWidth: "auto", marginLeft: "auto" }}
                title="Sair"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <p style={{ color: "var(--text-muted)", marginBottom: "1rem", fontSize: "0.95rem" }}>
                Identifique-se para acompanhamento ou envie anonimamente.
              </p>
              <button 
                onClick={() => signIn("google")} 
                className="btn btn-secondary"
                disabled={isAuthLoading}
                style={{ width: "100%", maxWidth: "350px", margin: "0 auto" }}
              >
                {isAuthLoading ? <div className="spinner"></div> : <LogIn size={20} />}
                Entrar com o Google
              </button>
            </div>
          )}

          <div className="input-wrapper">
            <textarea
              className="premium-textarea"
              placeholder="Descreva detalhadamente o que você deseja receber, e o quanto estaria disposto a investir..."
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div className="actions">
            {session ? (
              <button 
                className="btn btn-primary" 
                onClick={() => handleSubmit(false)}
                disabled={isLoading || !requestText.trim()}
                style={{ flex: "1 1 100%" }}
              >
                {isLoading ? <div className="spinner"></div> : <Send size={20} />}
                Fazer Pedido em meu nome
              </button>
            ) : (
              <button 
                className="btn btn-primary" 
                onClick={() => handleSubmit(true)}
                disabled={isLoading || !requestText.trim()}
                style={{ flex: "1 1 100%" }}
              >
                {isLoading ? <div className="spinner"></div> : <Send size={20} />}
                Fazer Pedido Anonimamente
              </button>
            )}
          </div>

          {message.text && (
            <div className={`status-message ${message.type === 'error' ? 'status-error' : 'status-success'}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                {message.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                {message.text}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
