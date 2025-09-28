import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Search, Filter, MapPin, Calendar, FileText, Eye } from "lucide-react"
import Link from "next/link"

export default function SiteVerification() {
  const pendingSites = [
    {
      id: "NGO-2024-016",
      ngo: "Forest Guardians",
      name: "Coastal Wetland Restoration",
      area: "18.5 ha",
      submitted: "2024-01-20",
      priority: "high",
      species: "Rhizophora mangle",
      location: "40.7128, -74.0060",
      daysWaiting: 2,
    },
    {
      id: "NGO-2024-017",
      ngo: "Green Earth Foundation",
      name: "Urban Forest Initiative Phase 2",
      area: "12.3 ha",
      submitted: "2024-01-19",
      priority: "medium",
      species: "Quercus robur",
      location: "40.7589, -73.9851",
      daysWaiting: 3,
    },
    {
      id: "NGO-2024-018",
      ngo: "EcoRestore Alliance",
      name: "Mountain Reforestation Project",
      area: "25.7 ha",
      submitted: "2024-01-18",
      priority: "low",
      species: "Pinus sylvestris",
      location: "40.6892, -74.0445",
      daysWaiting: 4,
    },
  ]

  const underReviewSites = [
    {
      id: "NGO-2024-013",
      ngo: "Nature Conservancy",
      name: "Riparian Buffer Restoration",
      reviewer: "Officer Johnson",
      startedReview: "2024-01-19",
      progress: 75,
    },
    {
      id: "NGO-2024-014",
      ngo: "Wildlife Foundation",
      name: "Habitat Corridor Project",
      reviewer: "Officer Smith",
      startedReview: "2024-01-18",
      progress: 45,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/government"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
              <div className="h-4 w-px bg-border" />
              <h1 className="text-xl font-bold">Site Verification Panel</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search sites..." className="w-64" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sites</SelectItem>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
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
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="pending">Pending ({pendingSites.length})</TabsTrigger>
            <TabsTrigger value="reviewing">Under Review ({underReviewSites.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Sites Awaiting Review</CardTitle>
                <CardDescription>Plantation sites submitted by NGOs requiring verification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingSites.map((site) => (
                    <Card key={site.id} className="border-l-4 border-l-chart-2">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="font-semibold">{site.name}</h3>
                              <Badge
                                variant={
                                  site.priority === "high"
                                    ? "destructive"
                                    : site.priority === "medium"
                                      ? "default"
                                      : "secondary"
                                }
                                className="text-xs"
                              >
                                {site.priority} priority
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {site.daysWaiting} days waiting
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                              <div>
                                <span className="text-muted-foreground">Site ID:</span>
                                <div className="font-medium">{site.id}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">NGO:</span>
                                <div className="font-medium">{site.ngo}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Area:</span>
                                <div className="font-medium">{site.area}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Species:</span>
                                <div className="font-medium">{site.species}</div>
                              </div>
                            </div>

                            <div className="flex items-center gap-6 mt-3 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {site.location}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Submitted: {site.submitted}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2 ml-4">
                            <Link href={`/government/verification/${site.id}`}>
                              <Button size="sm" className="w-full">
                                <Eye className="w-4 h-4 mr-2" />
                                Review Site
                              </Button>
                            </Link>
                            <Button variant="outline" size="sm">
                              <MapPin className="w-4 h-4 mr-2" />
                              View on Map
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviewing" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Sites Under Review</CardTitle>
                <CardDescription>Sites currently being reviewed by officers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {underReviewSites.map((site) => (
                    <Card key={site.id} className="border-l-4 border-l-accent">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <h3 className="font-semibold">{site.name}</h3>
                              <Badge variant="outline" className="text-xs">
                                In Progress
                              </Badge>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                              <div>
                                <span className="text-muted-foreground">Site ID:</span>
                                <div className="font-medium">{site.id}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">NGO:</span>
                                <div className="font-medium">{site.ngo}</div>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Reviewer:</span>
                                <div className="font-medium">{site.reviewer}</div>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Review Progress</span>
                                <span>{site.progress}%</span>
                              </div>
                              <div className="w-full bg-muted rounded-full h-2">
                                <div
                                  className="bg-accent h-2 rounded-full transition-all duration-300"
                                  style={{ width: `${site.progress}%` }}
                                />
                              </div>
                              <div className="text-xs text-muted-foreground">Started: {site.startedReview}</div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2 ml-4">
                            <Link href={`/government/verification/${site.id}`}>
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4 mr-2" />
                                View Progress
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recently Completed Reviews</CardTitle>
                <CardDescription>Sites that have been verified or rejected in the last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No completed reviews</h3>
                  <p className="text-sm text-muted-foreground">Completed site reviews will appear here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
