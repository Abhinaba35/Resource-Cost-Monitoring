### Resource Cost Monitoring Platform API

Base URL: `http://localhost:8000`

All authenticated endpoints expect a JWT access token in the `Authorization` header using the `Bearer <token>` scheme.

---

### Authentication

- **POST** `/auth/register`
  - **Description**: Register a new user.
  - **Body (JSON)**:
    - `email` (string, required)
    - `password` (string, required, min 6 chars)
    - `full_name` (string, optional)
  - **Response** `200 OK`:
    - `id`, `email`, `full_name`, `created_at`

- **POST** `/auth/login`
  - **Description**: Login and receive a JWT access token.
  - **Body (form-urlencoded)**:
    - `username` (string, email)
    - `password` (string)
  - **Response** `200 OK`:
    - `access_token` (string)
    - `token_type` = `"bearer"`

- **GET** `/auth/profile`
  - **Description**: Get current authenticated user profile.
  - **Auth**: Required.
  - **Response** `200 OK`:
    - `id`, `email`, `full_name`, `created_at`

---

### Resources

- **POST** `/resources`
  - **Description**: Create a new resource for the authenticated user.
  - **Auth**: Required.
  - **Body (JSON)**:
    - `name` (string, required)
    - `type` (string, required: `server` | `laptop` | `software` | `equipment`)
    - `department` (string, required)
    - `cost_per_month` (number, required)
  - **Response** `201 Created`:
    - `id`, `name`, `type`, `department`, `cost_per_month`, `created_at`

- **GET** `/resources`
  - **Description**: List resources for the authenticated user (paginated).
  - **Auth**: Required.
  - **Query params**:
    - `page` (int, default `1`)
    - `page_size` (int, default `20`, max `100`)
  - **Response** `200 OK`:
    - `data`: array of resources
    - `pagination`: `{ total, page, page_size, total_pages }`

- **GET** `/resources/{id}`
  - **Description**: Get a single resource owned by the user.
  - **Auth**: Required.
  - **Response** `200 OK`: resource object.
  - **Errors**:
    - `404 Not Found` if not found or not owned by user.

- **DELETE** `/resources/{id}`
  - **Description**: Delete a resource.
  - **Auth**: Required.
  - **Response** `204 No Content` on success.

---

### Cost Tracking

- **POST** `/cost-record`
  - **Description**: Create a cost record for a resource.
  - **Auth**: Required.
  - **Body (JSON)**:
    - `resource_id` (int, required, must belong to current user)
    - `date` (string, `YYYY-MM-DD`, required)
    - `cost` (number, required)
  - **Response** `201 Created`:
    - `id`, `resource_id`, `date`, `cost`
  - **Behavior**:
    - If the new record’s cost is more than 20% higher than the previous month’s cost for that resource, an alert is created.

- **GET** `/cost-records`
  - **Description**: List cost records for the user’s resources (paginated).
  - **Auth**: Required.
  - **Query params**:
    - `page` (int, default `1`)
    - `page_size` (int, default `20`, max `100`)
  - **Response** `200 OK`:
    - `data`: array of cost records
    - `pagination`: `{ total, page, page_size, total_pages }`

---

### Analytics

- **GET** `/analytics/monthly-cost`
  - **Description**: Get total cost per month across all of the user’s resources, based on `cost_records`.
  - **Auth**: Required.
  - **Response** `200 OK`:
    - Object mapping `YYYY-MM` to numeric total cost.
    - Example: `{ "2025-01": 12000.0, "2025-02": 14500.0 }`

- **GET** `/analytics/department-spending`
  - **Description**: Get total monthly spending by department based on `resources.cost_per_month`.
  - **Auth**: Required.
  - **Response** `200 OK`:
    - Object mapping department name to total cost.
    - Example: `{ "Engineering": 45000, "Marketing": 20000 }`

- **GET** `/analytics/top-expensive-resources`
  - **Description**: Get the top N most expensive resources by `cost_per_month`.
  - **Auth**: Required.
  - **Query params**:
    - `limit` (int, default `5`, max `50`)
  - **Response** `200 OK`:
    - Array of `{ id, name, department, cost_per_month }`

---

### Alerts

- **GET** `/alerts`
  - **Description**: List cost spike alerts for the current user’s resources.
  - **Auth**: Required.
  - **Query params**:
    - `page` (int, default `1`)
    - `page_size` (int, default `20`, max `100`)
  - **Response** `200 OK`:
    - `data`: array of alerts (`id`, `resource_id`, `message`, `created_at`)
    - `pagination`: `{ total, page, page_size, total_pages }`

