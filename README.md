# Chuks Kitchen Backend - System Documentation

## 1. System Overview
Chuks Kitchen is a digital food ordering platform that allows customers to register, browse meals, manage a shopping cart, and place orders. The system also provides administrative capabilities for managing food items and order statuses.

The backend is built with **NestJS** (module-based architecture) and **MongoDB** (Mongoose) to ensure scalability, maintainability, and data integrity.

## 2. Backend Flow Diagrams

### User Registration & Verification Flow
```mermaid
sequenceDiagram
    participant User
    participant AuthController
    participant AuthService
    participant DB
    
    User->>AuthController: POST /users/signup (email, phone)
    AuthController->>AuthService: signup(dto)
    AuthService->>DB: Check existence & Save (isVerified: false, OTP generated)
    DB-->>AuthService: User Saved
    AuthService-->>AuthController: User Object + OTP (Simulated)
    AuthController-->>User: 201 Created
    
    User->>AuthController: POST /users/verify (email, OTP)
    AuthController->>AuthService: verify(dto)
    AuthService->>DB: Update isVerified=true
    DB-->>AuthService: Updated
    AuthService-->>AuthController: Success Message
    AuthController-->>User: 200 OK
```

### Ordering Flow
```mermaid
sequenceDiagram
    participant Customer
    participant CartController
    participant OrderController
    participant OrderService
    participant DB
    
    Customer->>CartController: POST /cart/:userId/add (foodId, qty)
    CartController->>DB: Update Cart
    Customer->>OrderController: POST /orders (userId, items)
    OrderController->>OrderService: create(dto)
    OrderService->>DB: Validate availability & Save Order (status: pending)
    DB-->>OrderService: Order Saved
    OrderService-->>OrderController: Order Object
    OrderController-->>Customer: 201 Created
```

## 3. Flow Explanation
- **User Module**: Handles registration and account verification. It uses an OTP-based verification mechanism to ensure legitimate access.
- **Food Module**: Allows admins to manage the menu and customers to browse available items. It includes a soft-availability flag (`isAvailable`) to handle kitchen stock.
- **Cart Module**: Enables persistent shopping carts for users, allowing them to add/update items before final commitment.
- **Order Module**: Orchestrates the transition from cart to final order. It validates real-time availability and price calculation to prevent ordering out-of-stock items.

## 4. Edge Case Handling
- **Duplicate User**: Handled via MongoDB unique indexes and service-level checks during signup.
- **Unavailable Food**: The `OrderService` performs a final availability check before order creation to handle cases where a food item becomes unavailable after being added to a cart.
- **Invalid OTP**: The verification endpoint validates the OTP against the stored value and returns a 400 error if mismatch occurs.
- **Validation**: NestJS `ValidationPipe` ensures all incoming DTOs match expected formats.

## 5. Assumptions
- **Authentication**: As per PRD, a full authentication/JWT system was not required; logic focuses on flow and schemas.
- **OTP Delivery**: OTP is simulated and returned in the signup response for testing convenience.
- **Scalability**: Assumes horizontal scaling of the NestJS app will be supported by a managed MongoDB instance (Atlas).

## 6. Scalability Thoughts (100 -> 10,000+)
- **Caching**: Implement Redis for the Food Menu to reduce DB load during high traffic.
- **Load Balancing**: Use Nginx or cloud-native load balancers to distribute requests across multiple instances.
- **Database Sharding**: As order data grows, sharding the Order collection by `userId` or `createdAt` would maintain performance.
- **Event-Driven Architecture**: Use RabbitMQ or Kafka for order status updates to decouple processing from the main API.

## 7. Data Model (ERD)
- **User**: { email, phone, referralCode, isVerified, otp, role }
- **Food**: { name, description, price, isAvailable, category }
- **Cart**: { userId, items: [{ foodId, quantity }] }
- **Order**: { userId, items: [{ foodId, quantity, price }], totalPrice, status }
