import os
from datetime import datetime, timedelta, timezone
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt

JWT_SECRET = os.environ.get("JWT_SECRET", "muley-guruji-dev-secret-change-in-production")
security = HTTPBearer(auto_error=False)

ROLE_PERMISSIONS = {
    "super_admin": ["*"],
    "content_editor": ["dashboard:read", "content:read", "content:write", "calendar:read", "calendar:write"],
    "reviewer_publisher": ["dashboard:read", "content:read", "content:publish", "calendar:read", "calendar:publish"],
    "enquiry_manager": ["dashboard:read", "enquiries:read", "enquiries:write", "enquiries:export"],
}


def create_access_token(payload: dict) -> str:
    to_encode = payload.copy()
    to_encode["exp"] = datetime.now(timezone.utc) + timedelta(hours=12)
    return jwt.encode(to_encode, JWT_SECRET, algorithm="HS256")


def get_current_user(credentials: HTTPAuthorizationCredentials | None = Depends(security)) -> dict:
    if not credentials:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    try:
        return jwt.decode(credentials.credentials, JWT_SECRET, algorithms=["HS256"])
    except jwt.PyJWTError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token") from exc


def require_permission(permission: str):
    def dependency(user: dict = Depends(get_current_user)) -> dict:
        perms = ROLE_PERMISSIONS.get(user.get("role", ""), [])
        if "*" in perms or permission in perms:
            return user
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=f"Insufficient permissions ({permission})")
    return dependency
