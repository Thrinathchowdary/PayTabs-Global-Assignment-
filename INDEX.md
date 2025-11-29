# 📚 Documentation Index

## Getting Started

Start here based on your needs:

### 🏃 I Want to Run It Immediately

→ **[QUICKSTART.md](QUICKSTART.md)** (5 minutes)

- Bare minimum to get everything running
- Copy-paste terminal commands
- Open browser and test

### 📖 I Want Complete Setup Instructions

→ **[README.md](README.md)** (20 minutes)

- Detailed prerequisites
- Step-by-step installation
- API examples
- Troubleshooting

### 🧪 I Want to Test Everything

→ **[TEST_SCENARIOS.md](TEST_SCENARIOS.md)** (30 minutes)

- 10 different test scenarios
- Expected results for each
- Happy paths and error cases
- Postman examples
- curl examples

### 🏛️ I Want to Understand the Architecture

→ **[ARCHITECTURE.md](ARCHITECTURE.md)** (15 minutes)

- System diagrams
- Data flow visualizations
- Technology stack
- Design patterns
- Performance characteristics

### 🔌 I Want API Documentation

→ **[API_REFERENCE.md](API_REFERENCE.md)** (20 minutes)

- All endpoints documented
- Request/response examples
- Error codes
- Data types
- Security notes

### ✅ I Want to See What's Included

→ **[DELIVERABLES.md](DELIVERABLES.md)** (10 minutes)

- Complete checklist
- Verification checklist
- Project statistics
- Success criteria

### 📊 I Want a Quick Overview

→ **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** (10 minutes)

- Project structure
- Feature checklist
- Quick start
- Troubleshooting

---

## 📂 Directory Structure

```
banking-system-poc/
├── 📚 Documentation (Start Here!)
│   ├── README.md                 ← Complete guide
│   ├── QUICKSTART.md            ← 5-minute setup
│   ├── TEST_SCENARIOS.md        ← 10 test cases
│   ├── ARCHITECTURE.md          ← System design
│   ├── API_REFERENCE.md         ← API docs
│   ├── PROJECT_SUMMARY.md       ← Overview
│   ├── DELIVERABLES.md          ← Checklist
│   └── INDEX.md                 ← This file
│
├── 🔧 System 1 - Gateway (Port 8081)
│   └── system1-gateway/
│       ├── pom.xml
│       └── src/main/java/com/bank/poc/gateway/
│           ├── GatewayApplication.java
│           ├── controller/
│           │   └── TransactionController.java
│           └── dto/
│               ├── TransactionRequest.java
│               └── Response.java
│
├── 🏦 System 2 - Core Bank (Port 8082)
│   └── system2-corebank/
│       ├── pom.xml
│       └── src/main/java/com/bank/poc/core/
│           ├── CoreBankApplication.java
│           ├── entity/
│           │   ├── Card.java
│           │   └── Transaction.java
│           ├── repository/
│           │   ├── CardRepository.java
│           │   └── TransactionRepository.java
│           ├── controller/
│           │   └── ProcessingController.java
│           ├── service/
│           │   └── CardService.java
│           └── dto/
│               ├── TransactionRequest.java
│               ├── Response.java
│               └── CardDTO.java
│
└── 💻 React Frontend (Port 5173)
    └── banking-ui/
        ├── package.json
        ├── vite.config.ts
        ├── index.html
        └── src/
            ├── App.tsx
            ├── main.tsx
            ├── components/
            │   └── Login.tsx
            ├── pages/
            │   ├── CustomerDashboard.tsx
            │   └── AdminDashboard.tsx
            └── services/
                └── api.ts
```

---

## 🎯 Quick Navigation by Task

### Task: "I want to get this running"

1. Read [QUICKSTART.md](QUICKSTART.md)
2. Run the 3 commands
3. Open http://localhost:5173
4. Login with: `cust1` / `pass`

### Task: "I want to test the API"

1. Read [API_REFERENCE.md](API_REFERENCE.md)
2. See the curl examples
3. Run: `curl -X POST http://localhost:8081/api/transaction ...`

### Task: "I want to understand the system"

1. Read [ARCHITECTURE.md](ARCHITECTURE.md) (diagrams)
2. Read [API_REFERENCE.md](API_REFERENCE.md) (endpoints)
3. Read [README.md](README.md) (complete guide)

### Task: "I want to test everything"

1. Start all 3 services
2. Read [TEST_SCENARIOS.md](TEST_SCENARIOS.md)
3. Follow each test scenario
4. Verify results match expectations

### Task: "I found an error"

1. Check [README.md](README.md) Troubleshooting section
2. Check [TEST_SCENARIOS.md](TEST_SCENARIOS.md) for error cases
3. Check logs in each terminal

### Task: "I want to extend this system"

1. Understand current architecture: [ARCHITECTURE.md](ARCHITECTURE.md)
2. Review API structure: [API_REFERENCE.md](API_REFERENCE.md)
3. Look at code in respective directories
4. Modification examples in documentation

---

## 🔐 Default Credentials

| Role     | Username | Password |
| -------- | -------- | -------- |
| Customer | `cust1`  | `pass`   |
| Admin    | `admin`  | `admin`  |

**Test Card:** `4123456789012345` | **PIN:** `1234` | **Balance:** $1000

---

## 🚀 Service Ports

| Service               | URL                              | Purpose                 |
| --------------------- | -------------------------------- | ----------------------- |
| System 1 (Gateway)    | http://localhost:8081            | Transaction entry point |
| System 2 (Core Bank)  | http://localhost:8082            | Card processing & DB    |
| System 2 (H2 Console) | http://localhost:8082/h2-console | Database viewer         |
| React Frontend        | http://localhost:5173            | Web interface           |

