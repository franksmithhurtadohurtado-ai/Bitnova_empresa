import re
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional

class RolOut(BaseModel):
    id: int
    nombre: str
    descripcion: Optional[str] = None

    class Config:
        from_attributes = True

class UsuarioRegistro(BaseModel):
    nombre: str
    apellido: str
    tipo_documento: str
    numero_documento: str
    direccion: str
    telefono: str
    email: EmailStr
    password: str
    rol_id: Optional[int] = 3

    @field_validator("password")
    @classmethod
    def validar_password_segura(cls, v, info):
        if len(v) < 10:
            raise ValueError("La contraseña debe tener al menos 10 caracteres.")
        if not re.search(r"[A-Z]", v):
            raise ValueError("Debe incluir al menos una letra mayúscula.")
        if not re.search(r"[a-z]", v):
            raise ValueError("Debe incluir al menos una letra minúscula.")
        if not re.search(r"\d", v):
            raise ValueError("Debe incluir al menos un número.")
        if not re.search(r"[!@#$%^&*(),.?\":{}|<>_\-+=/\\[\]~`]", v):
            raise ValueError("Debe incluir al menos un carácter especial.")

        datos = info.data
        nombre = datos.get("nombre", "").strip().lower()
        apellido = datos.get("apellido", "").strip().lower()
        if nombre and len(nombre) >= 3 and nombre in v.lower():
            raise ValueError("La contraseña no puede contener tu nombre.")
        if apellido and len(apellido) >= 3 and apellido in v.lower():
            raise ValueError("La contraseña no puede contener tu apellido.")
        return v

class UsuarioActualizar(BaseModel):
    nombre: Optional[str] = None
    apellido: Optional[str] = None
    tipo_documento: Optional[str] = None
    numero_documento: Optional[str] = None
    direccion: Optional[str] = None
    telefono: Optional[str] = None
    email: Optional[EmailStr] = None
    rol_id: Optional[int] = None
    estado: Optional[bool] = None

class UsuarioOut(BaseModel):
    id: int
    nombre: str
    apellido: str
    tipo_documento: str
    numero_documento: str
    direccion: str
    telefono: str
    email: str
    rol_id: int
    estado: bool
    rol: Optional[RolOut] = None

    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class RecoverRequest(BaseModel):
    email: EmailStr
