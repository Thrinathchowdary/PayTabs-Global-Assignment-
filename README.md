# PayTabs Banking System - Proof of Concept (POC)

A simplified banking system demonstrating core concepts like two-tier transaction processing, card range-based routing, secure PIN authentication, and role-based web interfaces.

## Project Structure

```
banking-system-poc/
├── system1-gateway/          → Spring Boot (Transaction Entry API) [Port 8081]
├── system2-corebank/         → Spring Boot (Card Validation & Processing) [Port 8082]
└── banking-ui/               → React.js (Customer + Admin Dashboard) [Port 5173]
```

## Prerequisites

- **JDK 17 or higher** - [Download](https://www.oracle.com/java/technologies/downloads/#java17)
- **Node.js 18+ and npm** - [Download](https://nodejs.org/)
- **Maven 3.6+** - Usually comes with most IDEs
- **Git** (optional)
- **Postman** (optional, for API testing)

## Quick Start

### 1. Build and Run System 2 (Core Bank) - Start Here!

System 2 is the heart of the system. Start it first.

```bash
cd banking-system-poc/system2-corebank
mvn clean install
mvn spring-boot:run
```

**Expected Output:**

```
2024-XX-XX ... Started CoreBankApplication in X.XXX seconds
Initial card data seeded: 4123456789012345 with balance 1000.00
```

System 2 will be running on: **http://localhost:8082**

### 2. Build and Run System 1 (Gateway)

Open a new terminal and run:

```bash
cd banking-system-poc/system1-gateway
mvn clean install
mvn spring-boot:run
```

**Expected Output:**

```
2024-XX-XX ... Started GatewayApplication in X.XXX seconds
```

System 1 will be running on: **http://localhost:8081**

### 3. Build and Run React Frontend (Banking UI)

Open a third terminal and run:

```bash
cd banking-system-poc/banking-ui
npm install
npm run dev
```

**Expected Output:**

```
VITE v5.0.8  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

The UI will be available at: **http://localhost:5173**

## Login Credentials (POC Demo)

| Role        | Username | Password |
| ----------- | -------- | -------- |
| Customer    | `cust1`  | `pass`   |
| Super Admin | `admin`  | `admin`  |

## Default Test Card

- **Card Number:** `4123456789012345`
- **PIN:** `1234`
- **Initial Balance:** `$1000.00`
- **Customer Name:** John Doe

## System Architecture

### System 1 - Gateway (Port 8081)

**Responsibilities:**

- Accepts transaction requests from the frontend
- Validates card range (only cards starting with '4')
- Routes valid requests to System 2 for processing
- Returns responses to the frontend

**Key Endpoint:**

```
POST /api/transaction
```

Request Body:

```json
{
  "cardNumber": "4123456789012345",
  "pin": "1234",
  "amount": 100.0,
  "type": "withdraw"
}
```

### System 2 - Core Bank (Port 8082)

**Responsibilities:**

- Maintains card database (in-memory H2)
- Validates card PIN using SHA-256 hashing
- Processes withdrawals and top-ups
- Maintains transaction audit log
- Returns current balance after successful transactions

**Key Endpoints:**

1. **Process Transaction**

```
POST /api/process
```

2. **Get Card Information**

```
GET /api/card/{cardNumber}
```

3. **Get Card Transactions**

```
GET /api/transactions/{cardNumber}
```

4. **Get All Transactions (Admin)**

```
GET /api/transactions
```

### React Frontend (Port 5173)

**Features:**

- Login with role-based access
- **Customer Dashboard:**
  - View account balance
  - View transaction history
  - Perform top-ups and withdrawals
- **Admin Dashboard:**
  - View all system transactions
  - Refresh transaction list

## Security Features

### PIN Hashing with SHA-256

PINs are never stored or logged in plain text. Instead:

1. When a card is created, the PIN is hashed using SHA-256
2. During authentication, the input PIN is hashed and compared with the stored hash
3. Only the hash is stored in the database

**Example:**

```java
PIN: "1234"
SHA-256 Hash: "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f0dd27e06e46"
```

## Testing with curl

### Test Top-Up Transaction

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "1234",
    "amount": 100.00,
    "type": "topup"
  }'
```

**Expected Response (Success):**

```json
{
  "success": true,
  "message": "Top-up successful",
  "data": {
    "cardNumber": "4123456789012345",
    "balance": 1100.0,
    "customerName": "John Doe"
  }
}
```

### Test Withdrawal Transaction

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "1234",
    "amount": 50.00,
    "type": "withdraw"
  }'
```

### Test Invalid PIN

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "wrong",
    "amount": 50.00,
    "type": "withdraw"
  }'
```

**Expected Response (Failure):**

```json
{
  "success": false,
  "message": "Invalid PIN"
}
```

### Test Card Range Validation

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "5123456789012345",
    "pin": "1234",
    "amount": 50.00,
    "type": "withdraw"
  }'
