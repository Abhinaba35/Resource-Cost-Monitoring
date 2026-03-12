from typing import Any, Dict, List, Optional, Tuple

from sqlalchemy.orm import Query


def apply_pagination(query: Query, page: int = 1, page_size: int = 20) -> Tuple[List[Any], int]:
    if page < 1:
        page = 1
    if page_size < 1:
        page_size = 20
    total = query.count()
    items = query.offset((page - 1) * page_size).limit(page_size).all()
    return items, total


def build_paginated_response(
    items: List[Any],
    total: int,
    page: int,
    page_size: int,
) -> Dict[str, Any]:
    return {
        "data": items,
        "pagination": {
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": (total + page_size - 1) // page_size if page_size else 0,
        },
    }

