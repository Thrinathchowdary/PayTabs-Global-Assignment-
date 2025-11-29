# Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Terminal 1: Start System 2 (Core Bank)

```bash
cd banking-system-poc/system2-corebank
mvn clean install
mvn spring-boot:run
```

Wait for: `Initial card data seeded: 4123456789012345 with balance 1000.00`

### Terminal 2: Start System 1 (Gateway)

```bash
cd banking-system-poc/system1-gateway
mvn clean install
mvn spring-boot:run
```

Wait for: `Started GatewayApplication`

### Terminal 3: Start React UI

```bash
cd banking-system-poc/banking-ui
npm install
npm run dev
```

Wait for: `http://localhost:5173/`

## 📱 Open in Browser

Go to: **http://localhost:5173**

## 🔐 Login

**Customer View:**

- Username: `cust1`
- Password: `pass`

**Admin View:**

- Username: `admin`
- Password: `admin`

## 💳 Test Transaction

Use card `4123456789012345` with PIN `1234`

- Balance starts at $1000.00
- Try a Top-Up of $100
- Try a Withdrawal of $50

## 🔍 All Running?

| Service              | URL                   | Status |
| -------------------- | --------------------- | ------ |
| System 1 (Gateway)   | http://localhost:8081 | ✅     |
| System 2 (Core Bank) | http://localhost:8082 | ✅     |
| React UI             | http://localhost:5173 | ✅     |

## 📊 Admin Can See Everything

Login as admin and see ALL transactions from all customers in the system.

---

That's it! You now have a working banking system. 🎉