```

**Expected Response (Failure - Card doesn't start with 4):**

```json
{
  "success": false,
  "message": "Card range not supported. Only cards starting with '4' are accepted"
}
```

### Get Card Information

```bash
curl http://localhost:8082/api/card/4123456789012345
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Card found",
  "data": {
    "cardNumber": "4123456789012345",
    "balance": 1000.0,
    "customerName": "John Doe"
  }
}
```

### Get Card Transaction History

```bash
curl http://localhost:8082/api/transactions/4123456789012345
```

### Get All Transactions

```bash
curl http://localhost:8082/api/transactions
```

## H2 Database Console

While System 2 is running, you can access the H2 console to view the database:

**URL:** http://localhost:8082/h2-console

**Connection Details:**

- JDBC URL: `jdbc:h2:mem:testdb`
- User: `sa`
- Password: (leave blank)

## Project Structure Details

### System 1 - Gateway

```
system1-gateway/
├── src/main/java/com/bank/poc/gateway/
│   ├── GatewayApplication.java          → Main Spring Boot class
│   ├── controller/
│   │   └── TransactionController.java   → REST endpoints
│   └── dto/
│       ├── TransactionRequest.java
│       └── Response.java
└── pom.xml
```

### System 2 - Core Bank

```
system2-corebank/
├── src/main/java/com/bank/poc/core/
│   ├── CoreBankApplication.java         → Main Spring Boot class + Data Seeding
│   ├── entity/
│   │   ├── Card.java                    → Card entity (JPA)
│   │   └── Transaction.java             → Transaction entity (JPA)
│   ├── repository/
│   │   ├── CardRepository.java
│   │   └── TransactionRepository.java
│   ├── controller/
│   │   └── ProcessingController.java    → REST endpoints
│   ├── service/
│   │   └── CardService.java             → Business logic + PIN hashing
│   └── dto/
│       ├── TransactionRequest.java
│       ├── Response.java
│       └── CardDTO.java
└── pom.xml
```

### React Frontend

```
banking-ui/
├── src/
│   ├── components/
│   │   └── Login.tsx                    → Login page
│   ├── pages/
│   │   ├── CustomerDashboard.tsx        → Customer interface
│   │   └── AdminDashboard.tsx           → Admin interface
│   ├── services/
│   │   └── api.ts                       → API client
│   ├── App.tsx                          → Main app + routing
│   └── main.tsx                         → Entry point
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Deployment Notes

### For Production:

1. **Move to Real Database:** Replace H2 with PostgreSQL or MySQL
2. **Add Authentication:** Implement JWT tokens instead of hardcoded credentials
3. **Add HTTPS:** Use SSL/TLS certificates
4. **Database Encryption:** Encrypt sensitive fields at rest
5. **Rate Limiting:** Add rate limiting to prevent brute force attacks
6. **Logging:** Implement proper logging (never log PINs or sensitive data)
7. **Input Validation:** Add comprehensive input validation
8. **CORS Configuration:** Tighten CORS settings for production URLs

## Common Issues

### Issue: "Port 8081 already in use"

**Solution:**

```bash
# Find the process using the port and kill it
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# Or use a different port by modifying application.properties
```

### Issue: npm modules not installing

**Solution:**

```bash
cd banking-ui
rm -r node_modules package-lock.json
npm install
```

### Issue: Maven build fails

**Solution:**

```bash
# Clear Maven cache
mvn clean
mvn install -DskipTests

# Or verify JDK version
java -version  # Should be 17 or higher
```

### Issue: CORS errors in browser

**Solution:**
The frontend is configured to run on `http://localhost:5173`. If you run it on a different port, update the `@CrossOrigin` annotations in both Spring Boot controllers.

## Learning Outcomes

This POC teaches:

✅ Spring Boot RESTful API development
✅ Spring Data JPA for database operations
✅ Secure password hashing with SHA-256
✅ H2 in-memory database usage
✅ React component-based development
✅ React Router for SPA routing
✅ Axios for API communication
✅ Material-UI for professional styling
✅ Two-tier microservices architecture
✅ API integration between frontend and multiple backends

## Troubleshooting

### Application won't start

1. Check Java version: `java -version` (should be 17+)
2. Check if ports 8081, 8082, 5173 are free
3. Check Maven is installed: `mvn -v`

### Transactions not showing up

1. Make sure System 2 is running first
2. Check browser console for API errors
3. Check System 2 logs for exceptions

### Login not working

1. Use exact credentials: `cust1/pass` or `admin/admin`
2. Check browser console for errors
3. Check if both Spring Boot apps are running

## Support

For issues or questions:

1. Check logs in each terminal
2. Use H2 console to inspect database state
3. Use browser DevTools to check network requests
4. Verify all three services are running on correct ports

---

**Version:** 1.0.0
**Last Updated:** November 29, 2025
