import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Shield, MapPin, BarChart3, Users, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
            <Badge className="mb-4" variant="outline">
              Professional Carbon Monitoring Platform
            </Badge>
            <h2 className="text-5xl md:text-6xl font-bold text-balance mb-6">
              Monitor. Verify. <span className="text-primary">Sustain.</span>
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto mb-8">
              Streamline plantation verification and carbon credit management with our comprehensive dashboard designed
              for NGOs and Government officers.
            </p>
          </div>

          {/* Login Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/login?role=ngo">
              <Button size="lg" className="w-full sm:w-auto min-w-48">
                <Users className="w-5 h-5 mr-2" />
                NGO Login
              </Button>
            </Link>
            <Link href="/login?role=government">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto min-w-48">
                <Shield className="w-5 h-5 mr-2" />
                Government Login
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">2,847</div>
              <div className="text-sm text-muted-foreground">Sites Monitored</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-1">1,234</div>
              <div className="text-sm text-muted-foreground">Verified Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-chart-3 mb-1">45.2K</div>
              <div className="text-sm text-muted-foreground">Carbon Credits</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Comprehensive Monitoring Platform</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Advanced tools for plantation tracking, satellite analysis, and carbon credit verification
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <MapPin className="w-8 h-8 text-primary mb-2" />
                <CardTitle>Interactive Mapping</CardTitle>
                <CardDescription>Real-time site boundaries with color-coded status tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    KML/GeoJSON support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Satellite imagery integration
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Multi-layer visualization
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="w-8 h-8 text-accent mb-2" />
                <CardTitle>AI-Powered Analytics</CardTitle>
                <CardDescription>NDVI, canopy cover, and biomass index calculations</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    Automated NDVI analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    Canopy coverage metrics
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-accent" />
                    Biomass index tracking
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="w-8 h-8 text-secondary mb-2" />
                <CardTitle>Multi-Sig Verification</CardTitle>
                <CardDescription>Secure approval process with multiple officer sign-offs</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    Multi-level approvals
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    Audit trail tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    Secure verification
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
