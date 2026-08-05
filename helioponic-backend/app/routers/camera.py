import logging
from datetime import datetime, UTC
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from motor.motor_asyncio import AsyncIOMotorDatabase
from pydantic import BaseModel

from app.core.database import get_database

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/camera", tags=["camera"])

class CameraConfigPayload(BaseModel):
    device_id: str = "HELIO_001"
    device_ip: Optional[str] = ""
    stream_url: Optional[str] = ""
    snapshot_url: Optional[str] = ""
    active: bool = True

class CameraUploadPayload(BaseModel):
    device_id: str = "HELIO_001"
    image_base64: str  # Base64 string of the image

@router.get("/config")
async def get_camera_config(
    device_id: str = Query("HELIO_001"),
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    """Retrieve the camera configuration for a device."""
    config = await db.camera_configs.find_one({"device_id": device_id})
    if not config:
        return {
            "device_id": device_id,
            "device_ip": "",
            "stream_url": "",
            "snapshot_url": "",
            "active": False
        }
    return {
        "device_id": config.get("device_id"),
        "device_ip": config.get("device_ip", ""),
        "stream_url": config.get("stream_url", ""),
        "snapshot_url": config.get("snapshot_url", ""),
        "active": config.get("active", True)
    }

@router.put("/config")
async def update_camera_config(
    payload: CameraConfigPayload,
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    """Create or update camera configuration."""
    now = datetime.now(UTC)
    config_dict = payload.dict()
    config_dict["updated_at"] = now
    
    await db.camera_configs.update_one(
        {"device_id": payload.device_id},
        {"$set": config_dict},
        upsert=True
    )
    
    logger.info(f"Camera config updated for device {payload.device_id}")
    return {"status": "success", "message": "Camera configuration updated"}

@router.post("/upload")
async def upload_camera_frame(
    payload: CameraUploadPayload,
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    """Directly upload a camera frame to MongoDB camera_frames collection."""
    # Delete older frames for this device to prevent DB bloat
    await db.camera_frames.delete_many({"device_id": payload.device_id})
    
    now = datetime.now(UTC)
    frame_doc = {
        "device_id": payload.device_id,
        "image_base64": payload.image_base64,
        "timestamp": now
    }
    
    await db.camera_frames.insert_one(frame_doc)
    return {"status": "success", "message": "Frame uploaded successfully"}

@router.get("/analysis/latest")
async def get_latest_analysis(
    device_id: str = Query("HELIO_001"),
    db: AsyncIOMotorDatabase = Depends(get_database),
):
    """Retrieve the latest AI analysis result for a device."""
    analysis = await db.camera_analysis.find_one(
        {"device_id": device_id},
        sort=[("timestamp", -1)]
    )
    if not analysis:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No AI analysis found for this device"
        )
    
    res = {
        "id": str(analysis["_id"]),
        "device_id": analysis.get("device_id"),
        "timestamp": analysis.get("timestamp").isoformat() if isinstance(analysis.get("timestamp"), datetime) else analysis.get("timestamp"),
        "result": analysis.get("result"),
        "confidence": analysis.get("confidence"),
        "emoji": analysis.get("emoji", "🌿"),
        "description": analysis.get("description", ""),
        "recommendation": analysis.get("recommendation", ""),
        "symptoms": analysis.get("symptoms", ""),
        "is_healthy": analysis.get("is_healthy", True)
    }
    return res
