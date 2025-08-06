import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import type { Package } from "@shared/schema";

interface PackagesProps {
  onSelectPackage?: (packageId: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  const { data: packages, isLoading } = useQuery<Package[]>({
    queryKey: ["/api/packages"],
  });

  const handleSelectPackage = (packageId: string) => {
    if (onSelectPackage) {
      onSelectPackage(packageId);
    }
    // Scroll to booking section
    const element = document.getElementById("booking");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (isLoading) {
    return (
      <section id="packages" className="py-16 bg-[hsl(var(--light-background))]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-bold text-3xl sm:text-4xl text-[hsl(var(--text-dark))] mb-4">
              Travel Packages
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-t-xl" />
                <CardContent className="p-6">
                  <div className="bg-gray-200 h-6 rounded mb-3" />
                  <div className="bg-gray-200 h-4 rounded mb-4" />
                  <div className="space-y-2">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="bg-gray-200 h-3 rounded" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="packages" className="py-16 bg-[hsl(var(--light-background))]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bold text-3xl sm:text-4xl text-[hsl(var(--text-dark))] mb-4">
            Travel Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully crafted packages designed to give you the best
            Malang experience
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages?.map((pkg) => (
            <Card
              key={pkg.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden card-hover relative"
            >
              {pkg.isPopular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-[hsl(var(--secondary))] text-white">
                    Most Popular
                  </Badge>
                </div>
              )}

              <img
                src={pkg.imageUrl}
                alt={pkg.name}
                className="w-full h-48 object-cover"
              />

              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-xl text-[hsl(var(--text-dark))]">
                    {pkg.name}
                  </h3>
                  <span className="text-[hsl(var(--primary))] font-bold text-lg">
                    ${pkg.price}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{pkg.description}</p>

                <div className="space-y-2 mb-6">
                  {pkg.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <Check className="w-4 h-4 text-success mr-2" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => handleSelectPackage(pkg.id)}
                  className={`w-full font-semibold py-3 px-6 rounded-lg transition-colors ${
                    pkg.category === "essential"
                      ? "btn-primary"
                      : pkg.category === "premium"
                      ? "btn-secondary"
                      : "btn-accent"
                  }`}
                >
                  Select Package
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
