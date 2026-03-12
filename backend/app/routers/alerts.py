from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.routers.deps import get_current_user
from app.schemas.common import AlertRead
from app.services import alert_service
from app.utils.pagination import build_paginated_response


router = APIRouter(prefix="/alerts", tags=["alerts"])


@router.get("", response_model=dict)
def list_alerts(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    items, total = alert_service.list_alerts(db, current_user, page, page_size)
    data = [AlertRead.model_validate(i).model_dump() for i in items]
    return build_paginated_response(data, total, page, page_size)

