"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Layers, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"

interface MapSite {
  id: string
  name: string
  coordinates: [number, number]
  status: "verified" | "pending" | "under-review" | "rejected"
  area: string
  ngo?: string
}

interface InteractiveMapProps {
  sites: MapSite[]
  height?: string
  showControls?: boolean
  onSiteClick?: (site: MapSite) => void
  selectedSiteId?: string
}

export function InteractiveMap({
  sites,
  height = "h-96",
  showControls = true,
  onSiteClick,
  selectedSiteId,
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapLoaded, setMapLoaded] = useState(false)
  const [selectedSite, setSelectedSite] = useState<MapSite | null>(null)
  const [mapView, setMapView] = useState<"satellite" | "terrain">("satellite")

  // Mock map implementation - in real app would use Leaflet
  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setMapLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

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

  const handleSiteClick = (site: MapSite) => {
    setSelectedSite(site)
    onSiteClick?.(site)
  }

  return (
    <div className="relative">
      <div
        ref={mapRef}
        className={`w-full ${height} bg-muted rounded-lg relative overflow-hidden border border-border`}
      >
        {/* Map Background */}
        <div className="absolute inset-0">
          {mapView === "satellite" ? (
            <div className="w-full h-full bg-gradient-to-br from-green-900/20 via-blue-900/20 to-green-800/20" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-green-100/20 via-yellow-100/20 to-green-200/20" />
          )}

          {/* Grid overlay for terrain effect */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
                backgroundSize: "20px 20px",
              }}
            />
          </div>
        </div>

        {/* Loading State */}
        {!mapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/80">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Loading map...</p>
            </div>
          </div>
        )}

        {/* Site Markers */}
        {mapLoaded &&
          sites.map((site, index) => {
            const isSelected = selectedSiteId === site.id || selectedSite?.id === site.id
            return (
              <div
                key={site.id}
                className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                  isSelected ? "scale-125 z-20" : "hover:scale-110 z-10"
                }`}
                style={{
                  left: `${30 + ((index * 15) % 60)}%`,
                  top: `${25 + ((index * 12) % 50)}%`,
                }}
                onClick={() => handleSiteClick(site)}
              >
                <div
                  className={`w-4 h-4 ${getStatusColor(site.status)} rounded-full border-2 border-white shadow-lg ${
                    isSelected ? "animate-pulse" : ""
                  }`}
                />
                {isSelected && (
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-2 shadow-lg min-w-48 z-30">
                    <h4 className="font-medium text-sm mb-1">{site.name}</h4>
                    <p className="text-xs text-muted-foreground mb-1">ID: {site.id}</p>
                    {site.ngo && <p className="text-xs text-muted-foreground mb-1">NGO: {site.ngo}</p>}
                    <p className="text-xs text-muted-foreground mb-2">Area: {site.area}</p>
                    <Badge variant="outline" className="text-xs">
                      {site.status.replace("-", " ")}
                    </Badge>
                  </div>
                )}
              </div>
            )
          })}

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
            <Button variant="secondary" size="sm" className="w-8 h-8 p-0">
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="sm" className="w-8 h-8 p-0">
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button variant="secondary" size="sm" className="w-8 h-8 p-0">
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Map Attribution */}
        <div className="absolute bottom-2 left-2 text-xs text-muted-foreground bg-card/80 px-2 py-1 rounded">
          Interactive Map • {mapView === "satellite" ? "Satellite View" : "Terrain View"}
        </div>
      </div>

      {/* Map Legend */}
      {showControls && (
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span>Verified Sites</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-chart-2 rounded-full" />
            <span>Pending Review</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-accent rounded-full" />
            <span>Under Review</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-destructive rounded-full" />
            <span>Rejected</span>
          </div>
        </div>
      )}
    </div>
  )
}
