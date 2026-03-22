import { getDb } from "@/lib/db";
import { LogIn } from "lucide-react";

// Forçamos a página a não ser cacheada (sempre carregar os últimos pedidos)
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const db = getDb();
  
  // Pegar todos os pedidos ordenados do mais recente ao mais antigo
  const requests = db.prepare("SELECT * FROM requests ORDER BY created_at DESC").all();

  return (
    <>
      <div className="blob blob-1"></div>
      <div className="blob blob-2" style={{ background: "rgba(16, 185, 129, 0.2)" }}></div>
      
      <main className="main-container" style={{ maxWidth: "1000px" }}>
        <div className="header">
          <h1>Painel de Pedidos 📋</h1>
          <p>
            Central de controle. Aqui estão todos os pedidos enviados pelo público.
          </p>
        </div>

        <div className="glass-card" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "600" }}>Total: {requests.length} pedidos</h2>
            <a href="/" className="btn btn-secondary" style={{ padding: "0.5rem 1rem", minWidth: "auto" }}>
              Voltar ao Site
            </a>
          </div>

          {requests.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--text-muted)" }}>
              <p>Nenhum pedido recebido ainda. Seja o primeiro a pedir!</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {requests.map((req) => (
                <div 
                  key={req.id} 
                  style={{ 
                    background: "rgba(0,0,0,0.3)", 
                    borderRadius: "16px", 
                    padding: "1.5rem",
                    border: "1px solid var(--glass-border)",
                    transition: "transform 0.2s"
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseOut={(e) => e.currentTarget.style.transform = "none"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "1rem" }}>
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                      <span 
                        style={{ 
                          padding: "0.25rem 0.75rem", 
                          borderRadius: "100px", 
                          fontSize: "0.8rem", 
                          fontWeight: "bold",
                          background: req.is_anonymous ? "rgba(239, 68, 68, 0.2)" : "rgba(79, 70, 229, 0.2)",
                          color: req.is_anonymous ? "var(--danger)" : "#a5b4fc"
                        }}
                      >
                        {req.is_anonymous ? "Anônimo" : "Via Google"}
                      </span>
                      {!req.is_anonymous && req.user_email && (
                        <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                          {req.user_email}
                        </span>
                      )}
                    </div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      {new Date(req.created_at).toLocaleString('pt-BR')}
                    </div>
                  </div>

                  <div style={{ 
                    fontSize: "1.1rem", 
                    lineHeight: "1.6", 
                    whiteSpace: "pre-wrap",
                    color: "var(--text-main)" 
                  }}>
                    {req.request_text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
