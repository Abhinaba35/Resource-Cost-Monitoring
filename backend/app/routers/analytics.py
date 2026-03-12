from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.routers.deps import get_current_user
from app.services import analytics_service


router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/monthly-cost", response_model=dict)
def monthly_cost(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return analytics_service.get_monthly_cost(db, current_user)


@router.get("/department-spending", response_model=dict)
def department_spending(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return analytics_service.get_department_spending(db, current_user)


@router.get("/top-expensive-resources", response_model=list[dict])
def top_expensive_resources(
    limit: int = Query(5, ge=1, le=50),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return analytics_service.get_top_expensive_resources(db, current_user, limit=limit)

