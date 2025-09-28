"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts"

const verificationData = [
  { status: "Pending", count: 45, color: "hsl(var(--chart-3))" },
  { status: "Under Review", count: 23, color: "hsl(var(--chart-4))" },
  { status: "Approved", count: 67, color: "hsl(var(--chart-1))" },
  { status: "Rejected", count: 8, color: "hsl(var(--chart-5))" },
]

const chartConfig = {
  count: {
    label: "Sites",
    color: "hsl(var(--chart-1))",
  },
}

export function VerificationStatsChart() {
  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="text-foreground">Verification Status</CardTitle>
        <CardDescription className="text-muted-foreground">
          Current status of plantation site verifications
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={verificationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="status" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
