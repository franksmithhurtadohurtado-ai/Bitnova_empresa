import { Link, NavLink, useNavigate } from "react-router-dom";
import { Cpu, LayoutDashboard, LogOut } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();

  const sesionGuardada =
    localStorage.getItem("usuarioBitnova") || sessionStorage.getItem("usuarioBitnova");
  const usuario = sesionGuardada ? JSON.parse(sesionGuardada) : null;

  const esStaff = usuario?.rol === "Administrador" || usuario?.rol === "Empleado";

  const cerrarSesion = () => {
    localStorage.removeItem("usuarioBitnova");
    sessionStorage.removeItem("usuarioBitnova");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d6efd] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight">
          <Cpu className="h-7 w-7 text-cyan-200" />
          <span>Bitnova</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 transition ${
                isActive ? "bg-blue-800/80 font-semibold" : "hover:bg-blue-600"
              }`
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/nosotros"
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 transition ${
                isActive ? "bg-blue-800/80 font-semibold" : "hover:bg-blue-600"
              }`
            }
          >
            ¿Quiénes somos?
          </NavLink>
          <NavLink
            to="/contacto"
            className={({ isActive }) =>
              `rounded-lg px-3 py-1.5 transition ${
                isActive ? "bg-blue-800/80 font-semibold" : "hover:bg-blue-600"
              }`
            }
          >
            Contacto
          </NavLink>

          {usuario ? (
            <div className="flex items-center gap-2 border-l border-blue-400 pl-3">
              <span className="hidden text-xs font-semibold text-cyan-100 md:inline">
                {usuario.nombre} ({usuario.rol})
              </span>

              {esStaff && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#051d2e] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-cyan-600"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>Panel Admin</span>
                </Link>
              )}

              <button
                type="button"
                onClick={cerrarSesion}
                title="Cerrar sesión"
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#0d6efd] transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Salir</span>
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-white px-4 py-1.5 font-semibold text-[#0d6efd] shadow-xs transition hover:bg-slate-100"
            >
              Iniciar sesión
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
