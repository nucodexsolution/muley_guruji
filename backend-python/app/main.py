import csv
import io
import json
import re
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from passlib.context import CryptContext
from pydantic import BaseModel

from .auth import create_access_token, get_current_user, require_permission
from .db import get_conn, init_schema, log_audit

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

app = FastAPI(title="Muley Guruji Python API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class EnquiryIn(BaseModel):
    full_name: str
    mobile: str
    city: str = ""
    interested_service: str = "General Guidance"
    preferred_date: str = ""
    message: str = ""
    source_page: str = "/"
    consent_accepted: bool = True


class LoginIn(BaseModel):
    email: str
    password: str


class EnquiryPatch(BaseModel):
    status: str | None = None
    internal_notes: str | None = None
    assigned_to: str | None = None


@app.on_event("startup")
def startup_event():
    conn = get_conn()
    init_schema(conn)
    conn.close()


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "muley-guruji-python-api"}


@app.get("/api/settings")
def get_settings():
    conn = get_conn()
    rows = conn.execute("SELECT setting_key, setting_value FROM site_settings").fetchall()
    conn.close()
    result = {}
    for r in rows:
        try:
            result[r["setting_key"]] = json.loads(r["setting_value"])
        except json.JSONDecodeError:
            result[r["setting_key"]] = r["setting_value"]
    return result


@app.get("/api/services")
def list_services(category: str | None = None, q: str | None = None):
    conn = get_conn()
    sql = "SELECT id, category_slug, title, slug, short_description, when_performed, image_url, sort_order FROM services WHERE status = 'published'"
    params = []
    if category:
        sql += " AND category_slug = ?"
        params.append(category)
    if q:
        sql += " AND (title LIKE ? OR short_description LIKE ?)"
        params.extend([f"%{q}%", f"%{q}%"])
    sql += " ORDER BY sort_order ASC, id ASC"
    rows = [dict(r) for r in conn.execute(sql, params).fetchall()]
    conn.close()
    return {"services": rows}


