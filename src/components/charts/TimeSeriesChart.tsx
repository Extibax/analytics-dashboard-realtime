"use client";
import { Card, CardContent, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { TimeSeriesPoint } from "@/types/analytics";

export default function TimeSeriesChart({ data }: { data: TimeSeriesPoint[] }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6" fontWeight={600} gutterBottom>
          Events Over Time
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              name="Events"
              type="monotone"
              dataKey="value"
              stroke="#6366f1"
              strokeWidth={2}
              activeDot={{ r: 6 }}
            />
            <Line
              name="Trend"
              type="monotone"
              dataKey="trend"
              stroke="#f59e0b"
              strokeDasharray="5 5"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
