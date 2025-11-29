import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
} from "@mui/material";

interface LoginProps {
  onLogin: (username: string, role: "CUSTOMER" | "ADMIN") => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Hardcoded credentials for POC
    if (username === "cust1" && password === "pass") {
      onLogin(username, "CUSTOMER");
      navigate("/customer/dashboard");
    } else if (username === "admin" && password === "admin") {
      onLogin(username, "ADMIN");
      navigate("/admin/dashboard");
    } else {
      setError("Invalid username or password. Try cust1/pass or admin/admin");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          minHeight: "100vh",
          alignItems: "center",
        }}
      >
        <Paper elevation={3} sx={{ padding: 4, width: "100%" }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ marginBottom: 3, textAlign: "center" }}
          >
            Banking System POC
          </Typography>

          {error && (
            <Alert severity="error" sx={{ marginBottom: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
            />

            <Box sx={{ marginTop: 3, marginBottom: 2 }}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                type="submit"
              >
                Login
              </Button>
            </Box>
          </form>

          <Paper
            elevation={0}
            sx={{ backgroundColor: "#f5f5f5", padding: 2, marginTop: 2 }}
          >
            <Typography variant="subtitle2" sx={{ marginBottom: 1 }}>
              Demo Credentials:
            </Typography>
            <Typography variant="body2">
              Customer: <strong>cust1</strong> / <strong>pass</strong>
            </Typography>
            <Typography variant="body2">
              Admin: <strong>admin</strong> / <strong>admin</strong>
            </Typography>
          </Paper>
        </Paper>
      </Box>
    </Container>
  );
};
