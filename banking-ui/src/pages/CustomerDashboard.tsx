import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { transactionService } from "../services/api";

interface CustomerDashboardProps {
  username: string;
  onLogout: () => void;
}

interface Transaction {
  id: number;
  cardNumber: string;
  type: string;
  amount: number;
  timestamp: string;
  status: string;
  reason: string;
}

interface CardInfo {
  cardNumber: string;
  balance: number;
  customerName: string;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  username,
  onLogout,
}) => {
  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState("4123456789012345");
  const [pin, setPin] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"withdraw" | "topup">("topup");
  const [cardInfo, setCardInfo] = useState<CardInfo | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    loadCardInfo();
    loadTransactions();
  }, []);

  const loadCardInfo = async () => {
    try {
      const response = await transactionService.getCard(cardNumber);
      if (response.data.success) {
        setCardInfo(response.data.data);
      }
    } catch (err) {
      console.error("Error loading card info:", err);
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await transactionService.getCardTransactions(cardNumber);
      if (response.data.success) {
        setTransactions(response.data.data || []);
      }
    } catch (err) {
      console.error("Error loading transactions:", err);
    }
  };

  const handleTransaction = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await transactionService.processTransaction(
        cardNumber,
        pin,
        parseFloat(amount),
        type
      );

      if (response.data.success) {
        setMessage(`${type === "topup" ? "Top-up" : "Withdrawal"} successful!`);
        setPin("");
        setAmount("");
        loadCardInfo();
        loadTransactions();
      } else {
        setError(response.data.message || "Transaction failed");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Error processing transaction");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <Container maxWidth="lg" sx={{ paddingY: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 3,
        }}
      >
        <Typography variant="h4" component="h1">
          Customer Dashboard
        </Typography>
        <Box>
          <Typography variant="body2" sx={{ marginBottom: 1 }}>
            Logged in as: <strong>{username}</strong>
          </Typography>
          <Button variant="outlined" color="error" onClick={handleLogout}>
            Logout
          </Button>
        </Box>
      </Box>

      {/* Card Balance Section */}
      <Card sx={{ marginBottom: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Card Information
          </Typography>
          {cardInfo ? (
            <Box>
              <Typography variant="body1" sx={{ marginBottom: 1 }}>
                Card Number: <strong>{cardInfo.cardNumber}</strong>
              </Typography>
              <Typography variant="body1" sx={{ marginBottom: 1 }}>
                Customer Name: <strong>{cardInfo.customerName}</strong>
              </Typography>
              <Typography variant="h5" sx={{ color: "green", marginTop: 2 }}>
                Balance: ${cardInfo.balance.toFixed(2)}
              </Typography>
            </Box>
          ) : (
            <CircularProgress />
          )}
        </CardContent>
      </Card>

      {/* Transaction Form */}
      <Card sx={{ marginBottom: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Perform Transaction
          </Typography>

          {message && (
            <Alert severity="success" sx={{ marginBottom: 2 }}>
              {message}
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ marginBottom: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleTransaction}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <TextField
                fullWidth
                label="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                disabled
              />
              <TextField
                fullWidth
                label="PIN"
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                required
              />
              <TextField
                fullWidth
                label="Amount"
                type="number"
                inputProps={{ step: "0.01", min: "0" }}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
              <FormControl fullWidth>
                <InputLabel>Transaction Type</InputLabel>
                <Select
                  value={type}
                  onChange={(e) =>
                    setType(e.target.value as "withdraw" | "topup")
                  }
                  label="Transaction Type"
                >
                  <MenuItem value="topup">Top-Up</MenuItem>
                  <MenuItem value="withdraw">Withdraw</MenuItem>
                </Select>
              </FormControl>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                disabled={loading}
              >
                {loading ? "Processing..." : "Process Transaction"}
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>

      {/* Transaction History */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Transaction History
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                  <TableCell>Date & Time</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Reason</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.length > 0 ? (
                  transactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell>
                        {new Date(tx.timestamp).toLocaleString()}
                      </TableCell>
                      <TableCell>{tx.type}</TableCell>
                      <TableCell align="right">
                        ${tx.amount.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <span
                          style={{
                            color: tx.status === "SUCCESS" ? "green" : "red",
                          }}
                        >
                          {tx.status}
                        </span>
                      </TableCell>
                      <TableCell>{tx.reason}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No transactions yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Container>
  );
};
