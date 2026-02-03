"use client";
import { AppBar, Toolbar, Typography, IconButton, Chip, Box } from "@mui/material";
import { Menu, Circle } from "@mui/icons-material";

interface HeaderProps {
  isOpen: boolean;
  drawerWidth: number;
  onToggle: () => void;
}

export default function Header({ isOpen, drawerWidth, onToggle }: HeaderProps) {
  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        width: isOpen ? `calc(100% - ${drawerWidth}px)` : "100%",
        ml: isOpen ? `${drawerWidth}px` : 0,
        borderBottom: "1px solid",
        borderColor: "divider",
        transition: "width 0.2s, margin-left 0.2s",
      }}
    >
      <Toolbar>
        {!isOpen && (
          <IconButton edge="start" onClick={onToggle} sx={{ mr: 2 }}>
            <Menu />
          </IconButton>
        )}
        <Typography variant="h6" fontWeight={600} sx={{ flexGrow: 1 }}>
          Real-Time Dashboard
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            icon={<Circle sx={{ fontSize: 10, color: "#22c55e" }} />}
            label="Live"
            size="small"
            variant="outlined"
            color="success"
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
