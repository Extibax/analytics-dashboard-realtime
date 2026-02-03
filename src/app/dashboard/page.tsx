"use client";
import { Box, Grid2, Typography, Skeleton } from "@mui/material";
import { useSocket } from "@/hooks/useSocket";
import KpiCard from "@/components/widgets/KpiCard";
import EventFeed from "@/components/widgets/EventFeed";
import TimeSeriesChart from "@/components/charts/TimeSeriesChart";
import CategoryChart from "@/components/charts/CategoryChart";
import SourcesPieChart from "@/components/charts/SourcesPieChart";

export default function DashboardPage() {
  const { snapshot, events, connected } = useSocket();

  if (!snapshot) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
        <Skeleton variant="rectangular" height={100} />
        <Skeleton variant="rectangular" height={300} />
        <Skeleton variant="rectangular" height={300} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      {/* Connection status */}
      {!connected && (
        <Typography color="error" variant="body2">
          Disconnected from server. Reconnecting...
        </Typography>
      )}

      {/* KPI Cards */}
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {snapshot.kpis.map((kpi) => (
          <KpiCard key={kpi.label} metric={kpi} />
        ))}
      </Box>

      {/* Time Series */}
      <TimeSeriesChart data={snapshot.timeSeries} />

      {/* Charts row */}
      <Grid2 container spacing={3}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <CategoryChart data={snapshot.categories} title="Events by Type" />
        </Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <SourcesPieChart data={snapshot.topSources} />
        </Grid2>
      </Grid2>

      {/* Live Event Feed */}
      <EventFeed events={events} />
    </Box>
  );
}
