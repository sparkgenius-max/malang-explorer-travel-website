import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";

export default function Hero() {
  const [searchData, setSearchData] = useState({
    destination: "",
    checkIn: "",
    guests: "",
  });

  const handleSearch = () => {
    // Scroll to destinations section
    const element = document.getElementById("destinations");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
        }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-40" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
          Discover the Magic of{" "}
          <span className="text-[hsl(var(--secondary))]">Malang</span>
        </h1>
        <p className="text-xl sm:text-2xl text-white mb-8 font-light">
          Explore East Java's cultural heart with our curated travel experiences
        </p>

        {/* Quick destination search */}
        <Card className="bg-white rounded-lg shadow-2xl p-6 max-w-2xl mx-auto">
          <h3 className="font-semibold text-lg text-[hsl(var(--text-dark))] mb-4">
            Where would you like to go?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[hsl(var(--text-dark))]">
                Destination
              </Label>
              <Select
                value={searchData.destination}
                onValueChange={(value) =>
                  setSearchData((prev) => ({ ...prev, destination: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bromo">Bromo Tengger Semeru</SelectItem>
                  <SelectItem value="batu">Batu City</SelectItem>
                  <SelectItem value="oldtown">Malang Old Town</SelectItem>
                  <SelectItem value="coban">Coban Sewu Waterfall</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[hsl(var(--text-dark))]">
                Check-in
              </Label>
              <Input
                type="date"
                value={searchData.checkIn}
                onChange={(e) =>
                  setSearchData((prev) => ({ ...prev, checkIn: e.target.value }))
                }
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium text-[hsl(var(--text-dark))]">
                Guests
              </Label>
              <Select
                value={searchData.guests}
                onValueChange={(value) =>
                  setSearchData((prev) => ({ ...prev, guests: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3-5">3-5 Guests</SelectItem>
                  <SelectItem value="6+">6+ Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button
            onClick={handleSearch}
            className="w-full mt-6 btn-primary font-semibold py-3 px-6 transition-all duration-200 transform hover:scale-105"
          >
            <Search className="w-4 h-4 mr-2" />
            Search Adventures
          </Button>
        </Card>
      </div>
    </section>
  );
}
