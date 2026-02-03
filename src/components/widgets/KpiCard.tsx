"use client";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { TrendingUp, TrendingDown } from "@mui/icons-material";
import type { KpiMetric } from "@/types/analytics";

export default function KpiCard({ metric }: { metric: KpiMetric }) {
  const isPositive = metric.change >= 0;

  return (
    <Card sx={{ flex: 1, minWidth: 200 }}>
      <CardContent>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {metric.label}
        </Typography>
        <Typography variant="h4" fontWeight={700}>
          {metric.unit === "$" && "$"}
          {metric.value.toLocaleString()}
          {metric.unit && metric.unit !== "$" && ` ${metric.unit}`}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", mt: 1, gap: 0.5 }}>
          {isPositive ? (
            <TrendingUp sx={{ fontSize: 18, color: "success.main" }} />
          ) : (
            <TrendingDown sx={{ fontSize: 18, color: "error.main" }} />
          )}
          <Typography
            variant="body2"
            color={isPositive ? "success.main" : "error.main"}
            fontWeight={600}
          >
            {isPositive ? "+" : ""}
            {metric.change.toFixed(1)}%
          </Typography>
          <Typography variant="body2" color="text.secondary">
            vs last period
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
