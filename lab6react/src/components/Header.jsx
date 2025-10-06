import { useContext } from "react";
import { AppContext } from "../contexts/AppContext.jsx";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function Header() {
  const { name } = useContext(AppContext);

  // Style function for NavLink
  const linkStyle = ({ isActive }) => ({
    color: "#fff",
    textDecoration: "none",
    fontWeight: isActive ? 700 : 500,
    borderBottom: isActive ? "2px solid #fff" : "2px solid transparent",
    paddingBottom: 2,
  });

  return (
    <AppBar position="static" sx={{ bgcolor: "#CB6015" /* non-blue color */ }}>
      <Toolbar>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            textTransform: "none",
            whiteSpace: "nowrap",
          }}>
          {name
            ? `Welcome ${name} to Codecraft Intranet`
            : "Welcome to Codecraft Intranet"}
        </Typography>

        <Box sx={{ display: "flex", gap: 3 }}>
          <Button
            color="inherit"
            component={NavLink}
            to="/"
            end
          >
            Home
          </Button>

          <Button
            color="inherit"
            component={NavLink}
            to="/employees"
          >
            Employee Management
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
