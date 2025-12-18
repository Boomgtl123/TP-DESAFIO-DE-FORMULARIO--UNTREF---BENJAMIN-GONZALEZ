import { useMemo, useState } from "react";

const isEmailLike = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export default function Register({ onSwitchToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [result, setResult] = useState(null); // { type: 'success'|'danger', text: string }

  const canSubmit = useMemo(() => {
    return email.trim() && password.trim() && confirmPassword.trim();
  }, [email, password, confirmPassword]);

  const validate = () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      return { type: "danger", text: "❌ Todos los campos son obligatorios." };
    }
    if (!isEmailLike(email.trim())) {
      return { type: "danger", text: "❌ Email inválido. Ej: nombre@correo.com" };
    }
    if (password.length < 6) {
      return { type: "danger", text: "❌ La contraseña debe tener al menos 6 caracteres." };
    }
    if (password !== confirmPassword) {
      return { type: "danger", text: "❌ La contraseña y la confirmación deben ser iguales." };
    }
    return { type: "success", text: "✅ Registro exitoso. Datos correctos." };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setResult(validate());
  };

  const reset = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setResult(null);
  };

  return (
    <div>
      <div className="d-flex align-items-end justify-content-between gap-2 mb-3">
        <div>
          <h2 className="h4 fw-bold mb-1">Registro</h2>
          <div className="text-muted small">Creá tu cuenta con validaciones mínimas.</div>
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
              autoComplete="new-password"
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

        <div className="mb-3">
          <label className="form-label">Confirmar contraseña</label>
          <div className="input-group">
            <input
              className="form-control"
              type={showConfirm ? "text" : "password"}
              placeholder="Repetí tu contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
            />
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
            >
              {showConfirm ? "Ocultar" : "Ver"}
            </button>
          </div>
        </div>

        <button className="btn btn-success w-100" type="submit" disabled={!canSubmit}>
          Crear cuenta
        </button>

        <div className="text-center mt-3 small">
          ¿Ya tenés cuenta?{" "}
          <button type="button" className="btn btn-link p-0" onClick={onSwitchToLogin}>
            Ir a Login
          </button>
        </div>
      </form>
    </div>
  );
}
