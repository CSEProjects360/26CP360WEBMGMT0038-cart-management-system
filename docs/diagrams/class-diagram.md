# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CartProduct {
    +productCode
    +name
    +category
    +ownerName
    +status
    +sku
  }
  class CartCustomer {
    +customerCode
    +name
    +category
    +ownerName
    +status
    +customerCode
  }
  class CartOrder {
    +orderCode
    +name
    +category
    +ownerName
    +status
    +orderNo
  }
  class CartPayment {
    +paymentCode
    +name
    +category
    +ownerName
    +status
    +paymentNo
  }
  class CartReturnRequest {
    +returnRequestCode
    +name
    +category
    +ownerName
    +status
    +returnNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CartProduct --> CartCustomer
  CartProduct --> CartOrder
  CartProduct --> CartPayment
  CartProduct --> CartReturnRequest
  User --> AuditLog
```
