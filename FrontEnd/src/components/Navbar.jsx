import React from "react";
import { AppBar, Toolbar, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";
import mainLogo from "../assets/mainLogo.png";

function Navbar() {
  return (
    <AppBar position="static" sx={{ boxShadow: "none", width: "100%" }}>
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
          minHeight: "56px !important", // 👈 slightly taller than 48px
          px: 3,
        }}
      >
        {/* Logo */}
        <img
          src={mainLogo}
          alt="NukkadHelp Logo"
          style={{ height: "36px", marginRight: "14px" }} // 👈 slightly bigger logo
        />

        {/* Left-side buttons */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Button
            color="inherit"
            sx={{
              fontSize: "17px", // 👈 slightly bigger font
              textTransform: "none",
              transition: "all 0.3s",
              "&:hover": {
                backgroundColor: "#0563aaff",
                transform: "scale(1.07)",
              },
            }}
            href="#Home"
          >
            Home
          </Button>
          <Button
            color="inherit"
            sx={{
              fontSize: "17px",
              textTransform: "none",
              transition: "all 0.3s",
              "&:hover": {
                backgroundColor: "#0563aaff",
                transform: "scale(1.07)",
              },
            }}
            href="#aboutUs"
          >
            About Us
          </Button>
          <Button
            color="inherit"
            sx={{
              fontSize: "17px",
              textTransform: "none",
              transition: "all 0.3s",
              "&:hover": {
                backgroundColor: "#0563aaff",
                transform: "scale(1.07)",
              },
            }}
            href="#Working"
          >
            How It Works
          </Button>
        </Box>

        {/* Spacer */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Right-side buttons */}
        <Button
          variant="contained"
          color="primary"
          sx={{ ml: 1, fontSize: "15px", py: 0.7, px: 2.5 }}
          component={Link}
          to="/LoginPage"
        >
          Login
        </Button>
        <Button
          variant="contained"
          color="primary"
          sx={{ ml: 1, fontSize: "15px", py: 0.7, px: 2.5 }}
          component={Link}
          to="/signup"
        >
          Register
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
