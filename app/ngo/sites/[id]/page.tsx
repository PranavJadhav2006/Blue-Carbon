import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, MapPin, Calendar, TreePine, BarChart3, Camera, FileText, Download } from "lucide-react"
import Link from "next/link"

export default function SiteDetails({ params }: { params: { id: string } }) {
  // Mock data - in real app this would come from API
  const siteData = {
    id: params.id,
    name: "Mangrove Restoration - Coastal Area",
    status: "verified",
    submissionDate: "2024-01-15",
    verificationDate: "2024-01-18",
    species: "Rhizophora mangle",
    area: "15.2 hectares",
    treesPlanted: 1500,
    survivalRate: 92,
    coordinates: "40.7128, -74.0060",
    ndvi: 0.75,
    canopyCover: 68,
    biomassIndex: 142,
  }

  const statusSteps = [
    { step: "Submitted", date: "2024-01-15", completed: true },
    { step: "Document Review", date: "2024-01-16", completed: true },
    { step: "Satellite Analysis", date: "2024-01-17", completed: true },
    { step: "Verified", date: "2024-01-18", completed: true },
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
              <div>
                <h1 className="text-xl font-bold">{siteData.name}</h1>
                <p className="text-sm text-muted-foreground">Site ID: {siteData.id}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="default" className="bg-primary text-primary-foreground">
                Verified
              </Badge>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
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
                <TabsTrigger value="satellite">Satellite Data</TabsTrigger>
                <TabsTrigger value="photos">Photos</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Site Information */}
                <Card>
                  <CardHeader>
                    <CardTitle>Site Information</CardTitle>
                    <CardDescription>Basic details about the plantation site</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Location</label>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="w-4 h-4 text-muted-foreground" />
                            <span>{siteData.coordinates}</span>
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Total Area</label>
                          <p className="mt-1">{siteData.area}</p>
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
                          <p className="mt-1">{siteData.treesPlanted.toLocaleString()}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Survival Rate</label>
                          <div className="mt-1">
                            <div className="flex items-center justify-between mb-1">
                              <span>{siteData.survivalRate}%</span>
                            </div>
                            <Progress value={siteData.survivalRate} className="h-2" />
                          </div>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Submission Date</label>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="w-4 h-4 text-muted-foreground" />
                            <span>{siteData.submissionDate}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Status Tracker */}
                <Card>
                  <CardHeader>
                    <CardTitle>Verification Status</CardTitle>
                    <CardDescription>Track the progress of your site verification</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {statusSteps.map((step, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                              step.completed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{step.step}</p>
                            <p className="text-sm text-muted-foreground">{step.date}</p>
                          </div>
                          {step.completed && (
                            <Badge variant="outline" className="text-xs">
                              Completed
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="satellite" className="space-y-6">
                {/* Satellite Insights */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Satellite Analysis
                    </CardTitle>
                    <CardDescription>AI-generated insights from satellite imagery</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">{siteData.ndvi}</div>
                        <div className="text-sm font-medium mb-1">NDVI Index</div>
                        <div className="text-xs text-muted-foreground">Vegetation Health</div>
                        <Progress value={siteData.ndvi * 100} className="mt-2 h-2" />
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-accent mb-2">{siteData.canopyCover}%</div>
                        <div className="text-sm font-medium mb-1">Canopy Cover</div>
                        <div className="text-xs text-muted-foreground">Forest Density</div>
                        <Progress value={siteData.canopyCover} className="mt-2 h-2" />
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-chart-3 mb-2">{siteData.biomassIndex}</div>
                        <div className="text-sm font-medium mb-1">Biomass Index</div>
                        <div className="text-xs text-muted-foreground">Carbon Storage</div>
                        <Progress value={Math.min(siteData.biomassIndex / 2, 100)} className="mt-2 h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Satellite Imagery Placeholder */}
                <Card>
                  <CardHeader>
                    <CardTitle>Satellite Imagery</CardTitle>
                    <CardDescription>Before and after satellite images</CardDescription>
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
                            <p className="text-xs text-muted-foreground">2024-01-20</p>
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
                      Site Photos
                    </CardTitle>
                    <CardDescription>Uploaded photos from the plantation site</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Before Plantation</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                              <Camera className="w-8 h-8 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium mb-3">After Plantation</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                              <Camera className="w-8 h-8 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="history" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5" />
                      Submission History
                    </CardTitle>
                    <CardDescription>Complete timeline of site activities</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { date: "2024-01-18", action: "Site verified by Government Officer", type: "success" },
                        { date: "2024-01-17", action: "Satellite analysis completed - NDVI: 0.75", type: "info" },
                        { date: "2024-01-16", action: "Document review completed", type: "info" },
                        { date: "2024-01-15", action: "Site submitted for verification", type: "default" },
                      ].map((event, index) => (
                        <div key={index} className="flex items-start gap-3 pb-4 border-b border-border last:border-0">
                          <div
                            className={`w-2 h-2 rounded-full mt-2 ${
                              event.type === "success"
                                ? "bg-primary"
                                : event.type === "info"
                                  ? "bg-accent"
                                  : "bg-muted-foreground"
                            }`}
                          />
                          <div className="flex-1">
                            <p className="text-sm">{event.action}</p>
                            <p className="text-xs text-muted-foreground mt-1">{event.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className="bg-primary text-primary-foreground">Verified</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Processing Time</span>
                  <span className="text-sm">3 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Carbon Credits</span>
                  <span className="text-sm font-medium">45.6 tons</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Next Review</span>
                  <span className="text-sm">2024-07-15</span>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download Certificate
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <FileText className="w-4 h-4 mr-2" />
                  View Full Report
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" size="sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  View on Map
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
