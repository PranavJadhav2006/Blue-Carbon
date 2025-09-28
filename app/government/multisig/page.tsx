import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Users, CheckCircle, Clock, Shield, FileCheck } from "lucide-react"
import Link from "next/link"

export default function MultiSigVerification() {
  const multiSigSites = [
    {
      id: "NGO-2024-012",
      name: "Large Scale Forest Restoration",
      ngo: "Global Forest Initiative",
      area: "150.5 ha",
      requiredSignatures: 3,
      currentSignatures: 2,
      officers: [
        { name: "Officer Johnson", signed: true, date: "2024-01-19" },
        { name: "Officer Smith", signed: true, date: "2024-01-20" },
        { name: "Senior Officer Davis", signed: false, date: null },
      ],
      estimatedCredits: 450.2,
      priority: "high",
    },
    {
      id: "NGO-2024-011",
      name: "Coastal Mangrove Protection",
      ngo: "Marine Conservation Society",
      area: "89.3 ha",
      requiredSignatures: 3,
      currentSignatures: 1,
      officers: [
        { name: "Officer Wilson", signed: true, date: "2024-01-18" },
        { name: "Officer Brown", signed: false, date: null },
        { name: "Senior Officer Davis", signed: false, date: null },
      ],
      estimatedCredits: 267.8,
      priority: "medium",
    },
  ]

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
            <h1 className="text-xl font-bold">Multi-Signature Verification</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Multi-Sig</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-2">{multiSigSites.length}</div>
              <div className="flex items-center gap-2 mt-2">
                <Clock className="w-3 h-3 text-chart-2" />
                <div className="text-xs text-muted-foreground">Awaiting signatures</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Your Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">1</div>
              <div className="flex items-center gap-2 mt-2">
                <FileCheck className="w-3 h-3 text-accent" />
                <div className="text-xs text-muted-foreground">Requires your signature</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Completed This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">18</div>
              <div className="flex items-center gap-2 mt-2">
                <CheckCircle className="w-3 h-3 text-primary" />
                <div className="text-xs text-muted-foreground">Multi-sig approvals</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Credits</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-3">718</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="text-xs text-muted-foreground">Tons pending approval</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Multi-Sig Sites */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Sites Requiring Multi-Signature Approval
            </CardTitle>
            <CardDescription>Large-scale projects requiring approval from multiple officers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {multiSigSites.map((site) => (
                <Card key={site.id} className="border-l-4 border-l-chart-2">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{site.name}</h3>
                          <Badge variant={site.priority === "high" ? "destructive" : "default"} className="text-xs">
                            {site.priority} priority
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground mb-4">
                          <div>
                            Site ID: <span className="text-foreground font-medium">{site.id}</span>
                          </div>
                          <div>
                            NGO: <span className="text-foreground font-medium">{site.ngo}</span>
                          </div>
                          <div>
                            Area: <span className="text-foreground font-medium">{site.area}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Est. Carbon Credits</div>
                        <div className="text-lg font-bold text-chart-3">{site.estimatedCredits} tons</div>
                      </div>
                    </div>

                    {/* Signature Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Approval Progress</span>
                        <span className="text-sm text-muted-foreground">
                          {site.currentSignatures}/{site.requiredSignatures} signatures
                        </span>
                      </div>
                      <Progress value={(site.currentSignatures / site.requiredSignatures) * 100} className="h-2 mb-3" />
                    </div>

                    {/* Officer Signatures */}
                    <div className="space-y-3 mb-4">
                      <h4 className="text-sm font-medium">Required Signatures:</h4>
                      {site.officers.map((officer, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                officer.signed ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {officer.signed ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                            </div>
                            <div>
                              <p className="font-medium">{officer.name}</p>
                              {officer.signed && officer.date && (
                                <p className="text-xs text-muted-foreground">Signed: {officer.date}</p>
                              )}
                            </div>
                          </div>
                          <div>
                            {officer.signed ? (
                              <Badge variant="default" className="bg-primary text-primary-foreground">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Signed
                              </Badge>
                            ) : (
                              <Badge variant="outline">
                                <Clock className="w-3 h-3 mr-1" />
                                Pending
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <Link href={`/government/verification/${site.id}`}>
                        <Button variant="outline" size="sm">
                          Review Details
                        </Button>
                      </Link>
                      {!site.officers.find((o) => o.name === "Senior Officer Davis")?.signed && (
                        <Button size="sm">
                          <Shield className="w-4 h-4 mr-2" />
                          Add Your Signature
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Multi-Sig Process Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Multi-Signature Process</CardTitle>
            <CardDescription>Understanding the approval workflow for large-scale projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileCheck className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-medium mb-2">Initial Review</h4>
                <p className="text-sm text-muted-foreground">First officer completes standard verification process</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-medium mb-2">Multi-Signature</h4>
                <p className="text-sm text-muted-foreground">Additional officers review and sign for large projects</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-chart-3/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="w-6 h-6 text-chart-3" />
                </div>
                <h4 className="font-medium mb-2">Final Approval</h4>
                <p className="text-sm text-muted-foreground">Site approved and carbon credits issued</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
