import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:8000/api";
const INIT = { nombre: "", apellido: "", tipo_documento: "CC", numero_documento: "", direccion: "", telefono: "", email: "", password: "", rol_id: 3, estado: true };

export default function AdminPanel() {
  const nav = useNavigate();
  const sesion = JSON.parse(localStorage.getItem("usuarioBitnova") || sessionStorage.getItem("usuarioBitnova") || "null");
  const esAdmin = sesion?.rol === "Administrador";

  const [vista, setVista] = useState("usuarios");
  const [usuarios, setUsuarios] = useState([]);
  const [roles, setRoles] = useState([]);
  const [msg, setMsg] = useState("");
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(INIT);

  const cargar = async () => {
    const [u, r] = await Promise.all([fetch(`${API}/usuarios`).then((x) => x.json()), fetch(`${API}/roles`).then((x) => x.json())]);
    setUsuarios(Array.isArray(u) ? u : []);
    setRoles(Array.isArray(r) ? r : []);
  };

  useEffect(() => {
    if (!sesion || !["Administrador", "Empleado"].includes(sesion.rol)) return nav("/login");
    cargar();
  }, []);

  const avisar = (t) => { setMsg(t); setTimeout(() => setMsg(""), 3000); };

  const guardar = async (e) => {
    e.preventDefault();
    const res = await fetch(editId ? `${API}/usuarios/${editId}` : `${API}/register`, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, rol_id: Number(form.rol_id) }),
    });
    const data = await res.json();
    if (!res.ok) return avisar(Array.isArray(data.detail) ? data.detail[0]?.msg : data.detail || "Error");
    avisar(editId ? "Usuario actualizado" : "Usuario registrado");
    setEditId(null);
    setForm(INIT);
    cargar();
  };

  const cambiarEstado = async (u) => {
    if (!esAdmin) return;
    await fetch(`${API}/usuarios/${u.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ estado: !u.estado }) });
    avisar("Estado actualizado");
    cargar();
  };

  const eliminar = async (u) => {
    if (!window.confirm(`¿Eliminar a ${u.nombre} ${u.apellido}?`)) return;
    await fetch(`${API}/usuarios/${u.id}`, { method: "DELETE" });
    avisar("Usuario eliminado");
    cargar();
  };

  const salir = () => { localStorage.removeItem("usuarioBitnova"); sessionStorage.removeItem("usuarioBitnova"); nav("/login"); };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="fixed inset-y-0 left-0 flex w-56 flex-col justify-between bg-[#051d2e] p-4 text-white">
        <div>
          <h2 className="text-lg font-bold text-cyan-400">Bitnova Admin</h2>
          <p className="text-xs text-slate-300">{sesion?.nombre} ({sesion?.rol})</p>
          <nav className="mt-5 space-y-1.5 text-sm">
            <button onClick={() => setVista("usuarios")} className={`block w-full rounded px-3 py-2 text-left ${vista === "usuarios" ? "bg-cyan-600" : "hover:bg-slate-800"}`}>Usuarios</button>
            {esAdmin && <button onClick={() => setVista("roles")} className={`block w-full rounded px-3 py-2 text-left ${vista === "roles" ? "bg-cyan-600" : "hover:bg-slate-800"}`}>Roles y Permisos</button>}
            <Link to="/" className="block rounded px-3 py-2 hover:bg-slate-800">Ir al Sitio</Link>
          </nav>
        </div>
        <button onClick={salir} className="rounded bg-red-600 py-2 text-sm font-semibold hover:bg-red-700">Cerrar sesión</button>
      </aside>

      <main className="ml-56 flex-1 p-6">
        {msg && <div className="mb-4 rounded bg-cyan-50 p-3 text-sm font-medium text-[#051d2e] border border-cyan-300">{msg}</div>}

        {vista === "usuarios" ? (
          <>
            <h1 className="mb-4 text-xl font-bold text-[#051d2e]">Gestión de Usuarios</h1>
            {esAdmin && (
              <form onSubmit={guardar} className="mb-5 grid gap-2.5 rounded-xl bg-white p-4 shadow sm:grid-cols-3 text-sm">
                <input required placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className="rounded border px-3 py-1.5" />
                <input required placeholder="Apellido" value={form.apellido} onChange={(e) => setForm({ ...form, apellido: e.target.value })} className="rounded border px-3 py-1.5" />
                <select value={form.tipo_documento} onChange={(e) => setForm({ ...form, tipo_documento: e.target.value })} className="rounded border px-3 py-1.5">
                  <option value="CC">CC</option><option value="TI">TI</option><option value="CE">CE</option>
                </select>
                <input required placeholder="Documento" value={form.numero_documento} onChange={(e) => setForm({ ...form, numero_documento: e.target.value })} className="rounded border px-3 py-1.5" />
                <input required placeholder="Dirección" value={form.direccion} onChange={(e) => setForm({ ...form, direccion: e.target.value })} className="rounded border px-3 py-1.5" />
                <input required placeholder="Teléfono" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} className="rounded border px-3 py-1.5" />
                <input required type="email" placeholder="Correo" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded border px-3 py-1.5" />
                {!editId && <input required type="password" placeholder="Contraseña segura" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="rounded border px-3 py-1.5" />}
                <select value={form.rol_id} onChange={(e) => setForm({ ...form, rol_id: Number(e.target.value) })} className="rounded border px-3 py-1.5">
                  {roles.map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}
                </select>
                <button type="submit" className="rounded bg-[#051d2e] py-1.5 font-semibold text-white hover:bg-cyan-600">{editId ? "Actualizar" : "Registrar"}</button>
              </form>
            )}

            <div className="overflow-x-auto rounded-xl bg-white shadow">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-200 text-xs uppercase">
                  <tr><th className="p-3">Nombre</th><th className="p-3">Doc</th><th className="p-3">Correo</th><th className="p-3">Rol</th><th className="p-3">Estado</th>{esAdmin && <th className="p-3">Acciones</th>}</tr>
                </thead>
                <tbody className="divide-y">
                  {usuarios.map((u) => (
                    <tr key={u.id}>
                      <td className="p-3 font-medium">{u.nombre} {u.apellido}</td>
                      <td className="p-3">{u.tipo_documento} {u.numero_documento}</td>
                      <td className="p-3">{u.email}</td>
                      <td className="p-3">{u.rol?.nombre || "Cliente"}</td>
                      <td className="p-3"><button onClick={() => cambiarEstado(u)} className={`rounded-full px-2 py-0.5 text-xs font-semibold ${u.estado ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>{u.estado ? "Activo" : "Inactivo"}</button></td>
                      {esAdmin && (
                        <td className="space-x-2 p-3">
                          <button onClick={() => { setEditId(u.id); setForm({ ...u, password: "" }); }} className="text-blue-600 hover:underline">Editar</button>
                          <button onClick={() => eliminar(u)} className="text-red-600 hover:underline">Eliminar</button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <h1 className="text-xl font-bold text-[#051d2e]">Roles y Permisos</h1>
            <div className="grid gap-3 md:grid-cols-3">
              {roles.map((r) => (
                <div key={r.id} className="rounded-xl border-t-4 border-cyan-500 bg-white p-4 shadow">
                  <h3 className="font-bold text-[#051d2e]">{r.nombre}</h3>
                  <p className="text-xs text-slate-600">{r.descripcion}</p>
                </div>
              ))}
            </div>
            <table className="w-full rounded-xl bg-white text-left text-sm shadow overflow-hidden">
              <thead className="bg-slate-200 text-xs uppercase"><tr><th className="p-3">Permiso</th><th className="p-3 text-center">Admin</th><th className="p-3 text-center">Empleado</th><th className="p-3 text-center">Cliente</th></tr></thead>
              <tbody className="divide-y">
                <tr><td className="p-3">Páginas públicas</td><td className="p-3 text-center text-emerald-600 font-bold">✓</td><td className="p-3 text-center text-emerald-600 font-bold">✓</td><td className="p-3 text-center text-emerald-600 font-bold">✓</td></tr>
                <tr><td className="p-3">Ver Panel Admin y usuarios</td><td className="p-3 text-center text-emerald-600 font-bold">✓</td><td className="p-3 text-center text-emerald-600 font-bold">✓</td><td className="p-3 text-center text-red-500 font-bold">✕</td></tr>
                <tr><td className="p-3">Crear, editar, cambiar estado y eliminar</td><td className="p-3 text-center text-emerald-600 font-bold">✓</td><td className="p-3 text-center text-red-500 font-bold">✕</td><td className="p-3 text-center text-red-500 font-bold">✕</td></tr>
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
