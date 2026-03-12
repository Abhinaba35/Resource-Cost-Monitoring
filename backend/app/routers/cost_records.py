from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.routers.deps import get_current_user
from app.schemas.common import CostRecordCreate, CostRecordRead
from app.services import cost_service
from app.utils.pagination import build_paginated_response


router = APIRouter(tags=["cost-records"])


@router.post("/cost-record", response_model=CostRecordRead, status_code=status.HTTP_201_CREATED)
def create_cost_record(
    cost_in: CostRecordCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    try:
        record = cost_service.create_cost_record(db, current_user, cost_in)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    return record


@router.get("/cost-records", response_model=dict)
def list_cost_records(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    items, total = cost_service.list_cost_records(db, current_user, page, page_size)
    data = [CostRecordRead.model_validate(i).model_dump() for i in items]
    return build_paginated_response(data, total, page, page_size)

