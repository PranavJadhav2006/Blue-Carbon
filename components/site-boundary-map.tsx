"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Layers, Download, Maximize2 } from "lucide-react"

interface SiteBoundaryMapProps {
  siteId: string
  siteName: string
  coordinates: [number, number]
  boundaryData?: any // KML/GeoJSON data
  height?: string
  showControls?: boolean
}

export function SiteBoundaryMap({
  siteId,
  siteName,
  coordinates,
  boundaryData,
  height = "h-96",
  showControls = true,
}: SiteBoundaryMapProps) {
  const [mapView, setMapView] = useState<"satellite" | "terrain">("satellite")
  const [showBoundary, setShowBoundary] = useState(true)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Site Boundary Map
        </CardTitle>
        <CardDescription>Detailed boundary visualization for {siteName}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className={`w-full ${height} bg-muted rounded-lg relative overflow-hidden border border-border`}>
          {/* Map Background */}
          <div className="absolute inset-0">
            {mapView === "satellite" ? (
              <div className="w-full h-full bg-gradient-to-br from-green-900/30 via-blue-900/20 to-green-800/30" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-green-100/30 via-yellow-100/20 to-green-200/30" />
            )}
          </div>

          {/* Site Boundary Outline */}
          {showBoundary && (
            <div className="absolute inset-8">
              <div className="w-full h-full border-2 border-primary border-dashed rounded-lg opacity-70 animate-pulse" />
              <div className="absolute inset-4 border border-primary/50 rounded-lg" />
            </div>
          )}

          {/* Center Marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg animate-pulse" />
            <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-2 shadow-lg">
              <p className="text-xs font-medium">{siteName}</p>
              <p className="text-xs text-muted-foreground">
                {coordinates[0]}, {coordinates[1]}
              </p>
            </div>
          </div>

          {/* Map Controls */}
          {showControls && (
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => setMapView(mapView === "satellite" ? "terrain" : "satellite")}
              >
                <Layers className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="w-8 h-8 p-0"
                onClick={() => setShowBoundary(!showBoundary)}
              >
                <MapPin className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="sm" className="w-8 h-8 p-0">
                <Maximize2 className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="sm" className="w-8 h-8 p-0">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          )}

          {/* Map Info */}
          <div className="absolute bottom-2 left-2 flex gap-2">
            <Badge variant="outline" className="text-xs bg-card/80">
              {mapView === "satellite" ? "Satellite" : "Terrain"}
            </Badge>
            {showBoundary && (
              <Badge variant="outline" className="text-xs bg-card/80">
                Boundary Visible
              </Badge>
            )}
          </div>
        </div>

        {/* Map Legend */}
        {showControls && (
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-full" />
              <span>Site Center</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 border-2 border-primary border-dashed" />
              <span>Site Boundary</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
