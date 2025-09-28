"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts"

const growthData = [
  { month: "Jan", trees: 1200, survival: 95 },
  { month: "Feb", trees: 1180, survival: 94 },
  { month: "Mar", trees: 1165, survival: 93 },
  { month: "Apr", trees: 1150, survival: 92 },
  { month: "May", trees: 1140, survival: 91 },
  { month: "Jun", trees: 1135, survival: 91 },
]

const chartConfig = {
  trees: {
    label: "Tree Count",
    color: "hsl(var(--chart-1))",
  },
  survival: {
    label: "Survival Rate %",
    color: "hsl(var(--chart-2))",
  },
}

export function PlantationGrowthChart() {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Plantation Growth Tracking</CardTitle>
        <CardDescription className="text-muted-foreground">Tree count and survival rates over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis yAxisId="trees" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis yAxisId="survival" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                yAxisId="trees"
                type="monotone"
                dataKey="trees"
                stroke="hsl(var(--chart-1))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
              />
              <Line
                yAxisId="survival"
                type="monotone"
                dataKey="survival"
                stroke="hsl(var(--chart-2))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
