from pathlib import Path
import uuid
from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import require_admin
from app.core.config import settings
from app.db.session import get_db
from app.models.cms import MediaAsset, User
from app.schemas.cms import MediaAssetOut

router = APIRouter(prefix="/admin/media", tags=["admin-media"])

ALLOWED_MIME_TYPES = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "video/mp4": ".mp4",
    "video/webm": ".webm",
}
MAX_VIDEO_UPLOAD_MB = 25
CHUNK_SIZE = 1024 * 1024


def _matches_magic_bytes(content_type: str, header: bytes) -> bool:
    if content_type == "image/png":
        return header.startswith(b"\x89PNG\r\n\x1a\n")
    if content_type == "image/jpeg":
        return header.startswith(b"\xff\xd8\xff")
    if content_type == "image/webp":
        return len(header) >= 12 and header[:4] == b"RIFF" and header[8:12] == b"WEBP"
    if content_type == "video/mp4":
        return len(header) >= 12 and header[4:8] == b"ftyp"
    if content_type == "video/webm":
        return header.startswith(b"\x1a\x45\xdf\xa3")
    return False


@router.get("", response_model=list[MediaAssetOut])
async def list_media(
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> list[MediaAssetOut]:
    res = await db.execute(select(MediaAsset).order_by(MediaAsset.created_at.desc()))
    return [MediaAssetOut.model_validate(m) for m in res.scalars().all()]


@router.post("", response_model=MediaAssetOut, status_code=status.HTTP_201_CREATED)
async def upload_media(
    file: UploadFile = File(...),
    alt_text: str = Form(default=""),
    user: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> MediaAssetOut:
    content_type = (file.content_type or "").lower()
    if content_type not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file type. Allowed: PNG, JPEG, WebP, MP4, WebM.",
        )

    is_video = content_type.startswith("video/")
    limit_mb = MAX_VIDEO_UPLOAD_MB if is_video else settings.MAX_UPLOAD_MB
    max_bytes = limit_mb * 1024 * 1024

    chunks: list[bytes] = []
    total_bytes = 0
    while True:
        chunk = await file.read(CHUNK_SIZE)
        if not chunk:
            break
        total_bytes += len(chunk)
        if total_bytes > max_bytes:
            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail=f"File exceeds {limit_mb} MB limit.",
            )
        chunks.append(chunk)

    data = b"".join(chunks)
    if not data or not _matches_magic_bytes(content_type, data[:16]):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File contents do not match the declared media type.",
        )

    ext = ALLOWED_MIME_TYPES[content_type]
    stored_name = f"{uuid.uuid4().hex}{ext}"
    dest = settings.upload_path / stored_name
    dest.write_bytes(data)

    asset = MediaAsset(
        filename=Path(file.filename or stored_name).name,
        stored_name=stored_name,
        url=f"/uploads/{stored_name}",
        mime_type=content_type,
        size_bytes=total_bytes,
        alt_text=alt_text.strip(),
        uploaded_by_id=user.id,
    )
    db.add(asset)
    await db.commit()
    await db.refresh(asset)
    return MediaAssetOut.model_validate(asset)


@router.delete("/{asset_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_media(
    asset_id: int,
    _: User = Depends(require_admin),
    db: AsyncSession = Depends(get_db),
) -> None:
    res = await db.execute(select(MediaAsset).where(MediaAsset.id == asset_id))
    asset = res.scalar_one_or_none()
    if asset is None:
        raise HTTPException(status_code=404, detail="Media asset not found")

    file_path = settings.upload_path / asset.stored_name
    if file_path.exists():
        file_path.unlink(missing_ok=True)

    await db.delete(asset)
    await db.commit()
