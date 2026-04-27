# Synopsis

## Project Title

Cart Management System

## Project Category

Management

## Synopsis

Cart Management System is a web-based management system designed to help users manage Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the cart domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Process Order: Process Order for cart management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for cart management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for cart management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Cart Products
- Cart Customers
- Cart Orders
- Cart Payments
- Cart Return Requests
- Process Order
- Handle Return
- Update Store Offer
- Reports
- Audit Trail

## Technology Stack

- Frontend: React + Tailwind
- Backend: Spring Boot
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Cart Products: Cart Product Code, Cart Product Name, Cart Category, Retail & Store Management Owner, Cart Product Status, Cart SKU Code, Cart Price, Cart Stock
- Cart Customers: Cart Customer Code, Cart Customer Name, Cart Category, Retail & Store Management Owner, Cart Customer Status, Cart Customer Code, Cart Phone Number, Cart Loyalty Points
- Cart Orders: Cart Order Code, Cart Order Name, Cart Category, Retail & Store Management Owner, Cart Order Status, Cart Order Number, Cart Order Date, Cart Order Value
- Cart Payments: Cart Payment Code, Cart Payment Name, Cart Category, Retail & Store Management Owner, Cart Payment Status, Cart Payment Number, Cart Payment Method, Cart Payment Status
- Cart Return Requests: Cart ReturnRequest Code, Cart ReturnRequest Name, Cart Category, Retail & Store Management Owner, Cart ReturnRequest Status, Cart Return Number, Cart Return Reason, Cart Refund Amount

## Domain Workflows

- Process Order: Select Customer -> Add Products -> Apply Discount -> Complete Payment
- Handle Return: Find Order -> Capture Reason -> Approve Refund -> Restock Product
- Update Store Offer: Select Products -> Set Discount -> Approve Campaign -> Publish Offer

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
