"use client";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, Box, IconButton } from "@mui/material";
import { Dashboard, BarChart, ShowChart, PieChart, Menu } from "@mui/icons-material";

const NAV_ITEMS = [
  { label: "Overview", icon: <Dashboard />, href: "/dashboard" },
  { label: "Events", icon: <BarChart />, href: "/dashboard" },
  { label: "Trends", icon: <ShowChart />, href: "/dashboard" },
  { label: "Sources", icon: <PieChart />, href: "/dashboard" },
];

interface SidebarProps {
  drawerWidth: number;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ drawerWidth, isOpen, onToggle }: SidebarProps) {
  return (
    <Drawer
      variant="persistent"
      open={isOpen}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2 }}>
        <Typography variant="h6" fontWeight={700} color="primary">
          Analytics
        </Typography>
        <IconButton onClick={onToggle}>
          <Menu />
        </IconButton>
      </Box>
      <List>
        {NAV_ITEMS.map((item) => (
          <ListItemButton key={item.label} selected={item.label === "Overview"}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ mt: "auto", p: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Processing ~2M events/day
        </Typography>
      </Box>
    </Drawer>
  );
}
