# API Documentation

The backend exposes REST APIs for Cart Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CartProduct` | List Cart Products |
| POST | `/api/domain/CartProduct` | Create Cart Products entry |
| GET | `/api/domain/CartCustomer` | List Cart Customers |
| POST | `/api/domain/CartCustomer` | Create Cart Customers entry |
| GET | `/api/domain/CartOrder` | List Cart Orders |
| POST | `/api/domain/CartOrder` | Create Cart Orders entry |
| GET | `/api/domain/CartPayment` | List Cart Payments |
| POST | `/api/domain/CartPayment` | Create Cart Payments entry |
| GET | `/api/domain/CartReturnRequest` | List Cart Return Requests |
| POST | `/api/domain/CartReturnRequest` | Create Cart Return Requests entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
