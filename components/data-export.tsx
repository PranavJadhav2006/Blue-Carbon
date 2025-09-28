"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, BarChart3, Map } from "lucide-react"

interface DataExportProps {
  title?: string
  description?: string
  showGovernmentOptions?: boolean
}

export function DataExport({
  title = "Export Data",
  description = "Download reports and data exports",
  showGovernmentOptions = false,
}: DataExportProps) {
  const handleExport = (type: string) => {
    // Mock export functionality
    console.log(`[v0] Exporting ${type} data...`)
    // In a real app, this would trigger actual data export
  }

  return (
    <Card className="bg-card/50 border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            variant="outline"
            className="h-16 flex-col gap-2 bg-transparent"
            onClick={() => handleExport("plantation-report")}
          >
            <FileText className="w-5 h-5" />
            Plantation Report
            <Badge variant="secondary" className="text-xs">
              PDF
            </Badge>
          </Button>

          <Button
            variant="outline"
            className="h-16 flex-col gap-2 bg-transparent"
            onClick={() => handleExport("carbon-metrics")}
          >
            <BarChart3 className="w-5 h-5" />
            Carbon Metrics
            <Badge variant="secondary" className="text-xs">
              CSV
            </Badge>
          </Button>

          <Button
            variant="outline"
            className="h-16 flex-col gap-2 bg-transparent"
            onClick={() => handleExport("site-locations")}
          >
            <Map className="w-5 h-5" />
            Site Locations
            <Badge variant="secondary" className="text-xs">
              GeoJSON
            </Badge>
          </Button>

          {showGovernmentOptions && (
            <Button
              variant="outline"
              className="h-16 flex-col gap-2 bg-transparent"
              onClick={() => handleExport("verification-audit")}
            >
              <FileText className="w-5 h-5" />
              Audit Trail
              <Badge variant="secondary" className="text-xs">
                PDF
              </Badge>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
