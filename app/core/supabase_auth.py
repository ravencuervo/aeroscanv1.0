"""Autenticación contra Supabase Auth (cuentas reales de AeroScan)."""
import logging
from typing import Any, Dict, Optional

import requests

from app.core.config import SUPABASE_URL, SUPABASE_ANON_KEY

logger = logging.getLogger(__name__)

_TIMEOUT_SECONDS = 6


def authenticate_with_supabase(email: str, password: str) -> Optional[Dict[str, Any]]:
    """Devuelve {id, email, full_name} si Supabase acepta las credenciales.
    Devuelve None ante credenciales inválidas (400/401) o cualquier fallo de red,
    para que el llamador caiga al login local."""
    if not SUPABASE_URL or not SUPABASE_ANON_KEY:
        return None
    try:
        resp = requests.post(
            f"{SUPABASE_URL}/auth/v1/token?grant_type=password",
            headers={"apikey": SUPABASE_ANON_KEY, "Content-Type": "application/json"},
            json={"email": email.strip(), "password": password},
            timeout=_TIMEOUT_SECONDS,
        )
    except requests.RequestException as e:
        logger.info(f"Supabase no disponible, se usa login local: {e}")
        return None

    if resp.status_code != 200:
        if resp.status_code not in (400, 401):
            logger.warning(f"Respuesta inesperada de Supabase Auth: {resp.status_code}")
        return None

    try:
        user = resp.json().get("user") or {}
    except ValueError:
        return None
    if not user.get("id"):
        return None

    metadata = user.get("user_metadata") or {}
    return {
        "id": user["id"],
        "email": user.get("email") or email.strip(),
        "full_name": metadata.get("full_name") or metadata.get("name") or "",
    }
