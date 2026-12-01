from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
import security
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="API Bitnova - Segundo Entregable", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"mensaje": "API Bitnova funcionando correctamente"}

# --- AUTENTICACIÓN ---
@app.post("/api/register", response_model=schemas.UsuarioOut, status_code=status.HTTP_201_CREATED)
def registrar_usuario(usuario: schemas.UsuarioRegistro, db: Session = Depends(get_db)):
    if db.query(models.Usuario).filter(models.Usuario.email == usuario.email.lower()).first():
        raise HTTPException(status_code=400, detail="El correo electrónico ya está registrado.")
    if db.query(models.Usuario).filter(models.Usuario.numero_documento == usuario.numero_documento).first():
        raise HTTPException(status_code=400, detail="El número de documento ya está registrado.")

    nuevo = models.Usuario(
        nombre=usuario.nombre.strip(),
        apellido=usuario.apellido.strip(),
        tipo_documento=usuario.tipo_documento,
        numero_documento=usuario.numero_documento.strip(),
        direccion=usuario.direccion.strip(),
        telefono=usuario.telefono.strip(),
        email=usuario.email.lower().strip(),
        password=security.hash_password(usuario.password),
        rol_id=usuario.rol_id or 3,
        estado=True,
    )
    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)
    return nuevo

@app.post("/api/login")
def iniciar_sesion(credenciales: schemas.LoginRequest, db: Session = Depends(get_db)):
    try:
        user = db.query(models.Usuario).filter(models.Usuario.email == credenciales.email.lower()).first()
        if not user or not security.verify_password(credenciales.password, user.password):
            raise HTTPException(status_code=401, detail="Correo o contraseña incorrectos.")
        if not user.estado:
            raise HTTPException(status_code=403, detail="Tu cuenta está inactiva. Contacta al administrador.")

        rol_obj = db.query(models.Rol).filter(models.Rol.id == user.rol_id).first()
        nombre_rol = rol_obj.nombre if rol_obj else "Cliente"

        return {
            "mensaje": "Inicio de sesión exitoso",
            "usuario": {
                "id": user.id,
                "nombre": user.nombre,
                "apellido": user.apellido,
                "email": user.email,
                "rol_id": user.rol_id,
                "rol": nombre_rol,
                "estado": user.estado,
            },
        }
    except HTTPException:
        raise
    except Exception as e:
        print("Error en login:", e)
        raise HTTPException(status_code=500, detail=f"Error interno: {str(e)}")

@app.post("/api/recover-password")
def recuperar_password(datos: schemas.RecoverRequest, db: Session = Depends(get_db)):
    db.query(models.Usuario).filter(models.Usuario.email == datos.email.lower()).first()
    return {
        "mensaje": f"Si el correo {datos.email} está registrado en Bitnova, recibirás instrucciones de recuperación."
    }

# --- CRUD DE USUARIOS Y ROLES (PANEL ADMIN) ---
@app.get("/api/roles", response_model=List[schemas.RolOut])
def listar_roles(db: Session = Depends(get_db)):
    return db.query(models.Rol).all()

@app.get("/api/usuarios", response_model=List[schemas.UsuarioOut])
def listar_usuarios(db: Session = Depends(get_db)):
    return db.query(models.Usuario).order_by(models.Usuario.id.asc()).all()

@app.put("/api/usuarios/{usuario_id}", response_model=schemas.UsuarioOut)
def actualizar_usuario(usuario_id: int, datos: schemas.UsuarioActualizar, db: Session = Depends(get_db)):
    user = db.query(models.Usuario).filter(models.Usuario.id == usuario_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado.")

    for campo, valor in datos.model_dump(exclude_unset=True).items():
        setattr(user, campo, valor)

    db.commit()
    db.refresh(user)
    return user

@app.delete("/api/usuarios/{usuario_id}")
def eliminar_usuario(usuario_id: int, db: Session = Depends(get_db)):
    user = db.query(models.Usuario).filter(models.Usuario.id == usuario_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado.")

    db.delete(user)
    db.commit()
    return {"mensaje": "Usuario eliminado correctamente"}
