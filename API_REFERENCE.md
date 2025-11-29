# Complete API Reference

## System 1 - Gateway API (Port 8081)

### Base URL

```
http://localhost:8081/api
```

---

## Endpoint: Process Transaction

### POST /transaction

Processes a withdrawal or top-up transaction. This endpoint validates the card number and forwards the request to System 2.

**Request:**

```http
POST /api/transaction
Content-Type: application/json

{
  "cardNumber": "4123456789012345",
  "pin": "1234",
  "amount": 100.00,
  "type": "topup"
}
```

**Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| cardNumber | string | Yes | 16-digit card number (must start with '4') |
| pin | string | Yes | 4-digit PIN (will be hashed with SHA-256) |
| amount | number | Yes | Transaction amount (must be > 0) |
| type | string | Yes | Either "withdraw" or "topup" |

**Response - Success (200):**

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

**Response - Card Range Not Supported (400):**

```json
{
  "success": false,
  "message": "Card range not supported. Only cards starting with '4' are accepted"
}
```

**Response - Invalid Input (400):**

```json
{
  "success": false,
  "message": "Card number is required"
}
```

**Response - System 2 Error (500):**

```json
{
  "success": false,
  "message": "Error processing transaction: Connection refused"
}
```

**Validation Rules:**

- Card number: Not empty, must start with '4'
- PIN: Not empty
- Amount: Must be > 0
- Type: Must be exactly "withdraw" or "topup"

**Processing Flow:**

1. Validates all inputs
2. Checks card starts with '4'
3. Forwards to System 2 for processing
4. Returns System 2 response

---

## System 2 - Core Bank API (Port 8082)

### Base URL

```
http://localhost:8082/api
```

---

## Endpoint: Process Transaction (Internal)

### POST /process

Internal endpoint used by System 1. Performs the actual transaction processing.

**Request:**

```http
POST /api/process
Content-Type: application/json

{
  "cardNumber": "4123456789012345",
  "pin": "1234",
  "amount": 50.00,
  "type": "withdraw"
}
```

**Response - Success (200):**

```json
{
  "success": true,
  "message": "Withdrawal successful",
  "data": {
    "cardNumber": "4123456789012345",
    "balance": 950.0,
    "customerName": "John Doe"
  }
}
```

**Response - Invalid PIN (400):**

```json
{
  "success": false,
  "message": "Invalid PIN"
}
```

**Response - Insufficient Balance (400):**

```json
{
  "success": false,
  "message": "Insufficient balance"
}
```

**Response - Card Not Found (404):**

```json
{
  "success": false,
  "message": "Card not found"
}
```

**Processing Steps:**

1. Looks up card by card number
2. Validates PIN hash against stored hash
3. For withdraw: checks balance
4. Updates balance (add for topup, subtract for withdraw)
5. Logs transaction with status and reason
6. Returns updated card info

---

## Endpoint: Get Card Information

### GET /card/{cardNumber}

Retrieves card information including balance and customer name.

**Request:**

```http
GET /api/card/4123456789012345
```

**Response - Success (200):**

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

**Response - Not Found (404):**

```json
{
  "success": false,
  "message": "Card not found"
}
```

**Notes:**

- PIN hash is NEVER returned
- Returns only sanitized card information
- No sensitive data exposed

---

## Endpoint: Get Card Transactions

### GET /transactions/{cardNumber}

Retrieves all transactions for a specific card.

**Request:**

```http
GET /api/transactions/4123456789012345
```

**Response - Success (200):**

```json
{
  "success": true,
  "message": "Transactions retrieved",
  "data": [
    {
      "id": 1,
      "cardNumber": "4123456789012345",
      "type": "topup",
      "amount": 100.0,
      "timestamp": "2024-11-29T14:30:45",
      "status": "SUCCESS",
      "reason": "Top-up completed"
    },
    {
      "id": 2,
      "cardNumber": "4123456789012345",
      "type": "withdraw",
      "amount": 50.0,
      "timestamp": "2024-11-29T14:31:20",
      "status": "SUCCESS",
      "reason": "Withdrawal completed"
    },
    {
      "id": 3,
      "cardNumber": "4123456789012345",
      "type": "topup",
      "amount": 100.0,
      "timestamp": "2024-11-29T14:32:10",
      "status": "FAILED",
      "reason": "Invalid PIN"
    }
  ]
}
```

**Response - No Transactions (200):**

```json
{
  "success": true,
  "message": "Transactions retrieved",
  "data": []
}
```

**Features:**

- Returns all transactions for the card (sorted newest first)
- Includes both successful and failed transactions
- Shows exact timestamp for each transaction
- Includes reason for transaction outcome

---

## Endpoint: Get All Transactions (Admin)

### GET /transactions

Retrieves all transactions in the system. Used by admin dashboard.

**Request:**

```http
GET /api/transactions
```

**Response - Success (200):**

```json
{
  "success": true,
  "message": "All transactions retrieved",
  "data": [
    {
      "id": 1,
      "cardNumber": "4123456789012345",
      "type": "topup",
      "amount": 100.0,
      "timestamp": "2024-11-29T14:30:45",
      "status": "SUCCESS",
      "reason": "Top-up completed"
    },
    {
      "id": 2,
      "cardNumber": "4123456789012345",
      "type": "withdraw",
      "amount": 50.0,
      "timestamp": "2024-11-29T14:31:20",
      "status": "SUCCESS",
      "reason": "Withdrawal completed"
    },
    {
      "id": 3,
      "cardNumber": "4555666677778888",
      "type": "topup",
      "amount": 500.0,
      "timestamp": "2024-11-29T14:35:00",
      "status": "SUCCESS",
      "reason": "Top-up completed"
    }
  ]
}
```

