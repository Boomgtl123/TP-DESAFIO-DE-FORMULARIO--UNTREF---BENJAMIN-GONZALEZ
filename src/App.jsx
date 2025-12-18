import { useMemo, useState } from "react";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";

export default function App() {
  const [tab, setTab] = useState("register");

  const headerText = useMemo(
    () => (tab === "register" ? "Registro" : "Login"),
    [tab]
  );

  return (
    <div className="app-shell">
      <div className="container" style={{ maxWidth: 920 }}>
        <div className="brand-bar mb-4 d-flex align-items-center justify-content-between gap-3">
          <div>
            <div className="fs-5 fw-bold">Actividad 2</div>
            <div className="opacity-75">
              Formularios
            </div>
          </div>
          <div className="text-end">
            <div className="fw-semibold">{headerText}</div>
            <div className="opacity-75 small">UNTREF</div>
          </div>
        </div>

        <div className="card card-soft">
          <div className="card-body p-4 p-md-5">
            <div className="row g-4">
              <div className="col-12 col-lg-5">
                <h1 className="h3 fw-bold mb-2">Acceso</h1>
                <p className="hint mb-3">
                  Cambiá entre <b>Registro</b> y <b>Login</b>. Al enviar verás un
                  mensaje de <b>éxito</b> o <b>error</b> según las validaciones.
                </p>

                <ul className="nav nav-pills gap-2">
                  <li className="nav-item">
                    <button
                      className={"nav-link " + (tab === "register" ? "active" : "")}
                      type="button"
                      onClick={() => setTab("register")}
                    >
                      Registro
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={"nav-link " + (tab === "login" ? "active" : "")}
                      type="button"
                      onClick={() => setTab("login")}
                    >
                      Login
                    </button>
                  </li>
                </ul>

                <div className="mt-4 p-3 bg-light rounded-4">
                  <div className="fw-semibold mb-1">Validaciones</div>
                  <ul className="mb-0 small">
                    <li>Campos obligatorios</li>
                    <li>Contraseña mínimo 6 caracteres</li>
                    <li>(Registro) Confirmación igual a contraseña</li>
                  </ul>
                </div>

                <div className="mt-3 small-muted">
                  Tip: probá dejar campos vacíos o usar contraseña corta para ver los errores.
                </div>
              </div>

              <div className="col-12 col-lg-7">
                {tab === "register" ? (
                  <Register onSwitchToLogin={() => setTab("login")} />
                ) : (
                  <Login onSwitchToRegister={() => setTab("register")} />
                )}
              </div>
            </div>
          </div>

          <div className="card-footer bg-white border-0 px-4 px-md-5 pb-4">
            <div className="text-center small text-muted">
              Hecho para práctica académica — {new Date().getFullYear()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
