# Chuks Kitchen Backend - System Documentation

## 1. System Overview
Chuks Kitchen is a digital food ordering platform built using a robust, module-based architecture. It enables seamless user onboarding, menu management, cart persistence, and order processing. The system is designed to handle high concurrency while maintaining data integrity through a document-based NoSQL database (MongoDB).

**Key Features:**
- **User Management**: Signup and simulated OTP verification.
- **Menu Management**: CRUD operations for meals with availability toggles.
- **Shopping Cart**: User-specific cart persistence.
- **Ordering System**: End-to-end flow from cart to confirmed order.
- **Feedback Loop**: Integrated rating system for food items.

---

## 2. Technical Stack
- **Framework**: NestJS (TypeScript)
- **Database**: MongoDB (Mongoose ODM)
- **Architecture**: Module-based Microservices-ready design.
- **Validation**: Class-validator with NestJS Pipes.

---

## 3. Documentation & Modeling
For more granular details, please refer to the following documents in the `/docs` directory:
- [**Data Model (ERD)**](docs/data_model.md): Detailed entity relationships and table structures.
- [**Flow Diagrams**](docs/flow_diagrams.md): Visual sequence diagrams for Signup, Cart, and Order flows.

---

## 4. API Reference

### User API
- `POST /auth/signup`: Register a new user. Returns user object and simulated OTP.
- `POST /auth/verify`: Verify account using email and OTP.

### Food API
- `GET /food`: Retrieve all available food items.
- `POST /food`: Create a new food item (Admin use).
- `PATCH /food/:id`: Update availability status (Admin use).

### Cart API
- `GET /cart/:userId`: Fetch the current items in a user's cart.
- `POST /cart/:userId/add`: Add a meal to the cart (requires `foodId` and `quantity`).
- `DELETE /cart/:userId`: Clear all items from the cart.

### Order API
- `POST /order`: Create an order from specific items.
- `GET /order/:id`: Fetch specific order details and status.
- `PATCH /order/:id/status`: Update order status (e.g., to 'preparing' or 'completed').

---

## 5. System Design Decisions

### Edge Case Handling
- **Race Conditions**: Order creation involves a final availability check to ensure items haven't sold out while in the cart.
- **Validation Errors**: Global `ValidationPipe` ensures all API inputs are sanitized and typed correctly.
- **Database Integrity**: Unique indexes on `email` and `phone` prevent duplicate registration.
- **Error Responses**: Standardized JSON error objects for consistent client-side handling.

### Assumptions
- **Authentication**: JWT/AuthGuard was skipped as per requirements to focus on architectural flow.
- **Persistence**: Cart data is stored in the DB (rather than local storage) to allow cross-device synchronization.
- **OTP Logic**: In a production environment, this would integrate with Twilio (SMS) or SendGrid (Email). For this deliverable, it is simulated.

### Scalability Roadmap (100 -> 10,000+ users)
1. **Caching Layer**: Integrate Redis to cache the food menu, significantly reducing DB hits.
2. **Database Sharding**: Partition MongoDB data across multiple clusters as the volume of orders grows.
3. **Queueing System**: Offload order processing and notification tasks to a message broker like RabbitMQ.
4. **Load Balancing**: Deploy multiple instances of the service behind an Nginx or AWS ALB.

---

## 6. Setup & Installation
1. Clone the repository.
2. Run `npm install`.
3. Set up a `.env` file with your `MONGODB_URI`.
4. Start the server: `npm run start:dev`.
