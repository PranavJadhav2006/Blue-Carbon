// Data management utilities for carbon monitoring dashboard

export interface PlantationSite {
  id: string
  name: string
  location: {
    lat: number
    lng: number
    address: string
  }
  area: number // in hectares
  treesPlanted: number
  carbonCaptured: number // tons CO2
  status: "pending" | "under-review" | "approved" | "rejected"
  submittedBy: string
  submittedDate: string
  verificationDate?: string
  verifiedBy?: string
  documents: string[]
  photos: string[]
}

export interface CarbonMetrics {
  totalCaptured: number
  monthlyCapture: number
  projectedAnnual: number
  efficiency: number
}

export interface VerificationStats {
  pending: number
  underReview: number
  approved: number
  rejected: number
  total: number
}

// Mock data generators
export function generateMockSites(count: number): PlantationSite[] {
  const sites: PlantationSite[] = []
  const statuses: PlantationSite["status"][] = ["pending", "under-review", "approved", "rejected"]
  const locations = [
    { lat: 28.6139, lng: 77.209, address: "New Delhi, India" },
    { lat: 19.076, lng: 72.8777, address: "Mumbai, Maharashtra" },
    { lat: 13.0827, lng: 80.2707, address: "Chennai, Tamil Nadu" },
    { lat: 22.5726, lng: 88.3639, address: "Kolkata, West Bengal" },
    { lat: 12.9716, lng: 77.5946, address: "Bangalore, Karnataka" },
  ]

  for (let i = 0; i < count; i++) {
    const location = locations[i % locations.length]
    sites.push({
      id: `site-${i + 1}`,
      name: `Plantation Site ${i + 1}`,
      location: {
        ...location,
        lat: location.lat + (Math.random() - 0.5) * 0.1,
        lng: location.lng + (Math.random() - 0.5) * 0.1,
      },
      area: Math.floor(Math.random() * 50) + 10,
      treesPlanted: Math.floor(Math.random() * 5000) + 1000,
      carbonCaptured: Math.floor(Math.random() * 100) + 20,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      submittedBy: `NGO ${i + 1}`,
      submittedDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      documents: [`document-${i + 1}.pdf`, `survey-${i + 1}.pdf`],
      photos: [`photo-${i + 1}.jpg`, `aerial-${i + 1}.jpg`],
    })
  }

  return sites
}

export function calculateCarbonMetrics(sites: PlantationSite[]): CarbonMetrics {
  const approvedSites = sites.filter((site) => site.status === "approved")
  const totalCaptured = approvedSites.reduce((sum, site) => sum + site.carbonCaptured, 0)

  return {
    totalCaptured,
    monthlyCapture: Math.floor(totalCaptured / 12),
    projectedAnnual: Math.floor(totalCaptured * 1.2),
    efficiency: Math.floor((approvedSites.length / sites.length) * 100),
  }
}

export function calculateVerificationStats(sites: PlantationSite[]): VerificationStats {
  const stats = sites.reduce(
    (acc, site) => {
      acc[site.status === "under-review" ? "underReview" : site.status]++
      acc.total++
      return acc
    },
    {
      pending: 0,
      underReview: 0,
      approved: 0,
      rejected: 0,
      total: 0,
    },
  )

  return stats
}

export function formatCarbonAmount(amount: number): string {
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}k tons`
  }
  return `${amount} tons`
}

export function formatArea(area: number): string {
  return `${area} hectares`
}

export function getStatusColor(status: PlantationSite["status"]): string {
  switch (status) {
    case "approved":
      return "text-green-400"
    case "pending":
      return "text-yellow-400"
    case "under-review":
      return "text-blue-400"
    case "rejected":
      return "text-red-400"
    default:
      return "text-muted-foreground"
  }
}

export function getStatusBadgeVariant(
  status: PlantationSite["status"],
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "approved":
      return "default"
    case "pending":
      return "secondary"
    case "under-review":
      return "outline"
    case "rejected":
      return "destructive"
    default:
      return "secondary"
  }
}
