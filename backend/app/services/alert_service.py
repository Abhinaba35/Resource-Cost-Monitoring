from typing import List, Tuple

from sqlalchemy.orm import Session

from app.models.alert import Alert
from app.models.resource import Resource
from app.models.user import User
from app.utils.pagination import apply_pagination


def list_alerts(
    db: Session,
    owner: User,
    page: int,
    page_size: int,
) -> Tuple[List[Alert], int]:
    query = (
        db.query(Alert)
        .join(Resource, Resource.id == Alert.resource_id)
        .filter(Resource.user_id == owner.id)
        .order_by(Alert.created_at.desc())
    )
    return apply_pagination(query, page, page_size)

