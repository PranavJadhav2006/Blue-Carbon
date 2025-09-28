"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Map, Filter, Search, MapPin, Eye } from "lucide-react"
import Link from "next/link"
import { InteractiveMap } from "@/components/interactive-map"

export default function MapView() {
  const sites = [
    {
      id: "NGO-2024-001",
      name: "Mangrove Restoration",
      coordinates: [40.7128, -74.006] as [number, number],
      status: "verified" as const,
      area: "15.2 ha",
      ngo: "Green Earth Foundation",
    },
    {
      id: "NGO-2024-002",
      name: "Urban Forest Initiative",
      coordinates: [40.7589, -73.9851] as [number, number],
      status: "pending" as const,
      area: "8.7 ha",
      ngo: "Green Earth Foundation",
    },
    {
      id: "NGO-2024-003",
      name: "Watershed Protection",
      coordinates: [40.6892, -74.0445] as [number, number],
      status: "under-review" as const,
      area: "22.1 ha",
      ngo: "Green Earth Foundation",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/ngo" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
              <div className="h-4 w-px bg-border" />
              <h1 className="text-xl font-bold">Interactive Map</h1>
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sites</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-3">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Map className="w-5 h-5" />
                  Site Locations
                </CardTitle>
                <CardDescription>
                  Interactive map showing all your plantation sites with real-time status
                </CardDescription>
              </CardHeader>
              <CardContent className="h-full">
                {/* Placeholder for interactive map */}
                <InteractiveMap
                  sites={sites}
                  height="h-[500px]"
                  showControls={true}
                  onSiteClick={(site) => {
                    console.log("Site clicked:", site)
                  }}
                />
              </CardContent>
            </Card>

            {/* Map Legend */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Map Legend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-primary rounded-full" />
                    <span className="text-sm">Verified Sites</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-chart-2 rounded-full" />
                    <span className="text-sm">Pending Review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-accent rounded-full" />
                    <span className="text-sm">Under Review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-destructive rounded-full" />
                    <span className="text-sm">Rejected</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Site List Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Site List</CardTitle>
                <CardDescription>Click on any site to view details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sites.map((site) => (
                    <div
                      key={site.id}
                      className="p-3 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm">{site.name}</h4>
                        <Badge
                          variant={site.status === "verified" ? "default" : "secondary"}
                          className={`text-xs ${
                            site.status === "verified"
                              ? "bg-primary text-primary-foreground"
                              : site.status === "pending"
                                ? "bg-chart-2 text-white"
                                : "bg-accent text-accent-foreground"
                          }`}
                        >
                          {site.status === "verified" ? "Verified" : site.status === "pending" ? "Pending" : "Review"}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div>ID: {site.id}</div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {site.coordinates[0]}, {site.coordinates[1]}
                        </div>
                        <div>Area: {site.area}</div>
                      </div>
                      <Link href={`/ngo/sites/${site.id}`}>
                        <Button variant="ghost" size="sm" className="w-full mt-2 h-8">
                          <Eye className="w-3 h-3 mr-1" />
                          View Details
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Map Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <Search className="w-4 h-4 mr-2" />
                  Search Location
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  Center on Sites
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  Toggle Satellite View
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  Export Map Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
