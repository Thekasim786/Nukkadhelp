import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

function LoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json().catch(() => ({}));

      if (res.ok) {
        console.log("Login success:", result);

        // Save token if returned
        if (result.token) {
          localStorage.setItem("token", result.token);
        }

        // Conditional redirect based on UserType
        if (result.UserType === false) {
          navigate("/dashboard"); // consumer
        } else if (result.UserType === true) {
          navigate("/providerdashboard"); // provider
        } else {
          // fallback
          navigate("/dashboard");
        }
      } else {
        console.error("Login failed:", result);
        setError(result.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Network error:", err);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(45deg, #e3f2fd 30%, #bbdefb 90%)",
        py: 4,
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            textAlign="center"
            sx={{ fontWeight: "bold", color: "primary.dark" }}
          >
            Login
          </Typography>

          {/* Google OAuth */}
          <Box
            textAlign="center"
            sx={{ justifyContent: "center", display: "flex", mt: 2, mb: 3 }}
          >
            <GoogleLogin
              onSuccess={(credentialResponse) =>
                console.log("Google login success:", credentialResponse)
              }
              onError={() => console.log("Google login failed")}
            />
          </Box>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              required
              margin="normal"
              size="small"
              value={formData.email}
              onChange={handleInputChange}
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              fullWidth
              required
              margin="normal"
              size="small"
              value={formData.password}
              onChange={handleInputChange}
            />

            {error && (
              <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <Typography variant="body2" textAlign="center">
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default LoginPage;
