# Flow Diagrams

This document contains visual representations of the core business logic flows using Mermaid diagrams.

## 1. User Registration & Verification Flow
Ensures secure onboarding through simulated OTP verification.

```mermaid
sequenceDiagram
    participant User
    participant AuthController
    participant AuthService
    participant DB
    
    User->>AuthController: POST /auth/signup (email, phone)
    AuthController->>AuthService: signup(dto)
    AuthService->>DB: Check existence & Save (isVerified: false, OTP generated)
    DB-->>AuthService: User Saved
    AuthService-->>AuthController: User Object + OTP (Simulated)
    AuthController-->>User: 201 Created
    
    User->>AuthController: POST /auth/verify (email, OTP)
    AuthController->>AuthService: verify(dto)
    AuthService->>DB: Update isVerified=true
    DB-->>AuthService: Updated
    AuthService-->>AuthController: Success Message
    AuthController-->>User: 200 OK
```

## 2. Cart Management Flow
Handles the selection and persistence of items before ordering.

```mermaid
sequenceDiagram
    participant User
    participant CartController
    participant CartService
    participant DB
    
    User->>CartController: POST /cart/:userId/add (foodId, quantity)
    CartController->>CartService: addItem(userId, foodId, qty)
    CartService->>DB: Find/Create Cart & Update items
    DB-->>CartService: Cart Updated
    CartService-->>CartController: Cart Object
    CartController-->>User: 201 Created
    
    User->>CartController: DELETE /cart/:userId
    CartController->>CartService: clearCart(userId)
    CartService->>DB: Delete Cart document
    DB-->>CartService: Deleted
    CartService-->>CartController: Success Message
    CartController-->>User: 200 OK
```

## 3. Order Placement Flow
Converts cart items into a permanent order record with availability checks.

```mermaid
sequenceDiagram
    participant User
    participant OrderController
    participant OrderService
    participant FoodService
    participant DB
    
    User->>OrderController: POST /order (userId, items)
    OrderController->>OrderService: create(dto)
    OrderService->>FoodService: checkAvailability(items)
    FoodService-->>OrderService: Items list (prices included)
    OrderService->>DB: Save Order (status: pending)
    DB-->>OrderService: Order Saved
    OrderService-->>OrderController: Order Object
    OrderController-->>User: 201 Created
```
