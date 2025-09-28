"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ComposedChart, Bar, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Rectangle, Custom } from 'recharts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Generate more realistic mock data
const generateTradingData = (numPoints: number) => {
  let lastClose = 25;
  const data = [];
  for (let i = 0; i < numPoints; i++) {
    const open = lastClose + (Math.random() - 0.5) * 0.5;
    const close = open + (Math.random() - 0.5) * 1.5;
    const high = Math.max(open, close) + Math.random() * 0.5;
    const low = Math.min(open, close) - Math.random() * 0.5;
    const volume = Math.floor(Math.random() * 1000) + 100;
    const date = new Date(2024, 0, i + 1).toISOString().split('T')[0];
    data.push({ date, open, close, high, low, volume, price: close });
    lastClose = close;
  }
  return data;
};

const tradingData = generateTradingData(30);

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--chart-1))",
  },
  volume: {
    label: "Volume",
    color: "hsl(var(--chart-2))",
  },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="p-2 text-xs bg-background border rounded-lg">
        <p className="font-bold">{new Date(label).toLocaleDateString()}</p>
        <p>Open: ${data.open.toFixed(2)}</p>
        <p>High: ${data.high.toFixed(2)}</p>
        <p>Low: ${data.low.toFixed(2)}</p>
        <p>Close: ${data.close.toFixed(2)}</p>
        <p>Volume: {data.volume}</p>
      </div>
    );
  }
  return null;
};

const CandlestickShape = (props: any) => {
  const { x, width, payload, minPrice, maxPrice, chartHeight } = props;
  const { open, close, high, low } = payload;

  // Create a local yScale based on the chart's domain and height
  const yScale = (value: number) => {
    const chartRange = maxPrice - minPrice;
    // Recharts Y-axis typically goes from bottom (min) to top (max)
    // So, we need to invert the scale for rendering on SVG
    return chartHeight - ((value - minPrice) / chartRange) * chartHeight;
  };

  const isIncreasing = close > open;
  const fill = isIncreasing ? '#22c55e' : '#ef4444'; // Green for increase, Red for decrease

  const openY = yScale(open);
  const closeY = yScale(close);
  const highY = yScale(high);
  const lowY = yScale(low);

  const bodyY = Math.min(openY, closeY);
  const bodyHeight = Math.abs(openY - closeY);

  return (
    <g>
      {/* Wick */}
      <line
        x1={x + width / 2}
        y1={highY}
        x2={x + width / 2}
        y2={lowY}
        stroke={fill}
        strokeWidth={1}
      />
      {/* Body */}
      <Rectangle
        x={x}
        y={bodyY}
        width={width}
        height={bodyHeight}
        stroke="none"
        fill={fill}
      />
    </g>
  );
};

const BarShape = (props: any) => {
  const { x, width, payload, minPrice, maxPrice, chartHeight } = props;
  const { open, close, high, low } = payload;

  const yScale = (value: number) => {
    const chartRange = maxPrice - minPrice;
    return chartHeight - ((value - minPrice) / chartRange) * chartHeight;
  };

  const highY = yScale(high);
  const lowY = yScale(low);
  const openY = yScale(open);
  const closeY = yScale(close);

  const barX = x + width / 2;

  return (
    <g>
      {/* High-Low Line */}
      <line x1={barX} y1={highY} x2={barX} y2={lowY} stroke="black" strokeWidth={1} />
      {/* Open Tick */}
      <line x1={barX - width / 4} y1={openY} x2={barX} y2={openY} stroke="black" strokeWidth={1} />
      {/* Close Tick */}
      <line x1={barX} y1={closeY} x2={barX + width / 4} y2={closeY} stroke="black" strokeWidth={1} />
    </g>
  );
};

export function CarbonTradingChart() {
  const [chartType, setChartType] = useState('candlestick');

  // Calculate min and max price for the Y-axis domain
  const minPrice = Math.min(...tradingData.map(d => d.low));
  const maxPrice = Math.max(...tradingData.map(d => d.high));
  const chartHeight = 300; // This should match the ResponsiveContainer height

  const renderChart = () => {
    switch (chartType) {
      case 'candlestick':
        return (
          <ComposedChart data={tradingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
            <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value.toFixed(2)}`} domain={[minPrice, maxPrice]} />
            <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="volume" yAxisId="right" fill="hsl(var(--chart-2))" name="Volume" />
            <Bar 
              yAxisId="left"
              dataKey="close" // A dummy dataKey, actual data comes from payload
              shape={(props: any) => (
                <CandlestickShape 
                  {...props}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  chartHeight={chartHeight}
                />
              )}
            />
          </ComposedChart>
        );
      case 'bar':
        return (
          <ComposedChart data={tradingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
            <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value.toFixed(2)}`} domain={[minPrice, maxPrice]} />
            <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="volume" yAxisId="right" fill="hsl(var(--chart-2))" name="Volume" />
            <Bar 
              yAxisId="left"
              dataKey="close" // A dummy dataKey, actual data comes from payload
              shape={(props: any) => (
                <CandlestickShape 
                  {...props}
                  minPrice={minPrice}
                  maxPrice={maxPrice}
                  chartHeight={chartHeight}
                />
              )}
            />
          </ComposedChart>
        );
      case 'line':
        return (
          <ComposedChart data={tradingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
            <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value.toFixed(2)}`} />
            <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="price" yAxisId="left" stroke="blue" strokeWidth={2} dot={false} name="Price" />
          </ComposedChart>
        );
      case 'area':
        return (
          <ComposedChart data={tradingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
            <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value.toFixed(2)}`} />
            <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `${value / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="volume" yAxisId="right" fill="hsl(var(--chart-2))" name="Volume" />
            <Area type="monotone" dataKey="price" yAxisId="left" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.3} name="Price" />
          </ComposedChart>
        );
      case 'heikin-ashi':
      case 'renko':
      case 'point-figure':
      case 'tick-volume':
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            {chartType.charAt(0).toUpperCase() + chartType.slice(1).replace('-', ' ')} chart type is not yet implemented.
          </div>
        );
      case 'heikin-ashi':
      case 'renko':
      case 'point-figure':
      case 'tick-volume':
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            {chartType.charAt(0).toUpperCase() + chartType.slice(1).replace('-', ' ')} chart type is not yet implemented.
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-foreground">Carbon Credit Market</CardTitle>
          <CardDescription className="text-muted-foreground">
            Daily carbon credit price and volume
          </CardDescription>
        </div>
        <Select onValueChange={setChartType} defaultValue={chartType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Chart Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="candlestick">Candlestick</SelectItem>
            <SelectItem value="line">Line</SelectItem>
            <SelectItem value="area">Area</SelectItem>
            <SelectItem value="bar">Bar Chart (OHLC)</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <ResponsiveContainer width="100%" height={chartHeight}>
            {renderChart()}
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