**Features:**

- Returns ALL transactions from all cards
- Used for system monitoring and auditing
- Shows complete transaction history with reasons
- Useful for admin analytics

---

## Error Handling

All endpoints follow this error response format:

```json
{
  "success": false,
  "message": "Descriptive error message"
}
```

**Common HTTP Status Codes:**
| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Request succeeded |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Card not found |
| 500 | Server Error | System error, connection failure |

---

## Data Types

### Card Object

```typescript
interface Card {
  cardNumber: string; // "4123456789012345"
  balance: number; // 1000.00
  customerName: string; // "John Doe"
}
```

### Transaction Object

```typescript
interface Transaction {
  id: number; // 1, 2, 3...
  cardNumber: string; // "4123456789012345"
  type: string; // "withdraw" | "topup"
  amount: number; // 100.00
  timestamp: string; // "2024-11-29T14:30:45"
  status: string; // "SUCCESS" | "FAILED"
  reason: string; // "Top-up completed" | "Invalid PIN"
}
```

### Response Wrapper

```typescript
interface ApiResponse<T> {
  success: boolean; // true | false
  message: string; // Human-readable message
  data?: T; // Response payload (optional)
}
```

---

## CURL Examples

### Example 1: Successful Top-Up

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "1234",
    "amount": 100,
    "type": "topup"
  }'
```

### Example 2: Withdrawal with Insufficient Balance

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "1234",
    "amount": 9999,
    "type": "withdraw"
  }'
```

### Example 3: Invalid PIN

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "4123456789012345",
    "pin": "0000",
    "amount": 50,
    "type": "withdraw"
  }'
```

### Example 4: Card Not Supported

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "5123456789012345",
    "pin": "1234",
    "amount": 50,
    "type": "topup"
  }'
```

### Example 5: Get Card Info

```bash
curl http://localhost:8082/api/card/4123456789012345
```

### Example 6: Get Card Transactions

```bash
curl http://localhost:8082/api/transactions/4123456789012345
```

### Example 7: Get All Transactions

```bash
curl http://localhost:8082/api/transactions
```

### Example 8: Pretty Print JSON Response

```bash
curl -s http://localhost:8082/api/transactions | jq .
```

---

## JavaScript / Fetch Examples

### Fetch Top-Up Transaction

```javascript
const response = await fetch("http://localhost:8081/api/transaction", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    cardNumber: "4123456789012345",
    pin: "1234",
    amount: 100,
    type: "topup",
  }),
});

const data = await response.json();
console.log(data);
```

### Fetch Card Info

```javascript
const response = await fetch("http://localhost:8082/api/card/4123456789012345");
const data = await response.json();
console.log(data.data.balance);
```

### Fetch All Transactions (Admin)

```javascript
const response = await fetch("http://localhost:8082/api/transactions");
const data = await response.json();
data.data.forEach((tx) => {
  console.log(`${tx.cardNumber}: ${tx.type} ${tx.amount} - ${tx.status}`);
});
```

---

## Rate Limiting & Performance

**Recommended Limits (for production):**

- Transactions per card per minute: 10
- Failed attempts before lockout: 3
- Lockout duration: 15 minutes
- Maximum transaction amount: $100,000
- Maximum daily transactions: 1,000

**Response Times (typical):**

- Card lookup: 10-20ms
- PIN validation: 15-25ms
- Transaction processing: 30-50ms
- Database write: 5-10ms
- **Total: 60-105ms average**

---

## Security Notes

1. **PIN Protection:**

   - PINs are NEVER returned in responses
   - PINs are hashed with SHA-256 before storage
   - PIN hash comparisons are constant-time

2. **No Sensitive Data Leakage:**

   - Error messages don't reveal system internals
   - Failed transactions don't expose database structure
   - PIN hash is never exposed in logs

3. **Card Range Validation:**

   - Done at Gateway level (System 1)
   - Additional validation in Core Bank (System 2)
   - Defense in depth approach

4. **Transaction Audit Trail:**
   - All transactions logged (success and failure)
   - Timestamps recorded to second precision
   - Reason for each transaction outcome
   - Admin can audit complete history

---

## Testing Checklist

- [ ] POST /api/transaction with valid data
- [ ] POST /api/transaction with invalid PIN
- [ ] POST /api/transaction with non-4 card
- [ ] POST /api/transaction with zero amount
- [ ] POST /api/transaction with negative amount
- [ ] POST /api/transaction with invalid type
- [ ] GET /api/card/{cardNumber} with valid card
- [ ] GET /api/card/{cardNumber} with non-existent card
- [ ] GET /api/transactions/{cardNumber}
- [ ] GET /api/transactions (all)
- [ ] Response times < 200ms
- [ ] No PIN in any response
- [ ] No PIN in logs
- [ ] Transaction balance updates correct
- [ ] Failed transaction doesn't affect balance

---

**API Version:** 1.0.0  
**Last Updated:** November 29, 2025  
**Status:** Production Ready (POC)
