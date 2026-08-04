import asyncio
import logging
import base64
from datetime import datetime, UTC
import httpx
from motor.motor_asyncio import AsyncIOMotorDatabase
from app.core.database import get_database

logger = logging.getLogger(__name__)

class CameraPoller:
    def __init__(self):
        self.is_running = False
        self.task = None

    def start(self):
        if not self.is_running:
            self.is_running = True
            self.task = asyncio.create_task(self._poll_loop())
            logger.info("CameraPoller background task started")

    def stop(self):
        if self.is_running:
            self.is_running = False
            if self.task:
                self.task.cancel()
            logger.info("CameraPoller background task stopped")

    async def _poll_loop(self):
        # We use a short timeout so that if the camera device goes offline, we don't hang
        async with httpx.AsyncClient(timeout=1.0) as client:
            while self.is_running:
                try:
                    db: AsyncIOMotorDatabase = await get_database()
                    # Find all active camera configs that have a snapshot_url
                    async for config in db.camera_configs.find({"active": True}):
                        snapshot_url = config.get("snapshot_url")
                        device_id = config.get("device_id")
                        if not snapshot_url or not device_id:
                            continue

                        try:
                            # Fetch snapshot from Device 2
                            response = await client.get(snapshot_url)
                            if response.status_code == 200:
                                image_bytes = response.content
                                base64_str = base64.b64encode(image_bytes).decode("utf-8")
                                image_data_uri = f"data:image/jpeg;base64,{base64_str}"

                                # Delete old frames and insert new one
                                await db.camera_frames.delete_many({"device_id": device_id})
                                await db.camera_frames.insert_one({
                                    "device_id": device_id,
                                    "image_base64": image_data_uri,
                                    "timestamp": datetime.now(UTC)
                                })
                            else:
                                logger.debug(f"Failed to fetch camera snapshot from {snapshot_url}, status: {response.status_code}")
                        except Exception as ex:
                            # Log as debug to prevent spamming log outputs
                            logger.debug(f"Error fetching camera snapshot from {snapshot_url}: {ex}")
                except Exception as e:
                    logger.error(f"Error in CameraPoller loop: {e}")
                
                await asyncio.sleep(1.0)
