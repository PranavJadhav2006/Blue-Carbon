import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Shield, CheckCircle, Clock, AlertTriangle, Users, FileCheck, TrendingUp, DollarSign } from "lucide-react"
import Link from "next/link"
import { VerificationStatsChart } from "@/components/charts/verification-stats-chart"
import { CarbonMetricsChart } from "@/components/charts/carbon-metrics-chart"

export default function GovernmentDashboard() {
  const stats = {
    pendingReview: 12,
    verified: 156,
    rejected: 8,
    totalCredits: 12847,
  }

  const recentActivity = [
    { id: 1, action: "Site NGO-2024-015 verified by Officer Johnson", time: "1 hour ago", type: "success" },
    { id: 2, action: "Multi-sig approval completed for Site NGO-2024-014", time: "3 hours ago", type: "info" },
    { id: 3, action: "New site submission from Green Earth Foundation", time: "5 hours ago", type: "pending" },
    { id: 4, action: "Carbon credits issued for 3 verified sites", time: "1 day ago", type: "success" },
  ]

  const pendingSites = [
    { id: "NGO-2024-016", ngo: "Forest Guardians", area: "18.5 ha", submitted: "2024-01-20", priority: "high" },
    { id: "NGO-2024-017", ngo: "Green Earth Foundation", area: "12.3 ha", submitted: "2024-01-19", priority: "medium" },
    { id: "NGO-2024-018", ngo: "EcoRestore Alliance", area: "25.7 ha", submitted: "2024-01-18", priority: "low" },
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
              <h1 className="text-xl font-bold">Government Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                <Shield className="w-3 h-3 mr-1" />
                Environmental Officer
              </Badge>
              <Badge variant="outline">Officer ID: ENV-2024-001</Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-2">{stats.pendingReview}</div>
              <div className="flex items-center gap-2 mt-2">
                <Clock className="w-3 h-3 text-chart-2" />
                <div className="text-xs text-muted-foreground">Awaiting verification</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Sites Verified</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stats.verified}</div>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <div className="text-xs text-muted-foreground">This month: +24</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Sites Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{stats.rejected}</div>
              <div className="flex items-center gap-2 mt-2">
                <AlertTriangle className="w-3 h-3 text-destructive" />
                <div className="text-xs text-muted-foreground">Rejection rate: 4.8%</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Carbon Credits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{stats.totalCredits.toLocaleString()}</div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-3 h-3 text-accent" />
                <div className="text-xs text-muted-foreground">Total issued</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <VerificationStatsChart />
          <CarbonMetricsChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Primary verification and management tasks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Link href="/government/verification">
                    <Button className="w-full h-20 flex-col gap-2" size="lg">
                      <FileCheck className="w-6 h-6" />
                      Review New Sites
                      {stats.pendingReview > 0 && (
                        <Badge variant="secondary" className="mt-1">
                          {stats.pendingReview} pending
                        </Badge>
                      )}
                    </Button>
                  </Link>
                  <Link href="/government/multisig">
                    <Button variant="secondary" className="w-full h-20 flex-col gap-2" size="lg">
                      <Users className="w-6 h-6" />
                      Multi-Sig Approvals
                    </Button>
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <Link href="/government/credits">
                    <Button variant="outline" className="w-full h-16 flex-col gap-2 bg-transparent">
                      <DollarSign className="w-5 h-5" />
                      Carbon Credit Market
                    </Button>
                  </Link>
                  <Link href="/government/analytics">
                    <Button variant="outline" className="w-full h-16 flex-col gap-2 bg-transparent">
                      <TrendingUp className="w-5 h-5" />
                      Analytics Dashboard
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Sites Awaiting Review */}
            <Card>
              <CardHeader>
                <CardTitle>Sites Awaiting Review</CardTitle>
                <CardDescription>Plantation sites requiring verification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingSites.map((site) => (
                    <div
                      key={site.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium">Site {site.id}</h4>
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
                        </div>
                        <div className="text-sm text-muted-foreground">
                          NGO: {site.ngo} • Area: {site.area} • Submitted: {site.submitted}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/government/verification/${site.id}`}>
                          <Button size="sm">Review</Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4">
                  <Link href="/government/verification">
                    <Button variant="outline" className="w-full bg-transparent">
                      View All Pending Sites ({stats.pendingReview})
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Your verification performance this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-primary mb-1">24</div>
                    <div className="text-sm text-muted-foreground mb-2">Sites Reviewed</div>
                    <Progress value={85} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">85% of monthly target</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent mb-1">2.1</div>
                    <div className="text-sm text-muted-foreground mb-2">Avg Review Time (days)</div>
                    <Progress value={75} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">25% faster than target</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-chart-3 mb-1">96%</div>
                    <div className="text-sm text-muted-foreground mb-2">Accuracy Rate</div>
                    <Progress value={96} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">Above department average</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Latest verification actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex gap-3">
                      <div
                        className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                          activity.type === "success"
                            ? "bg-primary"
                            : activity.type === "pending"
                              ? "bg-chart-2"
                              : "bg-accent"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm">{activity.action}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Department Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Department Overview</CardTitle>
                <CardDescription>Environmental Protection Division</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Active Officers</span>
                    <span className="text-sm font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Sites Managed</span>
                    <span className="text-sm font-medium">2,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Monthly Target</span>
                    <span className="text-sm font-medium">150 reviews</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Department Efficiency</span>
                    <span className="text-sm font-medium text-primary">94%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>System Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-chart-2/10 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-chart-2 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">High Priority Sites</p>
                      <p className="text-xs text-muted-foreground">3 sites require urgent review</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-accent/10 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Monthly Target</p>
                      <p className="text-xs text-muted-foreground">85% complete, 5 days remaining</p>
                    </div>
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
