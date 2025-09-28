import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-border">
      <div className="container mx-auto max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold">CarbonTrack</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional carbon monitoring and plantation verification platform.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>support@carbontrack.gov</p>
              <p>+1 (555) 123-4567</p>
              <p>Environmental Monitoring Division</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Documentation</p>
              <p>API Reference</p>
              <p>Training Materials</p>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 CarbonTrack. All rights reserved. Government of Environmental Protection.</p>
        </div>
      </div>
    </footer>
  );
}
