export const projectConfig: any = {
  "projectName": "cart-management-system",
  "displayName": "Cart Management",
  "shortDescription": "Cart Management for retail & store management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready cart management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Store Admin",
    "Cashier",
    "Sales Manager",
    "Inventory Clerk"
  ],
  "useCases": [
    "Manage cart products for Cart Management",
    "Track cart customers and operational ownership",
    "Run process order workflow",
    "Generate cart reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "process-board",
  "visualIdentity": {
    "icon": "ShoppingBag",
    "heroTitle": "Cart Management Workspace",
    "heroSubtitle": "Cart Management workspace for cart products, cart customers, cart orders, cart payments, guided workflows, reports, and audit history.",
    "vectorTitle": "Cart Management vector dashboard",
    "vectorMotifs": [
      "Cart Products",
      "Cart Customers",
      "Cart Orders",
      "Cart Payments",
      "Cart Return Requests"
    ],
    "badge": "Retail Major Project",
    "vectorStyle": "retail-dashboard"
  },
  "sidebarGroups": [
    {
      "group": "Store Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "ShoppingCart",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Cart Products",
          "icon": "Package",
          "route": "/cart-products",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Cart Customers",
          "icon": "Users",
          "route": "/cart-customers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Cart Orders",
          "icon": "ShoppingCart",
          "route": "/cart-orders",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Cart Payments",
          "icon": "CreditCard",
          "route": "/cart-payments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Cart Return Requests",
          "icon": "RotateCcw",
          "route": "/cart-return-requests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Process Order",
          "icon": "ShoppingBag",
          "route": "/cart-workflows/process-order",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Handle Return",
          "icon": "ShoppingBag",
          "route": "/cart-workflows/handle-return",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Update Store Offer",
          "icon": "ShoppingBag",
          "route": "/cart-workflows/update-store-offer",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "BadgePercent",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CartProduct",
      "plural": "Cart Products",
      "route": "/cart-products",
      "icon": "Package",
      "fields": [
        {
          "name": "productCode",
          "label": "Cart Product Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Product Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Product Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Cart SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "price",
          "label": "Cart Price",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stock",
          "label": "Cart Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cart Products",
        "createAction": "Add Cart Product",
        "intro": "Cart Management uses cart products to handle cart operations with domain-specific tracking.",
        "searchPlaceholder": "Search cart products by code, name, category, owner, or status...",
        "emptyState": "No cart products have been added yet.",
        "successMessage": "Cart Product saved successfully.",
        "validationMessage": "Please enter valid cart products details."
      },
      "seed": [
        {
          "productCode": "CP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cart Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "sku": "CP-2026-0001",
          "price": 1250,
          "stock": 14,
          "title": "Cart Catalog Product"
        },
        {
          "productCode": "CP-2026-0002",
          "name": "Diya Patel",
          "category": "Cart Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "sku": "CP-2026-0002",
          "price": 2500,
          "stock": 21,
          "title": "Cart Discount Campaign"
        },
        {
          "productCode": "CP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cart Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "sku": "CP-2026-0003",
          "price": 3750,
          "stock": 28,
          "title": "Cart Delivery Request"
        },
        {
          "productCode": "CP-2026-0004",
          "name": "Ananya Rao",
          "category": "Cart Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "sku": "CP-2026-0004",
          "price": 5000,
          "stock": 35,
          "title": "Cart POS Order"
        },
        {
          "productCode": "CP-2026-0005",
          "name": "Kabir Singh",
          "category": "Cart Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "sku": "CP-2026-0005",
          "price": 6250,
          "stock": 42,
          "title": "Cart Catalog Product"
        },
        {
          "productCode": "CP-2026-0006",
          "name": "Isha Nair",
          "category": "Cart Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "sku": "CP-2026-0006",
          "price": 7500,
          "stock": 49,
          "title": "Cart Discount Campaign"
        },
        {
          "productCode": "CP-2026-0007",
          "name": "Arjun Verma",
          "category": "Cart Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "sku": "CP-2026-0007",
          "price": 8750,
          "stock": 56,
          "title": "Cart Delivery Request"
        },
        {
          "productCode": "CP-2026-0008",
          "name": "Meera Iyer",
          "category": "Cart Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "sku": "CP-2026-0008",
          "price": 10000,
          "stock": 63,
          "title": "Cart POS Order"
        },
        {
          "productCode": "CP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Cart Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "sku": "CP-2026-0009",
          "price": 11250,
          "stock": 70,
          "title": "Cart Catalog Product"
        },
        {
          "productCode": "CP-2026-0010",
          "name": "Sara Khan",
          "category": "Cart Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "sku": "CP-2026-0010",
          "price": 12500,
          "stock": 77,
          "title": "Cart Discount Campaign"
        }
      ]
    },
    {
      "name": "CartCustomer",
      "plural": "Cart Customers",
      "route": "/cart-customers",
      "icon": "Users",
      "fields": [
        {
          "name": "customerCode",
          "label": "Cart Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Cart Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Cart Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "loyaltyPoints",
          "label": "Cart Loyalty Points",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cart Customers",
        "createAction": "Manage Cart Customer",
        "intro": "Cart Management uses cart customers to handle cart operations with domain-specific tracking.",
        "searchPlaceholder": "Search cart customers by code, name, category, owner, or status...",
        "emptyState": "No cart customers have been added yet.",
        "successMessage": "Cart Customer saved successfully.",
        "validationMessage": "Please enter valid cart customers details."
      },
      "seed": [
        {
          "customerCode": "CC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cart Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "phone": "+91 9800000000",
          "loyaltyPoints": "Northstar Operations Cart Customer 1",
          "title": "Cart Catalog Product"
        },
        {
          "customerCode": "CC-2026-0002",
          "name": "Diya Patel",
          "category": "Cart Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "phone": "+91 9800013791",
          "loyaltyPoints": "Greenfield Services Cart Customer 2",
          "title": "Cart Discount Campaign"
        },
        {
          "customerCode": "CC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cart Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "phone": "+91 9800027582",
          "loyaltyPoints": "BluePeak Solutions Cart Customer 3",
          "title": "Cart Delivery Request"
        },
        {
          "customerCode": "CC-2026-0004",
          "name": "Ananya Rao",
          "category": "Cart Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "phone": "+91 9800041373",
          "loyaltyPoints": "MetroCare Group Cart Customer 4",
          "title": "Cart POS Order"
        },
        {
          "customerCode": "CC-2026-0005",
          "name": "Kabir Singh",
          "category": "Cart Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "phone": "+91 9800055164",
          "loyaltyPoints": "Sunrise Associates Cart Customer 5",
          "title": "Cart Catalog Product"
        },
        {
          "customerCode": "CC-2026-0006",
          "name": "Isha Nair",
          "category": "Cart Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "phone": "+91 9800068955",
          "loyaltyPoints": "Vertex Admin Office Cart Customer 6",
          "title": "Cart Discount Campaign"
        }
      ]
    },
    {
      "name": "CartOrder",
      "plural": "Cart Orders",
      "route": "/cart-orders",
      "icon": "ShoppingCart",
      "fields": [
        {
          "name": "orderCode",
          "label": "Cart Order Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Order Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Order Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Cart Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Cart Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderValue",
          "label": "Cart Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cart Orders",
        "createAction": "Manage Cart Order",
        "intro": "Cart Management uses cart orders to handle cart operations with domain-specific tracking.",
        "searchPlaceholder": "Search cart orders by code, name, category, owner, or status...",
        "emptyState": "No cart orders have been added yet.",
        "successMessage": "Cart Order saved successfully.",
        "validationMessage": "Please enter valid cart orders details."
      },
      "seed": [
        {
          "orderCode": "CO-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cart Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "orderNo": "CO-2026-0001",
          "orderDate": "2026-05-01",
          "orderValue": 1250,
          "title": "Cart Catalog Product"
        },
        {
          "orderCode": "CO-2026-0002",
          "name": "Diya Patel",
          "category": "Cart Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "orderNo": "CO-2026-0002",
          "orderDate": "2026-05-02",
          "orderValue": 2500,
          "title": "Cart Discount Campaign"
        },
        {
          "orderCode": "CO-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cart Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "orderNo": "CO-2026-0003",
          "orderDate": "2026-05-03",
          "orderValue": 3750,
          "title": "Cart Delivery Request"
        },
        {
          "orderCode": "CO-2026-0004",
          "name": "Ananya Rao",
          "category": "Cart Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "orderNo": "CO-2026-0004",
          "orderDate": "2026-05-04",
          "orderValue": 5000,
          "title": "Cart POS Order"
        },
        {
          "orderCode": "CO-2026-0005",
          "name": "Kabir Singh",
          "category": "Cart Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "orderNo": "CO-2026-0005",
          "orderDate": "2026-05-05",
          "orderValue": 6250,
          "title": "Cart Catalog Product"
        },
        {
          "orderCode": "CO-2026-0006",
          "name": "Isha Nair",
          "category": "Cart Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "orderNo": "CO-2026-0006",
          "orderDate": "2026-05-06",
          "orderValue": 7500,
          "title": "Cart Discount Campaign"
        }
      ]
    },
    {
      "name": "CartPayment",
      "plural": "Cart Payments",
      "route": "/cart-payments",
      "icon": "CreditCard",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Cart Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Cart Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentMethod",
          "label": "Cart Payment Method",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentStatus",
          "label": "Cart Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cart Payments",
        "createAction": "Manage Cart Payment",
        "intro": "Cart Management uses cart payments to handle cart operations with domain-specific tracking.",
        "searchPlaceholder": "Search cart payments by code, name, category, owner, or status...",
        "emptyState": "No cart payments have been added yet.",
        "successMessage": "Cart Payment saved successfully.",
        "validationMessage": "Please enter valid cart payments details."
      },
      "seed": [
        {
          "paymentCode": "CP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cart Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "paymentNo": "CP-2026-0001",
          "paymentMethod": "Pending",
          "paymentStatus": "Active",
          "title": "Cart Catalog Product"
        },
        {
          "paymentCode": "CP-2026-0002",
          "name": "Diya Patel",
          "category": "Cart Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "paymentNo": "CP-2026-0002",
          "paymentMethod": "Approved",
          "paymentStatus": "Pending Review",
          "title": "Cart Discount Campaign"
        },
        {
          "paymentCode": "CP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cart Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "paymentNo": "CP-2026-0003",
          "paymentMethod": "Closed",
          "paymentStatus": "Approved",
          "title": "Cart Delivery Request"
        },
        {
          "paymentCode": "CP-2026-0004",
          "name": "Ananya Rao",
          "category": "Cart Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "paymentNo": "CP-2026-0004",
          "paymentMethod": "Active",
          "paymentStatus": "In Progress",
          "title": "Cart POS Order"
        },
        {
          "paymentCode": "CP-2026-0005",
          "name": "Kabir Singh",
          "category": "Cart Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "paymentNo": "CP-2026-0005",
          "paymentMethod": "Pending",
          "paymentStatus": "Closed",
          "title": "Cart Catalog Product"
        },
        {
          "paymentCode": "CP-2026-0006",
          "name": "Isha Nair",
          "category": "Cart Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "paymentNo": "CP-2026-0006",
          "paymentMethod": "Approved",
          "paymentStatus": "Escalated",
          "title": "Cart Discount Campaign"
        }
      ]
    },
    {
      "name": "CartReturnRequest",
      "plural": "Cart Return Requests",
      "route": "/cart-return-requests",
      "icon": "RotateCcw",
      "fields": [
        {
          "name": "returnRequestCode",
          "label": "Cart ReturnRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart ReturnRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart ReturnRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "returnNo",
          "label": "Cart Return Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Cart Return Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Cart Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Cart Return Requests",
        "createAction": "Manage Cart ReturnRequest",
        "intro": "Cart Management uses cart return requests to handle cart operations with domain-specific tracking.",
        "searchPlaceholder": "Search cart return requests by code, name, category, owner, or status...",
        "emptyState": "No cart return requests have been added yet.",
        "successMessage": "Cart Return Request saved successfully.",
        "validationMessage": "Please enter valid cart return requests details."
      },
      "seed": [
        {
          "returnRequestCode": "CRR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Cart Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "returnNo": "CRR-2026-0001",
          "reason": "Northstar Operations Cart Return Request 1",
          "refundAmount": 1250,
          "title": "Cart Catalog Product"
        },
        {
          "returnRequestCode": "CRR-2026-0002",
          "name": "Diya Patel",
          "category": "Cart Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "returnNo": "CRR-2026-0002",
          "reason": "Greenfield Services Cart Return Request 2",
          "refundAmount": 2500,
          "title": "Cart Discount Campaign"
        },
        {
          "returnRequestCode": "CRR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Cart Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "returnNo": "CRR-2026-0003",
          "reason": "BluePeak Solutions Cart Return Request 3",
          "refundAmount": 3750,
          "title": "Cart Delivery Request"
        },
        {
          "returnRequestCode": "CRR-2026-0004",
          "name": "Ananya Rao",
          "category": "Cart Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "returnNo": "CRR-2026-0004",
          "reason": "MetroCare Group Cart Return Request 4",
          "refundAmount": 5000,
          "title": "Cart POS Order"
        },
        {
          "returnRequestCode": "CRR-2026-0005",
          "name": "Kabir Singh",
          "category": "Cart Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "returnNo": "CRR-2026-0005",
          "reason": "Sunrise Associates Cart Return Request 5",
          "refundAmount": 6250,
          "title": "Cart Catalog Product"
        },
        {
          "returnRequestCode": "CRR-2026-0006",
          "name": "Isha Nair",
          "category": "Cart Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "returnNo": "CRR-2026-0006",
          "reason": "Vertex Admin Office Cart Return Request 6",
          "refundAmount": 7500,
          "title": "Cart Discount Campaign"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "ProcessOrder",
      "label": "Process Order",
      "description": "Process Order for cart management with clear steps, ownership, and audit-ready status updates.",
      "route": "/cart-workflows/process-order",
      "steps": [
        "Select Customer",
        "Add Products",
        "Apply Discount",
        "Complete Payment"
      ],
      "actions": [
        "Select Customer",
        "Add Products",
        "Apply Discount",
        "Complete Payment"
      ],
      "serviceMethod": "processOrder",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "HandleReturn",
      "label": "Handle Return",
      "description": "Handle Return for cart management with clear steps, ownership, and audit-ready status updates.",
      "route": "/cart-workflows/handle-return",
      "steps": [
        "Find Order",
        "Capture Reason",
        "Approve Refund",
        "Restock Product"
      ],
      "actions": [
        "Find Order",
        "Capture Reason",
        "Approve Refund",
        "Restock Product"
      ],
      "serviceMethod": "handleReturn",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "UpdateStoreOffer",
      "label": "Update Store Offer",
      "description": "Update Store Offer for cart management with clear steps, ownership, and audit-ready status updates.",
      "route": "/cart-workflows/update-store-offer",
      "steps": [
        "Select Products",
        "Set Discount",
        "Approve Campaign",
        "Publish Offer"
      ],
      "actions": [
        "Select Products",
        "Set Discount",
        "Approve Campaign",
        "Publish Offer"
      ],
      "serviceMethod": "updateStoreOffer",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "retail-cart",
    "sidebarTitle": "Cart Management for retail & store management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "cart-management",
    "displayName": "Cart Management",
    "domain": "retail",
    "designTemplateId": "retail-process-board",
    "designTemplateName": "Cart Management Process Board",
    "style": "retail-major-project",
    "styleDescription": "Cart Management layout with retail-dashboard visuals and domain-specific controls.",
    "colors": {
      "primary": "#c2410c",
      "accent": "#2563eb",
      "background": "#fff7ed",
      "surface": "#ffffff",
      "muted": "#fed7aa",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "retail-dashboard",
    "vectorFamily": "retail-cart",
    "illustration": {
      "title": "Cart Management visual",
      "motifs": [
        "Cart Products",
        "Cart Customers",
        "Cart Orders",
        "Cart Payments"
      ]
    },
    "sidebarVariant": "process-board",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "process-board"
    }
  },
  "dashboardTitle": "Cart Management Command Center",
  "dashboardIntro": "Cart Management shows cart products, cart customers, cart orders, cart payments, workflows, alerts, and reports.",
  "workflowPanelTitle": "Cart Management Workflow Board",
  "tableSearchPlaceholder": "Search cart products, cart customers, cart orders...",
  "emptyState": "No cart products found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "ShoppingCart",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-products",
      "label": "Cart Products",
      "icon": "Package",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-customers",
      "label": "Cart Customers",
      "icon": "Users",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-orders",
      "label": "Cart Orders",
      "icon": "ShoppingCart",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-payments",
      "label": "Cart Payments",
      "icon": "CreditCard",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-return-requests",
      "label": "Cart Return Requests",
      "icon": "RotateCcw",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-workflows/process-order",
      "label": "Process Order",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-workflows/handle-return",
      "label": "Handle Return",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/cart-workflows/update-store-offer",
      "label": "Update Store Offer",
      "icon": "ShoppingBag",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "BadgePercent",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Store Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CartProduct",
      "title": "Total Orders",
      "helper": "count metric from CartProduct",
      "sourceEntity": "CartProduct",
      "metric": "count",
      "value": "17"
    },
    {
      "key": "domain:CartCustomer",
      "title": "Sales Revenue",
      "helper": "pendingCount metric from CartCustomer",
      "sourceEntity": "CartCustomer",
      "metric": "pendingCount",
      "value": "43"
    },
    {
      "key": "domain:CartOrder",
      "title": "Pending Returns",
      "helper": "sumValue metric from CartOrder",
      "sourceEntity": "CartOrder",
      "metric": "sumValue",
      "value": "46"
    },
    {
      "key": "domain:CartPayment",
      "title": "Active Customers",
      "helper": "todayCount metric from CartPayment",
      "sourceEntity": "CartPayment",
      "metric": "todayCount",
      "value": "44"
    }
  ],
  "domainModules": [
    {
      "title": "Cart Products",
      "description": "Cart Products module with Cart Product Code, Cart Product Name, Cart Category, Retail & Store Management Owner.",
      "metric": "17",
      "tone": "blue"
    },
    {
      "title": "Cart Customers",
      "description": "Cart Customers module with Cart Customer Code, Cart Customer Name, Cart Category, Retail & Store Management Owner.",
      "metric": "22",
      "tone": "emerald"
    },
    {
      "title": "Cart Orders",
      "description": "Cart Orders module with Cart Order Code, Cart Order Name, Cart Category, Retail & Store Management Owner.",
      "metric": "22",
      "tone": "amber"
    },
    {
      "title": "Cart Payments",
      "description": "Cart Payments module with Cart Payment Code, Cart Payment Name, Cart Category, Retail & Store Management Owner.",
      "metric": "14",
      "tone": "rose"
    },
    {
      "title": "Cart Return Requests",
      "description": "Cart Return Requests module with Cart ReturnRequest Code, Cart ReturnRequest Name, Cart Category, Retail & Store Management Owner.",
      "metric": "19",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Customer",
    "Add Products",
    "Apply Discount",
    "Complete Payment"
  ],
  "quickActions": [
    "Process Order",
    "Handle Return",
    "Update Store Offer"
  ],
  "insightPanels": [
    {
      "title": "Process Order",
      "value": "6",
      "description": "Process Order for cart management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Handle Return",
      "value": "8",
      "description": "Handle Return for cart management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Update Store Offer",
      "value": "21",
      "description": "Update Store Offer for cart management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "productCode",
      "label": "Cart Product Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Cart Product Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Cart Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Retail & Store Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Cart Product Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "sku",
      "label": "Cart SKU Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "price",
      "label": "Cart Price",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "stock",
      "label": "Cart Stock",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "CartProduct",
    "title": "Cart Products",
    "route": "/cart-products",
    "createAction": "Add Cart Product",
    "intro": "Cart Management uses cart products to handle cart operations with domain-specific tracking.",
    "searchPlaceholder": "Search cart products by code, name, category, owner, or status...",
    "emptyState": "No cart products have been added yet.",
    "fields": [
      {
        "name": "productCode",
        "label": "Cart Product Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Cart Product Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Cart Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Retail & Store Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Cart Product Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "sku",
        "label": "Cart SKU Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "price",
        "label": "Cart Price",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "stock",
        "label": "Cart Stock",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "productCode",
        "label": "Cart Product Code"
      },
      {
        "key": "name",
        "label": "Cart Product Name"
      },
      {
        "key": "category",
        "label": "Cart Category"
      },
      {
        "key": "ownerName",
        "label": "Retail & Store Management Owner"
      },
      {
        "key": "status",
        "label": "Cart Product Status"
      },
      {
        "key": "sku",
        "label": "Cart SKU Code"
      },
      {
        "key": "price",
        "label": "Cart Price"
      },
      {
        "key": "stock",
        "label": "Cart Stock"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CartCustomer",
    "title": "Cart Customers",
    "route": "/cart-customers",
    "createAction": "Manage Cart Customer",
    "intro": "Cart Management uses cart customers to handle cart operations with domain-specific tracking.",
    "searchPlaceholder": "Search cart customers by code, name, category, owner, or status...",
    "emptyState": "No cart customers have been added yet.",
    "fields": [
      {
        "name": "customerCode",
        "label": "Cart Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Cart Customer Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Cart Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Retail & Store Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Cart Customer Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "customerCode",
        "label": "Cart Customer Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "phone",
        "label": "Cart Phone Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "loyaltyPoints",
        "label": "Cart Loyalty Points",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "customerCode",
        "label": "Cart Customer Code"
      },
      {
        "key": "name",
        "label": "Cart Customer Name"
      },
      {
        "key": "category",
        "label": "Cart Category"
      },
      {
        "key": "ownerName",
        "label": "Retail & Store Management Owner"
      },
      {
        "key": "status",
        "label": "Cart Customer Status"
      },
      {
        "key": "customerCode",
        "label": "Cart Customer Code"
      },
      {
        "key": "phone",
        "label": "Cart Phone Number"
      },
      {
        "key": "loyaltyPoints",
        "label": "Cart Loyalty Points"
      }
    ]
  },
  "entityPages": {
    "CartProduct": {
      "entityName": "CartProduct",
      "title": "Cart Products",
      "route": "/cart-products",
      "createAction": "Add Cart Product",
      "intro": "Cart Management uses cart products to handle cart operations with domain-specific tracking.",
      "searchPlaceholder": "Search cart products by code, name, category, owner, or status...",
      "emptyState": "No cart products have been added yet.",
      "fields": [
        {
          "name": "productCode",
          "label": "Cart Product Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Product Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Product Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "sku",
          "label": "Cart SKU Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "price",
          "label": "Cart Price",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "stock",
          "label": "Cart Stock",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "productCode",
          "label": "Cart Product Code"
        },
        {
          "key": "name",
          "label": "Cart Product Name"
        },
        {
          "key": "category",
          "label": "Cart Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Cart Product Status"
        },
        {
          "key": "sku",
          "label": "Cart SKU Code"
        },
        {
          "key": "price",
          "label": "Cart Price"
        },
        {
          "key": "stock",
          "label": "Cart Stock"
        }
      ]
    },
    "CartCustomer": {
      "entityName": "CartCustomer",
      "title": "Cart Customers",
      "route": "/cart-customers",
      "createAction": "Manage Cart Customer",
      "intro": "Cart Management uses cart customers to handle cart operations with domain-specific tracking.",
      "searchPlaceholder": "Search cart customers by code, name, category, owner, or status...",
      "emptyState": "No cart customers have been added yet.",
      "fields": [
        {
          "name": "customerCode",
          "label": "Cart Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Customer Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Customer Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "customerCode",
          "label": "Cart Customer Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "phone",
          "label": "Cart Phone Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "loyaltyPoints",
          "label": "Cart Loyalty Points",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "customerCode",
          "label": "Cart Customer Code"
        },
        {
          "key": "name",
          "label": "Cart Customer Name"
        },
        {
          "key": "category",
          "label": "Cart Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Cart Customer Status"
        },
        {
          "key": "customerCode",
          "label": "Cart Customer Code"
        },
        {
          "key": "phone",
          "label": "Cart Phone Number"
        },
        {
          "key": "loyaltyPoints",
          "label": "Cart Loyalty Points"
        }
      ]
    },
    "CartOrder": {
      "entityName": "CartOrder",
      "title": "Cart Orders",
      "route": "/cart-orders",
      "createAction": "Manage Cart Order",
      "intro": "Cart Management uses cart orders to handle cart operations with domain-specific tracking.",
      "searchPlaceholder": "Search cart orders by code, name, category, owner, or status...",
      "emptyState": "No cart orders have been added yet.",
      "fields": [
        {
          "name": "orderCode",
          "label": "Cart Order Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Order Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Order Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "orderNo",
          "label": "Cart Order Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderDate",
          "label": "Cart Order Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "orderValue",
          "label": "Cart Order Value",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "orderCode",
          "label": "Cart Order Code"
        },
        {
          "key": "name",
          "label": "Cart Order Name"
        },
        {
          "key": "category",
          "label": "Cart Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Cart Order Status"
        },
        {
          "key": "orderNo",
          "label": "Cart Order Number"
        },
        {
          "key": "orderDate",
          "label": "Cart Order Date"
        },
        {
          "key": "orderValue",
          "label": "Cart Order Value"
        }
      ]
    },
    "CartPayment": {
      "entityName": "CartPayment",
      "title": "Cart Payments",
      "route": "/cart-payments",
      "createAction": "Manage Cart Payment",
      "intro": "Cart Management uses cart payments to handle cart operations with domain-specific tracking.",
      "searchPlaceholder": "Search cart payments by code, name, category, owner, or status...",
      "emptyState": "No cart payments have been added yet.",
      "fields": [
        {
          "name": "paymentCode",
          "label": "Cart Payment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart Payment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentNo",
          "label": "Cart Payment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentMethod",
          "label": "Cart Payment Method",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "paymentStatus",
          "label": "Cart Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "paymentCode",
          "label": "Cart Payment Code"
        },
        {
          "key": "name",
          "label": "Cart Payment Name"
        },
        {
          "key": "category",
          "label": "Cart Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Cart Payment Status"
        },
        {
          "key": "paymentNo",
          "label": "Cart Payment Number"
        },
        {
          "key": "paymentMethod",
          "label": "Cart Payment Method"
        },
        {
          "key": "paymentStatus",
          "label": "Cart Payment Status"
        }
      ]
    },
    "CartReturnRequest": {
      "entityName": "CartReturnRequest",
      "title": "Cart Return Requests",
      "route": "/cart-return-requests",
      "createAction": "Manage Cart ReturnRequest",
      "intro": "Cart Management uses cart return requests to handle cart operations with domain-specific tracking.",
      "searchPlaceholder": "Search cart return requests by code, name, category, owner, or status...",
      "emptyState": "No cart return requests have been added yet.",
      "fields": [
        {
          "name": "returnRequestCode",
          "label": "Cart ReturnRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Cart ReturnRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Cart Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Retail & Store Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Cart ReturnRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "returnNo",
          "label": "Cart Return Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "reason",
          "label": "Cart Return Reason",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "refundAmount",
          "label": "Cart Refund Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "returnRequestCode",
          "label": "Cart ReturnRequest Code"
        },
        {
          "key": "name",
          "label": "Cart ReturnRequest Name"
        },
        {
          "key": "category",
          "label": "Cart Category"
        },
        {
          "key": "ownerName",
          "label": "Retail & Store Management Owner"
        },
        {
          "key": "status",
          "label": "Cart ReturnRequest Status"
        },
        {
          "key": "returnNo",
          "label": "Cart Return Number"
        },
        {
          "key": "reason",
          "label": "Cart Return Reason"
        },
        {
          "key": "refundAmount",
          "label": "Cart Refund Amount"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready cart management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage cart products for Cart Management, Track cart customers and operational ownership, Run process order workflow, Generate cart reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Cart Management domain modelling, Retail & Store Management CRUD and dashboard design, Cart workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Cart Management needs a focused system for cart products, cart customers, cart orders, cart payments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Cart Management domain modelling",
      "Retail & Store Management CRUD and dashboard design",
      "Cart workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  }
};
