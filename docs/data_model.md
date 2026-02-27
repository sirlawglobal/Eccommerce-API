# Data Model Documentation

This document outlines the data entities, their attributes, and the relationships between them within the Chuks Kitchen system.

## Entity Relationship Summary
The system follows a relational-style modeling using MongoDB's `ObjectId` references.

- **User (1) <---> (1) Cart**: Each user has exactly one persistent cart.
- **User (1) <---> (N) Order**: A user can place multiple orders over time.
- **User (1) <---> (N) Rating**: A user can provide ratings for multiple food items.
- **Food (1) <---> (N) OrderItem**: A food item can appear in many orders.
- **Food (1) <---> (N) Rating**: A food item can have multiple ratings.

## Entities and Schema Details

### 1. User
Represents customers and administrators in the system.
| Field | Type | Description |
| :--- | :--- | :--- |
| `email` | String | Unique index, used for identification and signup. |
| `phone` | String | Unique index, contact information. |
| `isVerified` | Boolean | Tracks if the user has completed OTP verification. |
| `otp` | String | Temporary One-Time Password for verification. |
| `role` | Enum | `customer` or `admin`. |

### 2. Food Item
Represents the meals available on the menu.
| Field | Type | Description |
| :--- | :--- | :--- |
| `name` | String | Name of the dish. |
| `description` | String | Brief description of ingredients or taste. |
| `price` | Number | Cost of the item. |
| `isAvailable` | Boolean | Availability status (Admin controlled). |
| `category` | String | e.g., Breakfast, Lunch, Drinks. |

### 3. Cart
A temporary/persistent storage for items a user intends to buy.
| Field | Type | Description |
| :--- | :--- | :--- |
| `userId` | ObjectId | Reference to the `User` owner. |
| `items` | Array | List of objects: `{ foodId, quantity }`. |

### 4. Order
Records a completed purchase transaction.
| Field | Type | Description |
| :--- | :--- | :--- |
| `userId` | ObjectId | Reference to the `User` who placed the order. |
| `items` | Array | Snapshot of items: `{ foodId, quantity, price }`. |
| `totalPrice` | Number | Calculated sum of all items at the time of order. |
| `status` | Enum | `pending`, `confirmed`, `preparing`, `completed`, `cancelled`. |

### 5. Rating (Extension)
Allows customers to provide feedback on meals.
| Field | Type | Description |
| :--- | :--- | :--- |
| `userId` | ObjectId | Reference to the `User` reviewer. |
| `foodId` | ObjectId | Reference to the `Food` item being rated. |
| `score` | Number | Numeric rating (1-5). |
| `comment` | String | Optional text feedback. |
