# Presentation Content

## Project

Cart Management System

## Slide 1: Title

Cart Management System

Final Year Major Project using React + Tailwind, Spring Boot, MySQL, Swagger, Docker, and config-driven generation.

## Slide 2: Problem Statement

Manual handling of Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests causes delays, duplicate entries, weak reporting, and poor tracking in the cart domain.

## Slide 3: Objectives

Provide secure login, domain workflows, analytics dashboard, reports, audit history, seed data, documented APIs, and student-ready project material.

## Slide 4: Existing System

Existing work is usually managed using paper registers, spreadsheets, or disconnected tools with limited validation and reporting.

## Slide 5: Proposed System

Cart Management System centralizes Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests in one web application with a frontend dashboard, backend REST API, and MySQL storage.

## Slide 6: Technology Stack

Frontend: React + Tailwind
Backend: Spring Boot
Database: MySQL
API Docs: Swagger
Runtime: Docker Compose

## Slide 7: System Architecture

Browser frontend communicates with the Spring Boot API. The API validates requests, applies authentication, stores data in MySQL, and exposes Swagger documentation.

## Slide 8: Modules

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

## Slide 9: Database Design

The data model includes users, roles, audit logs, and domain collections for Cart Products, Cart Customers, Cart Orders, Cart Payments, Cart Return Requests. Key fields include Cart Products with Cart Product Code, Cart Product Name, Cart Category, Retail & Store Management Owner, Cart Product Status, Cart SKU Code, Cart Price, Cart Stock; Cart Customers with Cart Customer Code, Cart Customer Name, Cart Category, Retail & Store Management Owner, Cart Customer Status, Cart Customer Code, Cart Phone Number, Cart Loyalty Points; Cart Orders with Cart Order Code, Cart Order Name, Cart Category, Retail & Store Management Owner, Cart Order Status, Cart Order Number, Cart Order Date, Cart Order Value; Cart Payments with Cart Payment Code, Cart Payment Name, Cart Category, Retail & Store Management Owner, Cart Payment Status, Cart Payment Number, Cart Payment Method, Cart Payment Status; Cart Return Requests with Cart ReturnRequest Code, Cart ReturnRequest Name, Cart Category, Retail & Store Management Owner, Cart ReturnRequest Status, Cart Return Number, Cart Return Reason, Cart Refund Amount.

## Slide 10: Screenshots Placeholder

Use screenshots from docs/screenshots: login page, dashboard, management pages, reports, audit log, and Swagger.

## Slide 11: Testing

Testing includes backend build, frontend build, Docker config, migration, seed, health endpoint, Swagger endpoint, login API, CRUD smoke test, browser smoke test, screenshots, and uniqueness validation.

## Slide 12: Future Scope

- Process Order: Process Order for cart management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for cart management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for cart management with clear steps, ownership, and audit-ready status updates.
- PDF/Excel export
- role-based permissions
- email/SMS notifications
- advanced analytics

## Slide 13: Conclusion

Cart Management System is major-project ready because it includes working code, workflows, analytics scope, seed data, Docker setup, validation, browser testing, screenshots, config-driven project material, and complete submission documentation.
