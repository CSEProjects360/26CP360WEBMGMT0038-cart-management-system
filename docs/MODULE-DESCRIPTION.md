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
