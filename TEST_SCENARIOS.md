# Test Scenarios & Examples

## Scenario 1: Customer Top-Up (Happy Path)

### Steps:

1. Login as `cust1` / `pass`
2. Card number is pre-filled: `4123456789012345`
3. Enter PIN: `1234`
4. Enter Amount: `500`
5. Select Type: `Top-Up`
6. Click "Process Transaction"

### Expected Result:

- ✅ Success message: "Top-up successful!"
- ✅ Balance updates from $1000.00 to $1500.00
- ✅ Transaction appears in history with status "SUCCESS"

---

## Scenario 2: Customer Withdrawal (Sufficient Funds)

### Steps:

1. Login as `cust1` / `pass`
2. Card number: `4123456789012345`
3. Enter PIN: `1234`
4. Enter Amount: `300`
5. Select Type: `Withdraw`
6. Click "Process Transaction"

### Expected Result:

- ✅ Success message: "Withdrawal successful!"
- ✅ Balance decreases
- ✅ Transaction shows as "SUCCESS"

---

## Scenario 3: Wrong PIN (Failure Case)

### Steps:

1. Login as `cust1` / `pass`
2. Card number: `4123456789012345`
3. Enter PIN: `wrong` or `0000`
4. Enter Amount: `100`
5. Select Type: `Top-Up`
6. Click "Process Transaction"

### Expected Result:

- ❌ Error message: "Invalid PIN"
- ❌ Balance does NOT change
- ❌ Transaction logs as "FAILED" with reason "Invalid PIN"

---

## Scenario 4: Insufficient Balance

### Steps:

1. Login as `cust1` / `pass`
2. Card number: `4123456789012345`
3. Enter PIN: `1234`
4. Enter Amount: `2000` (more than $1000 balance)
5. Select Type: `Withdraw`
6. Click "Process Transaction"

### Expected Result:

- ❌ Error message: "Insufficient balance"
- ❌ Balance remains unchanged
- ❌ Transaction logs as "FAILED" with reason "Insufficient balance"

---

## Scenario 5: Invalid Card (Card Not Found)

### Steps:

1. Login as `cust1` / `pass`
2. Change card number to: `5123456789012345` (doesn't exist)
3. Enter PIN: `1234`
4. Enter Amount: `100`
5. Select Type: `Top-Up`
6. Click "Process Transaction"

### Expected Result:

- ❌ Error message: "Card not found" OR "Card range not supported"
- ❌ No transaction processed

---

## Scenario 6: Card Range Not Supported

### Using curl:

```bash
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{
    "cardNumber": "5123456789012345",
    "pin": "1234",
    "amount": 100,
    "type": "topup"
  }'
```

### Expected Result:

```json
{
  "success": false,
  "message": "Card range not supported. Only cards starting with '4' are accepted"
}
```

---

## Scenario 7: Admin Views All Transactions

### Steps:

1. Login as `admin` / `admin`
2. You'll see the Admin Dashboard
3. Table shows ALL transactions from the system
4. Each transaction shows: ID, Card Number, Type, Amount, Date/Time, Status, Reason

### Example Transactions Table:

| ID  | Card Number      | Type     | Amount | Date & Time         | Status  | Reason               |
| --- | ---------------- | -------- | ------ | ------------------- | ------- | -------------------- |
| 1   | 4123456789012345 | topup    | 100.00 | 2024-11-29 14:30:45 | SUCCESS | Top-up completed     |
| 2   | 4123456789012345 | withdraw | 50.00  | 2024-11-29 14:31:12 | SUCCESS | Withdrawal completed |
| 3   | 4123456789012345 | topup    | 200.00 | 2024-11-29 14:32:05 | FAILED  | Invalid PIN          |

### Expected Result:

- ✅ Can see transactions from all cards
- ✅ Can see successful AND failed transactions
- ✅ Can click "Refresh" to get latest transactions
- ✅ Cannot process transactions (read-only view)

---

## Scenario 8: Test with Postman

### Setup in Postman:

1. Create new POST request
2. URL: `http://localhost:8081/api/transaction`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):

```json
{
  "cardNumber": "4123456789012345",
  "pin": "1234",
  "amount": 75.5,
  "type": "topup"
}
```

### Expected Response:

```json
{
  "success": true,
  "message": "Top-up successful",
  "data": {
    "cardNumber": "4123456789012345",
    "balance": 1075.5,
    "customerName": "John Doe"
  }
}
```

---

## Scenario 9: Multiple Transactions in Sequence

### Instructions:

1. Login as customer
2. Perform 5-10 transactions in sequence (mix of topup and withdraw)
3. Login as admin
4. Verify all transactions appear in the admin view

### Expected Result:

- ✅ All transactions logged with timestamps
- ✅ Balance correctly updated after each transaction
- ✅ Admin can see complete audit trail

---

## Scenario 10: Concurrent Transactions (Advanced)

### Using curl in multiple terminals:

```bash
# Terminal 1
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{"cardNumber":"4123456789012345","pin":"1234","amount":100,"type":"topup"}'

# Terminal 2 (at same time)
curl -X POST http://localhost:8081/api/transaction \
  -H "Content-Type: application/json" \
  -d '{"cardNumber":"4123456789012345","pin":"1234","amount":50,"type":"withdraw"}'
```

### Expected Result:

- ✅ Both transactions process successfully
- ✅ Balance is correctly updated (order may vary, but state is consistent)
- ✅ Both transactions logged in database

---

## API Testing Checklist

- [ ] Top-up with valid card and PIN
- [ ] Withdraw with valid card and PIN
- [ ] Invalid PIN rejection
- [ ] Insufficient funds rejection
- [ ] Card not found error
- [ ] Card range validation (non-4 prefix rejected)
- [ ] Admin sees all transactions
- [ ] Customer sees only own transactions
- [ ] Successful transaction balance update
- [ ] Failed transaction doesn't affect balance
- [ ] PIN is never logged in responses
- [ ] Transaction timestamp is recorded
- [ ] Transaction reason/message is descriptive

---

## Database Check (H2 Console)

To inspect the database directly:

1. Go to: http://localhost:8082/h2-console
2. Connect with default settings (sa / no password)
3. Run SQL to verify:

```sql
-- Check all cards
SELECT * FROM CARD;

-- Check all transactions
SELECT * FROM TRANSACTION ORDER BY TIMESTAMP DESC;

-- Check transaction count
SELECT COUNT(*) as total_transactions FROM TRANSACTION;

-- Check transactions for specific card
SELECT * FROM TRANSACTION WHERE CARD_NUMBER = '4123456789012345' ORDER BY TIMESTAMP DESC;

-- Check successful vs failed
SELECT STATUS, COUNT(*) FROM TRANSACTION GROUP BY STATUS;
```

---

## Security Verification

### PIN Hash Verification:

- PIN "1234" should be stored as SHA-256 hash
- To verify in Java:

  ```java
  String pin = "1234";
  String expectedHash = DigestUtils.sha256Hex(pin);
  // Should match: "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f0dd27e06e46"
  ```

- Plain text PIN should NEVER appear in:
  - ✅ Database
  - ✅ Log files
  - ✅ API responses
  - ✅ Browser console
  - ✅ Network traffic (it's in POST body, but encrypted via HTTPS in production)

---

## Performance Notes

All operations should complete in < 500ms:

- Transaction processing: ~50-100ms
- Fetch card info: ~20-50ms
- Fetch transactions: ~30-80ms
- Fetch all transactions: ~50-150ms

If slower, check:

- Network latency
- Database load
- Browser extensions affecting requests
