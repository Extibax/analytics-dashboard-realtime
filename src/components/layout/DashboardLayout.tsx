"use client";
import { useState, useEffect } from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DRAWER_WIDTH = 240;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    setIsOpen(!isMobile);
  }, []);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Sidebar drawerWidth={DRAWER_WIDTH} isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
      <Header isOpen={isOpen} drawerWidth={DRAWER_WIDTH} onToggle={() => setIsOpen(!isOpen)} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          pt: 10,
          ml: isOpen ? 0 : `-${DRAWER_WIDTH}px`,
          transition: "margin-left 0.2s",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
