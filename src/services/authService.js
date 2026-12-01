import { neon } from "@neondatabase/serverless";

const sql = neon(import.meta.env.VITE_DATABASE_URL);

export const registrarUsuario = async (nombre, email, password) => {
  try {
    const id = crypto.randomUUID();
    const rol = "usuario";

    const resultado = await sql`
      INSERT INTO usuarios (id, nombre, email, password, rol)
      VALUES (${id}, ${nombre.trim()}, ${email.trim().toLowerCase()}, ${password}, ${rol})
      RETURNING id, nombre, email, rol
    `;
    return resultado[0];
  } catch (error) {
    if (error.message?.includes("unique") || error.code === "23505") {
      throw new Error("Este correo electrónico ya está registrado.");
    }
    throw new Error("Error al registrar el usuario en Neon.");
  }
};

export const iniciarSesion = async (email, password) => {
  const resultado = await sql`
    SELECT id, nombre, email, password, rol
    FROM usuarios
    WHERE LOWER(email) = LOWER(${email.trim()})
    LIMIT 1
  `;

  if (resultado.length === 0) {
    throw new Error("El correo no existe en la base de datos.");
  }

  const usuario = resultado[0];

  if (String(usuario.password).trim() !== String(password).trim()) {
    throw new Error("La contraseña no coincide.");
  }

  const { password: _, ...usuarioSinClave } = usuario;
  return usuarioSinClave;
};

export const recuperarContrasena = async (email) => {
  await sql`SELECT id FROM usuarios WHERE LOWER(email) = LOWER(${email.trim()}) LIMIT 1`;
  return `Si el correo ${email} está registrado en Bitnova, recibirás instrucciones para restablecer tu contraseña.`;
};
