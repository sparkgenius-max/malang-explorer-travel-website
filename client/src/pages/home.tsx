import Header from "@/components/header";
import Hero from "@/components/hero";
import Destinations from "@/components/destinations";
import Packages from "@/components/packages";
import Booking from "@/components/booking";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Destinations />
        <Packages />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
