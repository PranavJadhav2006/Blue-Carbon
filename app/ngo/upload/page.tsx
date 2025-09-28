import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Upload, MapPin, Camera, FileText, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function UploadSite() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/ngo" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <div className="h-4 w-px bg-border" />
            <h1 className="text-xl font-bold">Upload New Site</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Site Boundary Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Site Boundary
                </CardTitle>
                <CardDescription>Upload KML or GeoJSON file defining your plantation site boundaries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Upload Boundary File</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop your KML or GeoJSON file here, or click to browse
                  </p>
                  <Button variant="outline">Choose File</Button>
                  <p className="text-xs text-muted-foreground mt-2">Supported formats: .kml, .geojson (Max 10MB)</p>
                </div>
              </CardContent>
            </Card>

            {/* Photos Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Site Photos
                </CardTitle>
                <CardDescription>Upload before and after plantation photos for verification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Before Plantation</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">Upload before photos</p>
                      <Button variant="outline" size="sm">
                        Choose Files
                      </Button>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium mb-2 block">After Plantation</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                      <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">Upload after photos</p>
                      <Button variant="outline" size="sm">
                        Choose Files
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Site Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Site Details
                </CardTitle>
                <CardDescription>Provide detailed information about your plantation project</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="site-name">Site name / Project name</Label>
                    <Input id="site-name" placeholder="e.g., Coastal Mangrove Restoration" />
                  </div>
                  <div>
                    <Label htmlFor="plantation-date">Plantation/restoration start date</Label>
                    <Input id="plantation-date" type="date" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="location-description">Location description (district, village, landmark)</Label>
                  <Textarea id="location-description" placeholder="e.g., Sundarbans, Bali Island, near the forest office" />
                </div>
                <div>
                  <Label htmlFor="area">Area size (in hectares or acres)</Label>
                  <Input id="area" type="text" placeholder="e.g., 15.2 hectares" />
                </div>
              </CardContent>
            </Card>

            {/* Species Information */}
            <Card>
              <CardHeader>
                <CardTitle>Species Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="species">Tree species planted (common name + scientific name if possible)</Label>
                  <Textarea id="species" placeholder="e.g., Sundari (Heritiera fomes), Gewa (Excoecaria agallocha)" />
                </div>
                <div>
                  <Label htmlFor="saplings-planted">Number of saplings planted</Label>
                  <Input id="saplings-planted" type="number" placeholder="e.g., 15000" />
                </div>
              </CardContent>
            </Card>

            {/* Plantation/Restoration Data */}
            <Card>
              <CardHeader>
                <CardTitle>Plantation/Restoration Data</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="plantation-density">Plantation density (saplings per hectare)</Label>
                  <Input id="plantation-density" type="number" placeholder="e.g., 1000" />
                </div>
                <div>
                  <Label htmlFor="plantation-type">Type of plantation</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select plantation type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mangroves">Mangroves</SelectItem>
                      <SelectItem value="agroforestry">Agroforestry</SelectItem>
                      <SelectItem value="mixed-forest">Mixed Forest</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="management-practices">Management practices (fencing, protection, irrigation, etc.)</Label>
                  <Textarea id="management-practices" placeholder="e.g., Fencing installed, regular watering for the first 6 months" />
                </div>
              </CardContent>
            </Card>

            {/* Supporting Evidence */}
            <Card>
              <CardHeader>
                <CardTitle>Supporting Evidence</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Photos of plantation (before & after)</Label>
                  <p className="text-sm text-muted-foreground">Please upload photos in the "Site Photos" section above.</p>
                </div>
                <div>
                  <Label htmlFor="ground-truth-data">Ground-truth data (sample survival rate, girth/height of saplings in field visits)</Label>
                  <Textarea id="ground-truth-data" placeholder="e.g., Sample plot A: 95% survival, avg height 1.5m. Sample plot B: 92% survival, avg height 1.4m" />
                </div>
              </CardContent>
            </Card>

            {/* Progress & Maintenance Logs */}
            <Card>
              <CardHeader>
                <CardTitle>Progress & Maintenance Logs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="survival-rate-updates">Survival rate updates (e.g., 3-month, 6-month, 1-year checks)</Label>
                  <Textarea id="survival-rate-updates" placeholder="e.g., 3-month check: 98% survival. 6-month check: 95% survival." />
                </div>
                <div>
                  <Label htmlFor="community-participation">Community participation notes (if local people involved)</Label>
                  <Textarea id="community-participation" placeholder="e.g., 50 local community members involved in planting." />
                </div>
              </CardContent>
            </Card>

            {/* Carbon Data (Optional at NGO side) */}
            <Card>
              <CardHeader>
                <CardTitle>Carbon Data (Optional)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="carbon-estimates">Self-reported estimates of biomass or carbon storage (if available)</Label>
                  <Textarea id="carbon-estimates" placeholder="e.g., Estimated 10 tons of CO2e sequestered per year." />
                </div>
                <div>
                  <Label htmlFor="past-reports">Past reports or studies from local agencies</Label>
                  <Textarea id="past-reports" placeholder="e.g., Link to or summary of past reports." />
                </div>
              </CardContent>
            </Card>

            {/* NGO Metadata */}
            <Card>
              <CardHeader>
                <CardTitle>NGO Metadata</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="ngo-name">NGO name & registration number</Label>
                  <Input id="ngo-name" placeholder="e.g., Green Earth Foundation (Reg: 12345)" />
                </div>
                <div>
                  <Label htmlFor="contact-person">Contact person details</Label>
                  <Input id="contact-person" placeholder="e.g., John Doe, john.doe@greenearth.org" />
                </div>
                <div>
                  <Label htmlFor="partner-orgs">Partner organizations (if any)</Label>
                  <Input id="partner-orgs" placeholder="e.g., Local government, other NGOs" />
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button size="lg" className="min-w-32">
                Submit Site for Review
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upload Guidelines */}
            <Card>
              <CardHeader>
                <CardTitle>Upload Guidelines</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Boundary Files</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Use KML or GeoJSON format</li>
                    <li>• Ensure accurate GPS coordinates</li>
                    <li>• Maximum file size: 10MB</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2">Photo Requirements</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• High resolution (min 1920x1080)</li>
                    <li>• Clear visibility of site</li>
                    <li>• Include GPS metadata if possible</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2">Documentation</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Accurate species information</li>
                    <li>• Precise planting dates</li>
                    <li>• Detailed project notes</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Processing Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Review Process</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                      1
                    </div>
                    <div>
                      <p className="font-medium text-sm">Initial Submission</p>
                      <p className="text-xs text-muted-foreground">Upload complete</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">
                      2
                    </div>
                    <div>
                      <p className="font-medium text-sm">Document Review</p>
                      <p className="text-xs text-muted-foreground">2-3 business days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">
                      3
                    </div>
                    <div>
                      <p className="font-medium text-sm">Satellite Analysis</p>
                      <p className="text-xs text-muted-foreground">1-2 business days</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-sm font-medium">
                      4
                    </div>
                    <div>
                      <p className="font-medium text-sm">Final Verification</p>
                      <p className="text-xs text-muted-foreground">1 business day</p>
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
