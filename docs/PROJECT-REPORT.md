# Cart Management System Project Report

Generated on 2026-04-27.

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


---

# Abstract

Cart Management System is developed to simplify and digitize the daily operations of a cart management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses React + Tailwind to provide a clean student-friendly dashboard, while the backend uses Spring Boot to expose REST APIs documented through Swagger. MySQL stores structured data such as Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Process Order, Handle Return, Update Store Offer. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the cart domain often manage Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Cart Products takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Process Order and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Cart Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests in a structured and reliable way.


---

# Objectives

The main objective of Cart Management System is to build a complete and easy-to-understand management system for the cart domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests using CRUD operations.
- Store all project data in MySQL.
- Provide dashboard statistics such as Total Orders, Sales Revenue, Pending Returns, and Active Customers.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using Spring Boot.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Cart Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Cart Management System.
- The system shall allow users to create, view, update, and delete Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests.
- The system shall support searching and filtering Cart Products.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- MySQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: React + Tailwind
- Backend framework: Spring Boot
- Database: MySQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Cart Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests statistics, insight panels, and domain workflow status.
- Cart Products: Manages cart products with cart product code, cart product name, cart category, retail & store management owner, cart product status, cart sku code, cart price, cart stock.
- Cart Customers: Manages cart customers with cart customer code, cart customer name, cart category, retail & store management owner, cart customer status, cart customer code, cart phone number, cart loyalty points.
- Cart Orders: Manages cart orders with cart order code, cart order name, cart category, retail & store management owner, cart order status, cart order number, cart order date, cart order value.
- Cart Payments: Manages cart payments with cart payment code, cart payment name, cart category, retail & store management owner, cart payment status, cart payment number, cart payment method, cart payment status.
- Cart Return Requests: Manages cart return requests with cart returnrequest code, cart returnrequest name, cart category, retail & store management owner, cart returnrequest status, cart return number, cart return reason, cart refund amount.
- Process Order: Supports workflow steps such as Select Customer, Add Products, Apply Discount, Complete Payment.
- Handle Return: Supports workflow steps such as Find Order, Capture Reason, Approve Refund, Restock Product.
- Update Store Offer: Supports workflow steps such as Select Products, Set Discount, Approve Campaign, Publish Offer.
- Reports: Provides summary views for Cart Products, Cart Customers, Cart Orders, Cart Payments, and Cart Return Requests and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Orders
- Sales Revenue
- Pending Returns
- Active Customers

## Unique Domain Features

- Process Order: Process Order for cart management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for cart management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for cart management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Process Order, Handle Return, Update Store Offer


---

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


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Cart Products]
  ManageWorkflow[Run Process Order]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as MySQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Cart Products
  UI->>API: POST /api/domain/CartProduct
  API->>DB: Save CartProduct
  API-->>UI: Created response
```


---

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


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Orders, Sales Revenue, Pending Returns, and Active Customers are shown |
| TC-004 | Create CartProduct | Open Cart Products page and submit valid form | New CartProduct entry is created |
| TC-005 | Edit record | Update an existing Cart Products item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Cart Products | Search by domain fields | Matching Cart Products are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Process Order, Handle Return, Update Store Offer.


---

# Future Scope

Cart Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for MySQL.
- Add approval workflows for important Process Order actions.

## Domain-Specific Enhancements

- Process Order: Process Order for cart management with clear steps, ownership, and audit-ready status updates.
- Handle Return: Handle Return for cart management with clear steps, ownership, and audit-ready status updates.
- Update Store Offer: Update Store Offer for cart management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Cart Management System provides a complete full-stack management project for the cart domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Cart Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

