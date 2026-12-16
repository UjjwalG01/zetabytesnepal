import csv
import io
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import require_admin
from app.db.session import get_db
from app.models.cms import Lead, User
from app.schemas.cms import LeadOut, LeadUpdate

router = APIRouter(prefix="/admin/leads", tags=["admin-leads"])


@router.get("", response_model=list[LeadOut])
async def list_leads(
    status: str | None = None,
    source: str | None = None,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[LeadOut]:
    stmt = select(Lead)
    if status:
        stmt = stmt.where(Lead.status == status)
    if source:
        stmt = stmt.where(Lead.source == source)
    stmt = stmt.order_by(Lead.created_at.desc())
    res = await db.execute(stmt)
    return [LeadOut.model_validate(item) for item in res.scalars().all()]


@router.patch("/{lead_id}", response_model=LeadOut)
async def update_lead(
    lead_id: int,
    payload: LeadUpdate,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> LeadOut:
    res = await db.execute(select(Lead).where(Lead.id == lead_id))
    lead = res.scalar_one_or_none()
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(lead, k, v)
    await db.commit()
    await db.refresh(lead)
    return LeadOut.model_validate(lead)


@router.delete("/{lead_id}", status_code=204)
async def delete_lead(
    lead_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(Lead).where(Lead.id == lead_id))
    lead = res.scalar_one_or_none()
    if lead is None:
        raise HTTPException(status_code=404, detail="Lead not found")
    await db.delete(lead)
    await db.commit()


@router.get("/export.csv")
async def export_leads_csv(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> StreamingResponse:
    res = await db.execute(select(Lead).order_by(Lead.created_at.desc()))
    leads = res.scalars().all()

    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(
        ["ID", "Source", "Status", "Organization", "Contact", "Phone", "Email", "Product", "Plan", "Message", "Created At"]
    )
    for l in leads:
        writer.writerow(
            [
                l.id,
                l.source,
                l.status,
                l.organization,
                l.contact_name,
                l.phone,
                l.email or "",
                l.product_slug or "",
                l.plan_label or "",
                l.message or "",
                l.created_at.isoformat(),
            ]
        )
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="zetabytes-leads.csv"'},
    )
