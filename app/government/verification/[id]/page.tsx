import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, MapPin, Calendar, TreePine, BarChart3, Camera, CheckCircle, X, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { SiteBoundaryMap } from "@/components/site-boundary-map"

export default function SiteReview({ params }: { params: { id: string } }) {
  // Mock data - in real app this would come from API
  const siteData = {
    id: params.id,
    name: "Coastal Wetland Restoration",
    ngo: "Forest Guardians",
    status: "pending",
    submissionDate: "2024-01-20",
    species: "Rhizophora mangle",
    area: "18.5 hectares",
    treesPlanted: 2100,
    coordinates: "40.7128, -74.0060",
    ndvi: 0.68,
    canopyCover: 45,
    biomassIndex: 128,
    priority: "high",
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/government/verification"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Verification Panel
              </Link>
              <div className="h-4 w-px bg-border" />
              <div>
                <h1 className="text-xl font-bold">{siteData.name}</h1>
                <p className="text-sm text-muted-foreground">
                  Site ID: {siteData.id} • NGO: {siteData.ngo}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={siteData.priority === "high" ? "destructive" : "default"} className="text-xs">
                {siteData.priority} priority
              </Badge>
              <Badge variant="outline">Pending Review</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="satellite">AI Analysis</TabsTrigger>
                <TabsTrigger value="photos">Photos</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Site Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Site Information</CardTitle>
                    <CardDescription>Basic details submitted by the NGO</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Location Coordinates</label>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>{siteData.coordinates}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Total Area</label>
                          <p className="mt-1 font-medium">{siteData.area}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Primary Species</label>
                          <div className="flex items-center gap-2 mt-1">
                            <TreePine className="w-4 h-4 text-muted-foreground" />
                            <span>{siteData.species}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Trees Planted</label>
                          <p className="mt-1 font-medium">{siteData.treesPlanted.toLocaleString()}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Submission Date</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{siteData.submissionDate}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">NGO Organization</label>
                          <p className="mt-1 font-medium">{siteData.ngo}</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Site Boundary Map */}
                <SiteBoundaryMap
                  siteId={siteData.id}
                  siteName={siteData.name}
                  coordinates={[40.7128, -74.006]}
                  height="h-[400px]"
                  showControls={true}
                />
              </TabsContent>

              <TabsContent value="satellite" className="space-y-6">
                {/* AI Analysis Results */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      AI-Suggested Analysis
                    </CardTitle>
                    <CardDescription>Automated satellite imagery analysis results</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                      <div className="text-center p-4 border border-border rounded-lg">
                        <div className="text-3xl font-bold text-primary mb-2">{siteData.ndvi}</div>
                        <div className="text-sm font-medium mb-1">NDVI Index</div>
                        <div className="text-xs text-muted-foreground mb-2">Vegetation Health</div>
                        <Badge variant={siteData.ndvi > 0.6 ? "default" : "secondary"} className="text-xs">
                          {siteData.ndvi > 0.6 ? "Healthy" : "Moderate"}
                        </Badge>
                      </div>
                      <div className="text-center p-4 border border-border rounded-lg">
                        <div className="text-3xl font-bold text-accent mb-2">{siteData.canopyCover}%</div>
                        <div className="text-sm font-medium mb-1">Canopy Cover</div>
                        <div className="text-xs text-muted-foreground mb-2">Forest Density</div>
                        <Badge variant={siteData.canopyCover > 50 ? "default" : "secondary"} className="text-xs">
                          {siteData.canopyCover > 50 ? "Good" : "Developing"}
                        </Badge>
                      </div>
                      <div className="text-center p-4 border border-border rounded-lg">
                        <div className="text-3xl font-bold text-chart-3 mb-2">{siteData.biomassIndex}</div>
                        <div className="text-sm font-medium mb-1">Biomass Index</div>
                        <div className="text-xs text-muted-foreground mb-2">Carbon Storage</div>
                        <Badge variant={siteData.biomassIndex > 100 ? "default" : "secondary"} className="text-xs">
                          {siteData.biomassIndex > 100 ? "High" : "Medium"}
                        </Badge>
                      </div>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-chart-2" />
                        AI Recommendations
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Vegetation health indicators are within acceptable range for recent plantation</li>
                        <li>• Canopy cover shows good establishment for 3-month-old plantation</li>
                        <li>• Biomass index suggests healthy growth trajectory</li>
                        <li>• Recommend approval with 6-month follow-up monitoring</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Satellite Imagery Comparison */}
                <Card>
                  <CardHeader>
                    <CardTitle>Satellite Imagery Comparison</CardTitle>
                    <CardDescription>Before and after plantation satellite images</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Before Plantation</h4>
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Satellite Image</p>
                            <p className="text-xs text-muted-foreground">2024-01-10</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">After Plantation</h4>
                        <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Satellite Image</p>
                            <p className="text-xs text-muted-foreground">2024-01-25</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="photos" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="w-5 h-5" />
                      NGO-Uploaded Photos
                    </CardTitle>
                    <CardDescription>Before and after plantation photos for verification</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Before Plantation (4 photos)</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div
                              key={i}
                              className="aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                            >
                              <Camera className="w-8 h-8 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">After Plantation (6 photos)</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div
                              key={i}
                              className="aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-muted/80 transition-colors"
                            >
                              <Camera className="w-8 h-8 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Supporting Documents</CardTitle>
                    <CardDescription>Additional documentation provided by the NGO</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <p className="font-medium">Site Boundary (KML)</p>
                          <p className="text-sm text-muted-foreground">coastal-wetland-boundary.kml • 2.3 MB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <p className="font-medium">Species Information</p>
                          <p className="text-sm text-muted-foreground">rhizophora-species-details.pdf • 1.8 MB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <p className="font-medium">Planting Schedule</p>
                          <p className="text-sm text-muted-foreground">plantation-timeline.xlsx • 0.5 MB</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Verification Sidebar */}
          <div className="space-y-6">
            {/* Verification Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Verification Decision</CardTitle>
                <CardDescription>Review and approve or reject this site</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Officer Notes</label>
                  <Textarea placeholder="Add your verification notes and observations..." rows={4} />
                </div>

                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve Site
                  </Button>
                  <Button variant="destructive" className="w-full" size="lg">
                    <X className="w-4 h-4 mr-2" />
                    Reject Site
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Request More Information
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Review Checklist */}
            <Card>
              <CardHeader>
                <CardTitle>Review Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { item: "Boundary accuracy verified", checked: true },
                    { item: "Species information correct", checked: true },
                    { item: "Photo quality acceptable", checked: true },
                    { item: "Satellite data reviewed", checked: false },
                    { item: "Documentation complete", checked: false },
                  ].map((check, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                          check.checked ? "bg-primary border-primary" : "border-muted-foreground"
                        }`}
                      >
                        {check.checked && <CheckCircle className="w-3 h-3 text-primary-foreground" />}
                      </div>
                      <span className={`text-sm ${check.checked ? "text-foreground" : "text-muted-foreground"}`}>
                        {check.item}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Site Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Site Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Submission Date</span>
                  <span>{siteData.submissionDate}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Days Pending</span>
                  <span>2 days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Priority Level</span>
                  <Badge variant="destructive" className="text-xs">
                    High
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Est. Carbon Credits</span>
                  <span className="font-medium">67.3 tons</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
