"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Eye } from "lucide-react"
import Link from "next/link"

interface DashboardMapWidgetProps {
  sites: Array<{
    id: string
    name: string
    status: "verified" | "pending" | "under-review" | "rejected"
    coordinates: [number, number]
  }>
  title: string
  description: string
  viewAllLink: string
}

export function DashboardMapWidget({ sites, title, description, viewAllLink }: DashboardMapWidgetProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified":
        return "bg-primary"
      case "pending":
        return "bg-chart-2"
      case "under-review":
        return "bg-accent"
      case "rejected":
        return "bg-destructive"
      default:
        return "bg-muted-foreground"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-48 bg-muted rounded-lg relative overflow-hidden border border-border mb-4">
          {/* Mini Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-blue-900/20 to-green-800/20" />

          {/* Site Markers */}
          {sites.slice(0, 6).map((site, index) => (
            <div
              key={site.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
              style={{
                left: `${25 + ((index * 12) % 50)}%`,
                top: `${30 + ((index * 15) % 40)}%`,
              }}
            >
              <div className={`w-3 h-3 ${getStatusColor(site.status)} rounded-full border-2 border-white shadow-lg`} />
            </div>
          ))}

          {/* Overlay Info */}
          <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center">
            <Badge variant="outline" className="text-xs bg-card/80">
              {sites.length} sites
            </Badge>
            <Link href={viewAllLink}>
              <Button variant="outline" size="sm" className="h-6 text-xs bg-card/80">
                <Eye className="w-3 h-3 mr-1" />
                View All
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-lg font-bold text-primary">{sites.filter((s) => s.status === "verified").length}</div>
            <div className="text-muted-foreground">Verified</div>
          </div>
          <div>
            <div className="text-lg font-bold text-chart-2">{sites.filter((s) => s.status === "pending").length}</div>
            <div className="text-muted-foreground">Pending</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
