"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts"

const carbonData = [
  { month: "Jan", captured: 120, projected: 100 },
  { month: "Feb", captured: 150, projected: 120 },
  { month: "Mar", captured: 180, projected: 140 },
  { month: "Apr", captured: 220, projected: 160 },
  { month: "May", captured: 280, projected: 180 },
  { month: "Jun", captured: 320, projected: 200 },
]

const chartConfig = {
  captured: {
    label: "Carbon Captured",
    color: "hsl(var(--chart-1))",
  },
  projected: {
    label: "Projected",
    color: "hsl(var(--chart-2))",
  },
}

export function CarbonMetricsChart() {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Carbon Capture Progress</CardTitle>
        <CardDescription className="text-muted-foreground">
          Monthly carbon capture vs projected targets (tons CO2)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={carbonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="projected"
                stackId="1"
                stroke="hsl(var(--chart-2))"
                fill="hsl(var(--chart-2))"
                fillOpacity={0.3}
              />
              <Area
                type="monotone"
                dataKey="captured"
                stackId="2"
                stroke="hsl(var(--chart-1))"
                fill="hsl(var(--chart-1))"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
