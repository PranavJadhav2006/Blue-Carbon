import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, DollarSign, TrendingUp, Building, Leaf } from "lucide-react"
import Link from "next/link"
import { CarbonTradingChart } from "@/components/charts/carbon-trading-chart"

export default function CarbonCreditMarket() {
  const creditData = [
    {
      siteId: "NGO-2024-001",
      credits: 45.6,
      buyer: "TechCorp Industries",
      price: "$25.00",
      status: "sold",
      date: "2024-01-18",
    },
    {
      siteId: "NGO-2024-003",
      credits: 67.3,
      buyer: "Green Energy Ltd",
      price: "$24.50",
      status: "sold",
      date: "2024-01-17",
    },
    {
      siteId: "NGO-2024-005",
      credits: 89.2,
      buyer: "EcoManufacturing Co",
      price: "$26.00",
      status: "sold",
      date: "2024-01-15",
    },
    {
      siteId: "NGO-2024-007",
      credits: 34.8,
      buyer: "Available",
      price: "$25.50",
      status: "available",
      date: "2024-01-20",
    },
    {
      siteId: "NGO-2024-009",
      credits: 78.1,
      buyer: "Available",
      price: "$25.50",
      status: "available",
      date: "2024-01-19",
    },
  ]

  const marketStats = {
    totalCredits: 12847,
    soldCredits: 9234,
    availableCredits: 3613,
    averagePrice: 25.25,
    totalRevenue: 233058,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/government"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <div className="h-4 w-px bg-border" />
            <h1 className="text-xl font-bold">Carbon Credit Market</h1>
            <Badge variant="outline" className="ml-2">
              Demo Section
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Market Overview */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Credits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{marketStats.totalCredits.toLocaleString()}</div>
              <div className="flex items-center gap-2 mt-2">
                <Leaf className="w-3 h-3 text-primary" />
                <div className="text-xs text-muted-foreground">Tons CO₂</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Credits Sold</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{marketStats.soldCredits.toLocaleString()}</div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-3 h-3 text-primary" />
                <div className="text-xs text-muted-foreground">72% of total</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Available</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent">{marketStats.availableCredits.toLocaleString()}</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="text-xs text-muted-foreground">Ready for sale</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Price</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-3">${marketStats.averagePrice}</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="text-xs text-muted-foreground">Per ton CO₂</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-chart-2">${marketStats.totalRevenue.toLocaleString()}</div>
              <div className="flex items-center gap-2 mt-2">
                <DollarSign className="w-3 h-3 text-chart-2" />
                <div className="text-xs text-muted-foreground">Generated</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <CarbonTradingChart />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Credits Table */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Carbon Credit Transactions
                </CardTitle>
                <CardDescription>Credits generated from verified plantation sites</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Site ID</TableHead>
                      <TableHead>Credits (tons)</TableHead>
                      <TableHead>Price/ton</TableHead>
                      <TableHead>Buyer</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {creditData.map((credit) => (
                      <TableRow key={credit.siteId}>
                        <TableCell className="font-medium">{credit.siteId}</TableCell>
                        <TableCell>{credit.credits}</TableCell>
                        <TableCell>{credit.price}</TableCell>
                        <TableCell>
                          {credit.buyer === "Available" ? (
                            <span className="text-muted-foreground">Available</span>
                          ) : (
                            credit.buyer
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={credit.status === "sold" ? "default" : "secondary"}
                            className={credit.status === "sold" ? "bg-primary text-primary-foreground" : ""}
                          >
                            {credit.status === "sold" ? "Sold" : "Available"}
                          </Badge>
                        </TableCell>
                        <TableCell>{credit.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Market Info Sidebar */}
          <div className="space-y-6">
            {/* Market Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Market Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div>
                      <p className="text-sm">TechCorp Industries purchased 45.6 tons</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                    <div>
                      <p className="text-sm">New credits available from Site NGO-2024-007</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-chart-3 rounded-full mt-2" />
                    <div>
                      <p className="text-sm">Green Energy Ltd purchased 67.3 tons</p>
                      <p className="text-xs text-muted-foreground">2 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Buyers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Buyers</CardTitle>
                <CardDescription>Leading carbon credit purchasers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Building className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">TechCorp Industries</p>
                        <p className="text-xs text-muted-foreground">Technology</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">1,247 tons</p>
                      <p className="text-xs text-muted-foreground">$31,175</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                        <Building className="w-4 h-4 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Green Energy Ltd</p>
                        <p className="text-xs text-muted-foreground">Energy</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">892 tons</p>
                      <p className="text-xs text-muted-foreground">$22,300</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-chart-3/10 rounded-full flex items-center justify-center">
                        <Building className="w-4 h-4 text-chart-3" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">EcoManufacturing</p>
                        <p className="text-xs text-muted-foreground">Manufacturing</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">634 tons</p>
                      <p className="text-xs text-muted-foreground">$16,484</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Market Info */}
            <Card>
              <CardHeader>
                <CardTitle>Market Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Market Cap</span>
                  <span className="font-medium">$324,192</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">24h Volume</span>
                  <span className="font-medium">156.7 tons</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Price Range</span>
                  <span className="font-medium">$24.00 - $26.50</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Active Buyers</span>
                  <span className="font-medium">23</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
