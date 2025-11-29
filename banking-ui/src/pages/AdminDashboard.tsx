import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  Card,
  CardContent,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import { transactionService } from "../services/api";

interface AdminDashboardProps {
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

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  username,
  onLogout,
}) => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAllTransactions();
  }, []);

  const loadAllTransactions = async () => {
    setLoading(true);
    try {
      const response = await transactionService.getAllTransactions();
      if (response.data.success) {
        setTransactions(response.data.data || []);
      }
    } catch (err) {
      console.error("Error loading transactions:", err);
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
          Admin Dashboard - All Transactions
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

      <Card>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 2,
            }}
          >
            <Typography variant="h6">
              All System Transactions ({transactions.length})
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={loadAllTransactions}
              disabled={loading}
            >
              {loading ? "Refreshing..." : "Refresh"}
            </Button>
          </Box>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", padding: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                    <TableCell>Transaction ID</TableCell>
                    <TableCell>Card Number</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell>Date & Time</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Reason</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.length > 0 ? (
                    transactions.map((tx) => (
                      <TableRow key={tx.id}>
                        <TableCell>{tx.id}</TableCell>
                        <TableCell>{tx.cardNumber}</TableCell>
                        <TableCell>{tx.type}</TableCell>
                        <TableCell align="right">
                          ${tx.amount.toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {new Date(tx.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <span
                            style={{
                              color: tx.status === "SUCCESS" ? "green" : "red",
                              fontWeight: "bold",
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
                      <TableCell colSpan={7} align="center">
                        No transactions yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Container>
  );
};
