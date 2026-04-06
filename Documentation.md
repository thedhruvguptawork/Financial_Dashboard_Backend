# Financial Dashboard Backend Documentation

## 1. Project Overview
The Financial Dashboard Backend is a Node.js/Express-based system designed to manage financial records securely. It supports comprehensive user authentication, role-based access control (RBAC), statistical aggregations for dashboard summaries, and CRUD (Create, Read, Update, Delete) operations on core financial data. 

## 2. Tech Stack
* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: MongoDB
* **ODM**: Mongoose
* **Authentication**: JSON Web Token (JWT)
* **Encryption**: bcryptjs

---

## 3. Workflow & Architecture Flow
The application follows a standard **Model-View-Controller (MVC)** architectural pattern applied to an API format.

1. **Client Request**: The frontend client or user triggers an HTTP request to an API endpoint (e.g., `/api/records`). 
2. **Routing Definition**: Inside `index.js`, the request is piped to the defined router modules (like `recordRoutes.js` or `auth.js`).
3. **Middleware Interception**:
   * **`protect` Middleware**: Decrypts the request's `Authorization: Bearer <token>` header to extract the user's ID and Role. If invalid, request is rejected with `401 Unauthorized`.
   * **`authorize` Middleware**: Analyzes the token's `role` to determine if the user has rights to the specific endpoint.
4. **Controller Logic**: Once verified, the request enters the respective Controller (`recordController.js`, `dashboardController.js`), which processes validation, formatting, and DB interactions.
5. **Database Interaction**: Mongoose schemas map to MongoDB natively and run aggregated analytical pipelines or standard queries.
6. **Response Output**: A structured JSON response executes back to the client.

---

## 4. Database Schema Structure

### **User Schema (`Models/User.js`)**
* `name`: String
* `email`: String (Unique)
* `password`: String (Hashed with bcryptjs)
* `role`: String (Enum: `'viewer'`, `'analyst'`, `'admin'`). Default is `'viewer'`.
* _Timestamps_: Created At, Updated At

### **Record Schema (`Models/Record.js`)**
* `userId`: ObjectId (References User Schema, Required)
* `amount`: Number (Required)
* `type`: String (Enum: `'income'`, `'expense'`, Required)
* `category`: String (Required)
* `date`: Date (Defaults to current date)
* `description`: String
* _Timestamps_: Created At, Updated At

---

## 5. User Roles and Access Control
Access to endpoints is dynamically enforced at routing boundaries based on user types:
* **Viewer**: Basic permissions. Can browse the dashboard, register, read the lists of standard financial records.
* **Analyst**: Elevated permissions. Retrieves and filters standard records and additionally has access to high-level system calculated summary dashboards.
* **Admin**: Managerial control. Has access to all Analyst systems and has exclusive rights to `POST`, `PUT`, and `DELETE` financial records. 

---

## 6. API Guidelines 

### A. Authentication
- `POST /api/auth/register`
  * Body: `{ "name", "email", "password", "role" }`
  * Action: Creates a user and hashes the password locally.
- `POST /api/auth/login`
  * Body: `{ "email", "password" }`
  * Action: Returns standard user credentials plus an active `token` for further header requests.

### B. Records Management
*Requires Auth Token in Header.*
- `GET /api/records` _(All Roles)_ 
  * Query parameters allow filtering: `?type=income&category=salary&startDate=2024-01-01`
- `GET /api/records/:id` _(All Roles)_
  * Retrieves an explicit record by ID.
- `POST /api/records` _(Admin Only)_
  * Body: `{ "amount", "type", "category", "date" (optional), "description" }`
  * Action: Creates a new financial ledger entry.
- `PUT /api/records/:id` _(Admin Only)_
  * Body: Selected properties to update.
- `DELETE /api/records/:id` _(Admin Only)_
  * Action: Destroys targeted record ID permanently.

### C. Dashboard Summaries
*Requires Auth Token in Header.*
- `GET /api/dashboard/summary` _(Analyst, Admin Only)_
  * Action: Runs complex MongoDB aggregate functions directly across the Records data to compute `$sum`, totals per income/expense, grouping by individual categories, filtering by sorting, and generating recent system activity dynamically.

---

## 7. Starting the Server Locally
1. Ensure `MONGO_URI`, `PORT`, and `JWT_SECRET` are declared correctly in the `.env` root file.
2. Ensure you have installed all node modules natively with `npm install`.
3. Boot the environment utilizing `node index.js`. Server will display `Connected to MongoDB` globally upon secure setup.