---

## 📞 Documentation by Component

### System 1 - Gateway (Port 8081)

- **Purpose:** API Gateway, card validation, request routing
- **Key File:** [TransactionController.java](system1-gateway/src/main/java/com/bank/poc/gateway/controller/TransactionController.java)
- **Documentation:** See [API_REFERENCE.md](API_REFERENCE.md) - System 1 section
- **Details:** See [ARCHITECTURE.md](ARCHITECTURE.md) - System 1 section

### System 2 - Core Bank (Port 8082)

- **Purpose:** Transaction processing, PIN validation, database
- **Key Files:**
  - [ProcessingController.java](system2-corebank/src/main/java/com/bank/poc/core/controller/ProcessingController.java) - Endpoints
  - [CardService.java](system2-corebank/src/main/java/com/bank/poc/core/service/CardService.java) - PIN hashing
  - [CoreBankApplication.java](system2-corebank/src/main/java/com/bank/poc/core/CoreBankApplication.java) - Data seeding
- **Documentation:** See [API_REFERENCE.md](API_REFERENCE.md) - System 2 section
- **Details:** See [ARCHITECTURE.md](ARCHITECTURE.md) - System 2 section

### React Frontend (Port 5173)

- **Purpose:** Web interface for customers and admins
- **Key Files:**
  - [Login.tsx](banking-ui/src/components/Login.tsx) - Authentication UI
  - [CustomerDashboard.tsx](banking-ui/src/pages/CustomerDashboard.tsx) - Customer interface
  - [AdminDashboard.tsx](banking-ui/src/pages/AdminDashboard.tsx) - Admin interface
  - [api.ts](banking-ui/src/services/api.ts) - API integration
- **Documentation:** See [ARCHITECTURE.md](ARCHITECTURE.md) - Frontend section

---

## 🧪 Testing Guide

### Unit Testing

See [TEST_SCENARIOS.md](TEST_SCENARIOS.md) for:

- Happy path scenarios
- Error scenarios
- Edge cases
- Expected results

### Integration Testing

Run all 3 services and:

1. Perform a transaction through the UI
2. Verify it appears in database
3. Verify admin can see it
4. Check transaction audit trail

### API Testing

See [API_REFERENCE.md](API_REFERENCE.md) for:

- curl examples
- JavaScript fetch examples
- Postman setup
- Expected responses

### Performance Testing

See [ARCHITECTURE.md](ARCHITECTURE.md) for:

- Response time expectations
- Recommended limits
- Load testing notes

---

## 🔒 Security Information

For security implementation details, see:

- [README.md](README.md) - Security Features section
- [ARCHITECTURE.md](ARCHITECTURE.md) - PIN Security Model
- [API_REFERENCE.md](API_REFERENCE.md) - Security Notes

Key Security Features:

- ✅ SHA-256 PIN hashing
- ✅ No plain-text PIN storage
- ✅ Role-based access control
- ✅ Transaction audit logging
- ✅ Card range validation

---

## 📊 Project Information

- **Status:** ✅ Complete and ready to run
- **Version:** 1.0.0
- **Java Version:** 17+
- **Node Version:** 18+
- **Spring Boot:** 3.3.4
- **React:** 18.3.1

For complete project information, see [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## 💡 Pro Tips

1. **Start System 2 First** - Gateway depends on it
2. **Check Port Availability** - Verify ports 8081, 8082, 5173 are free
3. **Use H2 Console** - http://localhost:8082/h2-console for database inspection
4. **Read Logs** - Check terminal output for any errors
5. **Test Incrementally** - Start with simple transactions before complex ones

---

## 🎓 Learning Resources

This project teaches:

- Spring Boot REST API development
- Spring Data JPA for ORM
- React with Hooks and Router
- TypeScript basics
- Secure password hashing
- Microservices architecture
- API integration patterns

See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Learning Outcomes section for details

---

## 🆘 Need Help?

1. **Setup Issues:** Check [README.md](README.md) Troubleshooting
2. **Test Questions:** See [TEST_SCENARIOS.md](TEST_SCENARIOS.md)
3. **API Issues:** See [API_REFERENCE.md](API_REFERENCE.md)
4. **Architecture Questions:** See [ARCHITECTURE.md](ARCHITECTURE.md)
5. **General Questions:** See [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

## ✅ Before You Start

Make sure you have:

- [ ] JDK 17+ installed
- [ ] Maven 3.6+ installed
- [ ] Node.js 18+ and npm installed
- [ ] Ports 8081, 8082, 5173 available
- [ ] Read [QUICKSTART.md](QUICKSTART.md)

---

## 📋 Document Versions

| Document           | Type       | Read Time | Updates   |
| ------------------ | ---------- | --------- | --------- |
| README.md          | Guide      | 20 min    | Complete  |
| QUICKSTART.md      | Setup      | 5 min     | Complete  |
| TEST_SCENARIOS.md  | Testing    | 30 min    | Complete  |
| ARCHITECTURE.md    | Design     | 15 min    | Complete  |
| API_REFERENCE.md   | Reference  | 20 min    | Complete  |
| PROJECT_SUMMARY.md | Overview   | 10 min    | Complete  |
| DELIVERABLES.md    | Checklist  | 10 min    | Complete  |
| INDEX.md           | Navigation | 5 min     | This file |

---

**Last Updated:** November 29, 2025  
**Project Status:** ✅ READY TO RUN

👉 **Start with [QUICKSTART.md](QUICKSTART.md) for immediate setup!**
