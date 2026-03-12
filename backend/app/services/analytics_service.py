from typing import Dict, List

from sqlalchemy import func
from sqlalchemy.orm import Session

from app.models.cost_record import CostRecord
from app.models.resource import Resource
from app.models.user import User


def get_monthly_cost(db: Session, owner: User) -> Dict[str, float]:
    from app.services.cost_service import get_monthly_costs

    return get_monthly_costs(db, owner)


def get_department_spending(db: Session, owner: User) -> Dict[str, float]:
    rows = (
        db.query(Resource.department, func.sum(Resource.cost_per_month).label("total_cost"))
        .filter(Resource.user_id == owner.id)
        .group_by(Resource.department)
        .all()
    )
    return {row.department: float(row.total_cost) for row in rows}


def get_top_expensive_resources(db: Session, owner: User, limit: int = 5) -> List[dict]:
    resources = (
        db.query(Resource)
        .filter(Resource.user_id == owner.id)
        .order_by(Resource.cost_per_month.desc())
        .limit(limit)
        .all()
    )
    return [
        {
            "id": r.id,
            "name": r.name,
            "department": r.department,
            "cost_per_month": float(r.cost_per_month),
        }
        for r in resources
    ]