@app.get("/api/services/{slug}")
def get_service(slug: str):
    conn = get_conn()
    row = conn.execute("SELECT * FROM services WHERE slug = ? AND status = 'published'", (slug,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Service not found")
    service = dict(row)
    service["vidhi_steps"] = json.loads(service.get("vidhi_steps_json") or "[]")
    service["samagri"] = json.loads(service.get("samagri_json") or "[]")
    service["mantras"] = json.loads(service.get("mantras_json") or "[]")
    service["faqs"] = json.loads(service.get("faqs_json") or "[]")
    service["related_slugs"] = json.loads(service.get("related_slugs_json") or "[]")

    related = []
    if service["related_slugs"]:
        placeholders = ",".join("?" for _ in service["related_slugs"])
        related = [
            dict(r)
            for r in conn.execute(
                f"SELECT id, category_slug, title, slug, short_description FROM services WHERE slug IN ({placeholders}) AND status = 'published'",
                service["related_slugs"],
            ).fetchall()
        ]
    conn.close()
    return {"service": service, "related": related}


@app.get("/api/rashis")
def list_rashis():
    conn = get_conn()
    rows = [dict(r) for r in conn.execute("SELECT * FROM rashis ORDER BY sort_order ASC").fetchall()]
    conn.close()
    return {"rashis": rows}


@app.get("/api/rashibhavishya/{year}/{rashi_slug}")
def get_rashibhavishya(year: int, rashi_slug: str, month: int | None = Query(default=None)):
    conn = get_conn()
    rashi = conn.execute("SELECT * FROM rashis WHERE slug = ?", (rashi_slug,)).fetchone()
    if not rashi:
        conn.close()
        raise HTTPException(status_code=404, detail="Rashi not found")

    annual_row = conn.execute(
        "SELECT * FROM predictions WHERE year = ? AND rashi_slug = ? AND month IS NULL AND status = 'published'",
        (year, rashi_slug),
    ).fetchone()
    monthly_rows = conn.execute(
        "SELECT * FROM predictions WHERE year = ? AND rashi_slug = ? AND month IS NOT NULL AND status = 'published' ORDER BY month ASC",
        (year, rashi_slug),
    ).fetchall()

    def parse_pred(r):
        if not r:
            return None
        d = dict(r)
        d["sections"] = json.loads(d.get("sections_json") or "{}")
        d["important_dates"] = json.loads(d.get("important_dates_json") or "[]")
        return d

    months = [parse_pred(r) for r in monthly_rows]
    selected = next((m for m in months if m["month"] == month), None) if month else None
    conn.close()
    return {
        "rashi": dict(rashi),
        "year": year,
        "annual": parse_pred(annual_row),
        "months": months,
        "selectedMonth": selected,
    }


@app.get("/api/calendar/locations")
def list_calendar_locations():
    conn = get_conn()
    rows = [dict(r) for r in conn.execute("SELECT * FROM calendar_locations ORDER BY is_default DESC, id ASC").fetchall()]
    conn.close()
    return {"locations": rows}


@app.get("/api/calendar/{year}/{month}")
def get_calendar_month(year: int, month: int, locationId: int = 1, type: str | None = None):
    conn = get_conn()
    sql = "SELECT * FROM calendar_dates WHERE year = ? AND month = ? AND location_id = ? AND status = 'published'"
    params: list = [year, month, locationId]
    if type and type != "all":
        sql += " AND date_type = ?"
        params.append(type)
    sql += " ORDER BY day ASC"
    entries = []
    for r in conn.execute(sql, params).fetchall():
        d = dict(r)
        d["muhurta"] = json.loads(d.get("muhurta_json") or "[]")
        entries.append(d)
    loc = conn.execute("SELECT * FROM calendar_locations WHERE id = ?", (locationId,)).fetchone()
    conn.close()
    return {"year": year, "month": month, "location": dict(loc) if loc else None, "entries": entries}


@app.get("/api/articles")
def list_articles(category: str | None = None):
    conn = get_conn()
    sql = "SELECT id, title, slug, category, tags_json, summary, author, reviewer, publish_date FROM articles WHERE status = 'published'"
    params = []
    if category:
        sql += " AND category = ?"
        params.append(category)
    sql += " ORDER BY id DESC"
    rows = []
    for r in conn.execute(sql, params).fetchall():
        d = dict(r)
        d["tags"] = json.loads(d.get("tags_json") or "[]")
        rows.append(d)
    conn.close()
    return {"articles": rows}


@app.post("/api/enquiries", status_code=201)
def create_enquiry(payload: EnquiryIn):
    if not payload.full_name.strip():
        raise HTTPException(status_code=400, detail="Full name is required")
    clean_mobile = payload.mobile.replace(" ", "")
    if not re.match(r"^[+\d][\d-]{7,15}$", clean_mobile):
        raise HTTPException(status_code=400, detail="Please enter a valid mobile number")
    if not payload.consent_accepted:
        raise HTTPException(status_code=400, detail="Consent is required")

    conn = get_conn()
    cur = conn.execute(
        """
        INSERT INTO enquiries (full_name, mobile, city, interested_service, preferred_date, message, source_page, consent_accepted, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, 1, 'New')
        """,
        (
            payload.full_name.strip(),
            clean_mobile,
            payload.city.strip(),
            payload.interested_service.strip(),
            payload.preferred_date.strip(),
            payload.message.strip(),
            payload.source_page.strip(),
        ),
    )
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    return {"id": new_id, "message": "Thank you. Your enquiry has been recorded for Guruji's team."}


@app.post("/api/admin/auth/login")
def admin_login(payload: LoginIn):
    conn = get_conn()
    user = conn.execute(
        "SELECT * FROM admin_users WHERE email = ? AND active = 1", (payload.email.strip().lower(),)
    ).fetchone()
    if not user or not pwd_context.verify(payload.password, user["password_hash"]):
        conn.close()
        raise HTTPException(status_code=401, detail="Invalid credentials")
    user_dict = {"id": user["id"], "name": user["name"], "email": user["email"], "role": user["role"]}
    token = create_access_token(user_dict)
    log_audit(conn, user_dict, "LOGIN", "admin_user", str(user["id"]), "Python API admin login")
    conn.close()
    return {"token": token, "user": user_dict}


@app.get("/api/admin/auth/me")
def admin_me(user: dict = Depends(get_current_user)):
    return {"user": user}


@app.get("/api/admin/dashboard")
def admin_dashboard(user: dict = Depends(require_permission("dashboard:read"))):
    conn = get_conn()
    total_enquiries = conn.execute("SELECT COUNT(*) FROM enquiries").fetchone()[0]
    new_enquiries = conn.execute("SELECT COUNT(*) FROM enquiries WHERE status = 'New'").fetchone()[0]
    published_services = conn.execute("SELECT COUNT(*) FROM services WHERE status = 'published'").fetchone()[0]
    calendar_updates = conn.execute("SELECT COUNT(*) FROM calendar_dates").fetchone()[0]
    recent = [
        dict(r)
        for r in conn.execute(
            "SELECT id, full_name, mobile, interested_service, preferred_date, status, created_at FROM enquiries ORDER BY id DESC LIMIT 8"
        ).fetchall()
    ]
    conn.close()
    return {
        "stats": {
            "totalEnquiries": total_enquiries,
            "newEnquiries": new_enquiries,
            "publishedPages": published_services + 12,
            "calendarUpdates": calendar_updates,
            "draftItems": 0,
        },
        "recentEnquiries": recent,
    }


@app.get("/api/admin/enquiries")
def admin_list_enquiries(
    status: str | None = None, q: str | None = None, user: dict = Depends(require_permission("enquiries:read"))
):
    conn = get_conn()
    sql = "SELECT * FROM enquiries WHERE 1=1"
    params = []
    if status and status != "All":
        sql += " AND status = ?"
        params.append(status)
    if q:
        sql += " AND (full_name LIKE ? OR mobile LIKE ? OR interested_service LIKE ?)"
        params.extend([f"%{q}%", f"%{q}%", f"%{q}%"])
    sql += " ORDER BY id DESC"
    rows = [dict(r) for r in conn.execute(sql, params).fetchall()]
    conn.close()
    return {"enquiries": rows}


@app.patch("/api/admin/enquiries/{enquiry_id}")
def admin_update_enquiry(
    enquiry_id: int, payload: EnquiryPatch, user: dict = Depends(require_permission("enquiries:write"))
):
    conn = get_conn()
    existing = conn.execute("SELECT * FROM enquiries WHERE id = ?", (enquiry_id,)).fetchone()
    if not existing:
        conn.close()
        raise HTTPException(status_code=404, detail="Enquiry not found")
    conn.execute(
        "UPDATE enquiries SET status = ?, internal_notes = ?, assigned_to = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?",
        (
            payload.status if payload.status is not None else existing["status"],
            payload.internal_notes if payload.internal_notes is not None else existing["internal_notes"],
            payload.assigned_to if payload.assigned_to is not None else existing["assigned_to"],
            enquiry_id,
        ),
    )
    log_audit(conn, user, "UPDATE", "enquiry", str(enquiry_id), f"Status -> {payload.status or existing['status']}")
    conn.close()
    return {"ok": True}


@app.get("/api/admin/enquiries/export")
def admin_export_enquiries(user: dict = Depends(require_permission("enquiries:export"))):
    conn = get_conn()
    rows = conn.execute("SELECT * FROM enquiries ORDER BY id DESC").fetchall()
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["ID", "Full Name", "Mobile", "City", "Service", "Preferred Date", "Status", "Source Page", "Created At"])
    for r in rows:
        writer.writerow([r["id"], r["full_name"], r["mobile"], r["city"], r["interested_service"], r["preferred_date"], r["status"], r["source_page"], r["created_at"]])
    log_audit(conn, user, "EXPORT", "enquiry", "all", f"Exported {len(rows)} enquiries")
    conn.close()
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="muley-guruji-enquiries.csv"'},
    )
