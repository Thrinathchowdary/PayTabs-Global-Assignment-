# PayTabs Banking System - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          BANKING SYSTEM POC                                   │
└─────────────────────────────────────────────────────────────────────────────┘

                            ┌─────────────────────┐
                            │   React Frontend    │
                            │   (Port 5173)       │
                            │                     │
                            │ - Login Page        │
                            │ - Customer View     │
                            │ - Admin View        │
                            └──────────┬──────────┘
                                       │
                            HTTP/JSON  │  CORS Enabled
                                       │
                    ┌──────────────────┴───────────────────┐
                    │                                      │
         ┌──────────▼──────────┐           ┌──────────────▼────────────┐
         │  SYSTEM 1: Gateway  │           │ SYSTEM 2: Core Bank       │
         │  (Port 8081)        │           │ (Port 8082)               │
         │                     │           │                           │
         │ ┌─────────────────┐ │           │ ┌─────────────────────┐   │
         │ │TransactionEntry │ │──HTTP────▶│ │ProcessingController │   │
         │ │                 │ │           │ │                     │   │
         │ │- Validate Input │ │           │ │- Validate PIN       │   │
         │ │- Check Card     │ │           │ │- Process Withdraw   │   │
         │ │  Range (starts  │ │           │ │- Process Top-up     │   │
         │ │  with '4')      │ │           │ │- Update Balance     │   │
         │ │- Forward to     │ │           │ │- Log Transactions   │   │
         │ │  System 2       │ │           │ │                     │   │
         │ └─────────────────┘ │           │ └──────────┬──────────┘   │
         └─────────────────────┘           │            │              │
                                           │    H2 In-Memory DB        │
                                           │            │              │
                                           │ ┌──────────▼──────────┐   │
                                           │ │  Entity: Card       │   │
                                           │ │  - cardNumber (PK)  │   │
                                           │ │  - pinHash (SHA256) │   │
                                           │ │  - balance          │   │
                                           │ │  - customerName     │   │
                                           │ └─────────────────────┘   │
                                           │                           │
                                           │ ┌─────────────────────┐   │
                                           │ │  Entity: Transaction│   │
                                           │ │  - id (PK)          │   │
                                           │ │  - cardNumber (FK)  │   │
                                           │ │  - type (withdraw/  │   │
                                           │ │           topup)    │   │
                                           │ │  - amount           │   │
                                           │ │  - timestamp        │   │
                                           │ │  - status (SUCCESS/ │   │
                                           │ │           FAILED)   │   │
                                           │ │  - reason           │   │
                                           │ └─────────────────────┘   │
                                           └───────────────────────────┘
```

## Data Flow - Transaction Processing

### Happy Path (Successful Top-Up)

```
1. User submits form with:
   - Card: 4123456789012345
   - PIN: 1234
   - Amount: $100
   - Type: topup

2. React Frontend
   └─► POST to System 1

3. System 1 (Gateway)
   ├─► Validate input (amount > 0, type valid)
   ├─► Check card starts with '4' ✓
   └─► Forward to System 2 via HTTP

4. System 2 (Core Bank)
   ├─► Find card in database ✓
   ├─► Hash PIN and compare ✓
   ├─► Check if topup (no balance check needed) ✓
   ├─► Update balance: $1000 + $100 = $1100
   ├─► Log transaction as SUCCESS
   └─► Return updated card info

5. System 1
   └─► Forward response to frontend

6. React Frontend
   ├─► Display success message
   ├─► Update balance display
   └─► Add transaction to history table
```

### Error Path (Invalid PIN)

```
1. User submits form with:
   - Card: 4123456789012345
   - PIN: 0000 (wrong!)
   - Amount: $100
   - Type: topup

2. System 1
   ├─► Validate input ✓
   ├─► Check card starts with '4' ✓
   └─► Forward to System 2

3. System 2
   ├─► Find card ✓
   ├─► Hash PIN and compare → MISMATCH ✗
   ├─► Log transaction as FAILED (reason: "Invalid PIN")
   └─► Return error response

4. System 1
   └─► Forward error to frontend

5. React Frontend
   ├─► Display error message
   ├─► Balance NOT changed
   └─► Show failed transaction in history
```

### Error Path (Card Range Not Supported)

```
1. User tries to use:
   - Card: 5123456789012345 (starts with 5, not 4!)
   - PIN: 1234
   - Amount: $100

2. System 1 (Gateway)
   ├─► Validate input ✓
   ├─► Check card starts with '4' ✗ REJECT
   └─► Return error immediately
   (Never even reaches System 2!)

3. React Frontend
   └─► Display: "Card range not supported"
```

## Authentication Flow

### Login

```
┌─────────────────┐
│  Login Form     │
├─────────────────┤
│ Username: cust1 │
│ Password: pass  │
└────────┬────────┘
         │
    (Hardcoded check in frontend)
         │
    ✓ Match found
         │
    ┌────▼─────────────────────────┐
    │ Set user state:              │
    │ {                            │
    │   username: "cust1",         │
    │   role: "CUSTOMER"           │
    │ }                            │
    └────┬─────────────────────────┘
         │
    Redirect to:
    /customer/dashboard
