import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Bell, Upload, Map, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { DashboardMapWidget } from "@/components/dashboard-map-widget"
import { CarbonMetricsChart } from "@/components/charts/carbon-metrics-chart"
import { PlantationGrowthChart } from "@/components/charts/plantation-growth-chart"

export default function NGODashboard() {
  const stats = {
    submitted: 24,
    pending: 8,
    verified: 16,
    rejected: 0,
  }

  const recentNotifications = [
    { id: 1, message: "Site #NGO-2024-001 has been verified", type: "success", time: "2 hours ago" },
    { id: 2, message: "New satellite data available for Site #NGO-2024-003", type: "info", time: "4 hours ago" },
    { id: 3, message: "Site #NGO-2024-002 requires additional documentation", type: "warning", time: "1 day ago" },
  ]

  const mapSites = [
    {
      id: "NGO-2024-001",
      name: "Mangrove Restoration",
      status: "verified" as const,
      coordinates: [40.7128, -74.006] as [number, number],
    },
    {
      id: "NGO-2024-002",
      name: "Urban Forest Initiative",
      status: "pending" as const,
      coordinates: [40.7589, -73.9851] as [number, number],
    },
    {
      id: "NGO-2024-003",
      name: "Watershed Protection",
      status: "under-review" as const,
      coordinates: [40.6892, -74.0445] as [number, number],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                ← Back to Home
              </Link>
              <div className="h-4 w-px bg-border" />
              <h1 className="text-xl font-bold">NGO Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4 mr-2" />
                Notifications
              </Button>
              <Badge variant="secondary">Green Earth Foundation</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Sites Submitted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.submitted}</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="text-xs text-muted-foreground">Total projects</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-2">{stats.pending}</div>
              <div className="flex items-center gap-2 mt-2">
                <Clock className="w-3 h-3 text-chart-2" />
                <div className="text-xs text-muted-foreground">Awaiting approval</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Verified</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stats.verified}</div>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <div className="text-xs text-muted-foreground">Approved sites</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">100%</div>
              <Progress value={100} className="mt-2 h-2" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <CarbonMetricsChart />
          <PlantationGrowthChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Actions */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Manage your plantation sites and submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/ngo/upload">
                    <Button className="w-full h-20 flex-col gap-2" size="lg">
                      <Upload className="w-6 h-6" />
                      Upload New Site
                    </Button>
                  </Link>
                  <Link href="/ngo/map">
                    <Button variant="secondary" className="w-full h-20 flex-col gap-2" size="lg">
                      <Map className="w-6 h-6" />
                      View Map
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Recent Sites */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Submissions</CardTitle>
                <CardDescription>Your latest plantation site submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: "NGO-2024-001",
                      name: "Mangrove Restoration - Coastal Area",
                      status: "verified",
                      date: "2024-01-15",
                      species: "Rhizophora mangle",
                    },
                    {
                      id: "NGO-2024-002",
                      name: "Urban Forest Initiative",
                      status: "pending",
                      date: "2024-01-12",
                      species: "Quercus robur",
                    },
                    {
                      id: "NGO-2024-003",
                      name: "Watershed Protection Project",
                      status: "under-review",
                      date: "2024-01-10",
                      species: "Pinus sylvestris",
                    },
                  ].map((site) => (
                    <div
                      key={site.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium">{site.name}</h4>
                          <Badge
                            variant={
                              site.status === "verified"
                                ? "default"
                                : site.status === "pending"
                                  ? "secondary"
                                  : "outline"
                            }
                            className={
                              site.status === "verified"
                                ? "bg-primary text-primary-foreground"
                                : site.status === "pending"
                                  ? "bg-chart-2 text-white"
                                  : ""
                            }
                          >
                            {site.status === "verified"
                              ? "Verified"
                              : site.status === "pending"
                                ? "Pending"
                                : "Under Review"}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          ID: {site.id} • Species: {site.species} • Submitted: {site.date}
                        </div>
                      </div>
                      <Link href={`/ngo/sites/${site.id}`}>
                        <Button variant="ghost" size="sm">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Recent Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentNotifications.map((notification) => (
                    <div key={notification.id} className="flex gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          notification.type === "success"
                            ? "bg-primary"
                            : notification.type === "warning"
                              ? "bg-chart-2"
                              : "bg-accent"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm">{notification.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Map Widget */}
            <DashboardMapWidget
              sites={mapSites}
              title="Site Locations"
              description="Quick overview of your plantation sites"
              viewAllLink="/ngo/map"
            />

            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Progress</CardTitle>
                <CardDescription>January 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Sites Submitted</span>
                      <span>8/10</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Verification Rate</span>
                      <span>100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Documentation Quality</span>
                      <span>95%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
