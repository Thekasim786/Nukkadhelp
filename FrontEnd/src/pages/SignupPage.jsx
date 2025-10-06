import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";

function SignupPage() {
  const navigate = useNavigate();

  // UserType: false = consumer, true = provider
  const [userType, setUserType] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle user type change
  const handleUserTypeChange = (type) => {
    setUserType(type === "provider"); // true for provider, false for consumer
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setPasswordsMatch(false);
      return;
    }
    setPasswordsMatch(true);

    const { confirmPassword, ...dataToSend } = formData;

    const finalData = {
      ...dataToSend,
      UserType: userType, // Boolean
      isAdmin: false,
    };

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      const result = await res.json().catch(() => ({}));

      if (res.ok) {
        console.log("Signup success:", result);
        navigate("/login");
      } else {
        console.error("Signup failed:", result);
      }
    } catch (err) {
      console.error("Network error:", err);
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
            Create an Account
          </Typography>

          {/* User Type Selector */}
          <Grid container spacing={1} sx={{ mb: 3 }}>
            <Grid item xs={6}>
              <Button
                fullWidth
                variant={!userType ? "contained" : "outlined"}
                color="primary"
                onClick={() => handleUserTypeChange("consumer")}
              >
                Consumer
              </Button>
            </Grid>
            <Grid item xs={6}>
              <Button
                fullWidth
                variant={userType ? "contained" : "outlined"}
                color="primary"
                onClick={() => handleUserTypeChange("provider")}
              >
                Provider
              </Button>
            </Grid>
          </Grid>

          {/* Google Login */}
          <Box
            textAlign="center"
            sx={{ justifyContent: "center", display: "flex", mt: 2, mb: 2 }}
          >
            <GoogleLogin
              onSuccess={(credentialResponse) =>
                console.log("Google login:", credentialResponse)
              }
              onError={() => console.log("Google login failed")}
            />
          </Box>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              label="Username"
              name="username"
              fullWidth
              required
              margin="normal"
              size="small"
              value={formData.username}
              onChange={handleInputChange}
            />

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
              label="Phone Number"
              name="phone"
              type="tel"
              fullWidth
              required
              margin="normal"
              size="small"
              value={formData.phone}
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

            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              fullWidth
              required
              margin="normal"
              size="small"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              error={!passwordsMatch}
              helperText={!passwordsMatch && "Passwords do not match."}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              sx={{ mt: 3, mb: 2 }}
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <Typography variant="body2" textAlign="center">
            Already have an account? <Link to="/LoginPage">Sign In</Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default SignupPage;
