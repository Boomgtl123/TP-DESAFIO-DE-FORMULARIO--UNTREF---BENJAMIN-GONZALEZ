import { useMemo, useState } from "react";

const isEmailLike = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function Login({ onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [result, setResult] = useState(null); // { type: 'success'|'danger', text: string }

  const canSubmit = useMemo(() => email.trim() && password.trim(), [email, password]);

  const validate = () => {
    if (!email.trim() || !password.trim()) {
      return { type: "danger", text: "❌ Todos los campos son obligatorios." };
    }
    if (!isEmailLike(email.trim())) {
      return { type: "danger", text: "❌ Email inválido. Ej: nombre@correo.com" };
    }
    if (password.length < 6) {
      return { type: "danger", text: "❌ La contraseña debe tener al menos 6 caracteres." };
    }
    return { type: "success", text: "✅ Login exitoso. Datos correctos." };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResult(validate());
  };

  const reset = () => {
    setEmail("");
    setPassword("");
    setResult(null);
  };

  return (
    <div>
      <div className="d-flex align-items-end justify-content-between gap-2 mb-3">
        <div>
          <h2 className="h4 fw-bold mb-1">Login</h2>
          <div className="text-muted small">Ingresá con tu email y contraseña.</div>
        </div>
        <button className="btn btn-outline-secondary btn-sm" type="button" onClick={reset}>
          Limpiar
        </button>
      </div>

      {result && (
        <div className={"alert alert-" + result.type} role="alert">
          {result.text}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            placeholder="tuemail@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <div className="input-group">
            <input
              className="form-control"
              type={showPass ? "text" : "password"}
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => setShowPass((v) => !v)}
            >
              {showPass ? "Ocultar" : "Ver"}
            </button>
          </div>
        </div>

        <button className="btn btn-success w-100" type="submit" disabled={!canSubmit}>
          Ingresar
        </button>

        <div className="text-center mt-3 small">
          ¿No tenés cuenta?{" "}
          <button type="button" className="btn btn-link p-0" onClick={onSwitchToRegister}>
            Crear una
          </button>
        </div>
      </form>
    </div>
  );
}
