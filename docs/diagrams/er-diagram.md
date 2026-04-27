# ER Diagram

This ER diagram describes the main database relationships for Cart Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Cart Products, Cart Customers, Cart Orders, Cart Payments, Cart Return Requests. Key fields include Cart Products with Cart Product Code, Cart Product Name, Cart Category, Retail & Store Management Owner, Cart Product Status, Cart SKU Code, Cart Price, Cart Stock; Cart Customers with Cart Customer Code, Cart Customer Name, Cart Category, Retail & Store Management Owner, Cart Customer Status, Cart Customer Code, Cart Phone Number, Cart Loyalty Points; Cart Orders with Cart Order Code, Cart Order Name, Cart Category, Retail & Store Management Owner, Cart Order Status, Cart Order Number, Cart Order Date, Cart Order Value; Cart Payments with Cart Payment Code, Cart Payment Name, Cart Category, Retail & Store Management Owner, Cart Payment Status, Cart Payment Number, Cart Payment Method, Cart Payment Status; Cart Return Requests with Cart ReturnRequest Code, Cart ReturnRequest Name, Cart Category, Retail & Store Management Owner, Cart ReturnRequest Status, Cart Return Number, Cart Return Reason, Cart Refund Amount.

## Entity Field Summary

- Cart Products: Cart Product Code, Cart Product Name, Cart Category, Retail & Store Management Owner, Cart Product Status, Cart SKU Code, Cart Price, Cart Stock
- Cart Customers: Cart Customer Code, Cart Customer Name, Cart Category, Retail & Store Management Owner, Cart Customer Status, Cart Customer Code, Cart Phone Number, Cart Loyalty Points
- Cart Orders: Cart Order Code, Cart Order Name, Cart Category, Retail & Store Management Owner, Cart Order Status, Cart Order Number, Cart Order Date, Cart Order Value
- Cart Payments: Cart Payment Code, Cart Payment Name, Cart Category, Retail & Store Management Owner, Cart Payment Status, Cart Payment Number, Cart Payment Method, Cart Payment Status
- Cart Return Requests: Cart ReturnRequest Code, Cart ReturnRequest Name, Cart Category, Retail & Store Management Owner, Cart ReturnRequest Status, Cart Return Number, Cart Return Reason, Cart Refund Amount