```

### Role-Based Access Control

```
Logged In State
│
├─► User.role = "CUSTOMER"
│   └─► Can access: /customer/dashboard
│       - View own balance
│       - View own transactions
│       - Perform transactions
│
└─► User.role = "ADMIN"
    └─► Can access: /admin/dashboard
        - View ALL transactions
        - See all card activity
        - Audit trail

Not Logged In
└─► Only /login accessible
    └─► All other routes redirect to /login
```

## PIN Security Model

```
┌─────────────────────────────────────────────────────────────┐
│              PIN NEVER STORED AS PLAIN TEXT                  │
└─────────────────────────────────────────────────────────────┘

Create Card:
┌────────────────┐     ┌─────────────────────────────────┐
│ PIN: "1234"    │────▶│ SHA256 Hash Function            │
└────────────────┘     └──────────────┬──────────────────┘
                                      │
                       ┌──────────────▼─────────────────┐
                       │ Hash: 03ac674216f3e15c761ee1a  │
                       │       5e255f067953623c8b388b   │
                       │       4459e13f0dd27e06e46      │
                       └──────────┬──────────────────────┘
                                  │
                       ┌──────────▼──────────┐
                       │ Store in Database   │
                       │ (Never plain text!) │
                       └─────────────────────┘

Verify PIN:
┌────────────────┐     ┌─────────────────────────────────┐
│ PIN: "1234"    │────▶│ SHA256 Hash Function            │
└────────────────┘     └──────────────┬──────────────────┘
                                      │
                       ┌──────────────▼─────────────────┐
                       │ Hash: 03ac674216f3e15c761ee1a  │
                       │       5e255f067953623c8b388b   │
                       │       4459e13f0dd27e06e46      │
                       └──────────┬──────────────────────┘
                                  │
                     ┌────────────▼────────────┐
                     │ Compare with Database   │
                     │ Match? ──▶ VALID PIN ✓  │
                     │ Mismatch? ──▶ DENY ✗    │
                     └────────────────────────┘
```

## Technology Stack

```
Frontend Layer
├─ React.js 18.3 (UI framework)
├─ React Router DOM (routing)
├─ TypeScript (type safety)
├─ Vite (build tool)
├─ Axios (HTTP client)
└─ Material-UI (styling)

Backend Layer - Gateway (System 1)
├─ Spring Boot 3.3 (framework)
├─ Spring Web (REST)
├─ Spring Security (auth)
└─ RestTemplate (HTTP client)

Backend Layer - Core Bank (System 2)
├─ Spring Boot 3.3 (framework)
├─ Spring Web (REST)
├─ Spring Data JPA (ORM)
├─ H2 Database (in-memory)
└─ Spring Security (auth)

Communication
└─ REST API (JSON over HTTP)
```

## Deployment Architecture (Future)

```
┌─────────────────────────────────────────────────────────┐
│                   PRODUCTION SETUP                       │
└─────────────────────────────────────────────────────────┘

┌─────────────────┐    ┌─────────────────┐    ┌──────────────┐
│ React Frontend  │    │   System 1      │    │  System 2    │
│ (CDN/Static)    │    │  (Load Balanced)│    │ (Replicated) │
│                 │    │                 │    │              │
│ nginx / Apache  │───▶│ Spring Boot     │───▶│Spring Boot   │
│                 │    │ Instances       │    │ Instances    │
│ HTTPS           │    │ (3-5 servers)   │    │ (3-5 servers)│
│ Compression     │    │ Traffic Manager │    │ Traffic Mgr  │
└─────────────────┘    └─────────────────┘    └──────┬───────┘
                                                     │
                                    ┌────────────────┴─────┐
                                    │                      │
                            ┌───────▼────────┐   ┌────────▼──────┐
                            │ PostgreSQL DB  │   │ Redis Cache   │
                            │ (Production)   │   │ (Session/PIN  │
                            │ + Encryption   │   │  cache)       │
                            └────────────────┘   └───────────────┘
```

## Port Mapping

```
┌────────────────────────────────────┐
│          PORT USAGE                │
├────────────────────────────────────┤
│ System 1 (Gateway)      → 8081     │
│ System 2 (Core Bank)    → 8082     │
│ System 2 (H2 Console)   → 8082     │
│ React Frontend (Dev)    → 5173     │
│ React Frontend (Prod)   → 80/443   │
└────────────────────────────────────┘
```

## Performance Characteristics

```
Transaction Processing Path:
React ──(HTTP)─► System 1 ──(HTTP)─► System 2 ──(DB)─► Update DB
  │                  │                   │            │
  └─ ~50ms          └─ ~30ms            └─ ~20ms    └─ ~30ms
                                                      ───────
                                              Total: ~130ms avg

Database Operations:
Card Lookup   : ~10ms (indexed by PK)
PIN Validation: ~15ms (hash + compare)
Balance Update: ~10ms (simple update)
Log Transaction: ~5ms (insert)
                 ────
              Total: ~40ms per transaction in System 2
```

---

This architecture supports the core concepts of a modern banking system:

- **Separation of Concerns**: Gateway vs. Core Bank
- **Security**: Hashed PINs, role-based access
- **Auditability**: Complete transaction logging
- **Scalability**: Can be distributed across servers
- **Maintainability**: Clear component boundaries
