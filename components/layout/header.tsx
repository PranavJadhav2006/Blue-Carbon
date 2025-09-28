import { Badge } from "@/components/ui/badge";
import { Leaf } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">CarbonTrack</h1>
              <p className="text-sm text-muted-foreground">Monitoring & Verification</p>
            </div>
          </div>
          <Badge variant="secondary" className="hidden md:flex">
            Government Certified
          </Badge>
        </div>
      </div>
    </header>
  );
}
