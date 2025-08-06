import { 
  type Destination, type InsertDestination,
  type Package, type InsertPackage,
  type Booking, type InsertBooking,
  type ContactMessage, type InsertContactMessage
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Destinations
  getDestinations(): Promise<Destination[]>;
  getDestination(id: string): Promise<Destination | undefined>;
  createDestination(destination: InsertDestination): Promise<Destination>;

  // Packages
  getPackages(): Promise<Package[]>;
  getPackage(id: string): Promise<Package | undefined>;
  createPackage(pkg: InsertPackage): Promise<Package>;

  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;

  // Contact Messages
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;

  // Availability checking
  checkAvailability(packageId: string, departureDate: string, numberOfTravelers: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private destinations: Map<string, Destination> = new Map();
  private packages: Map<string, Package> = new Map();
  private bookings: Map<string, Booking> = new Map();
  private contactMessages: Map<string, ContactMessage> = new Map();

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // Seed destinations
    const destinationsData: InsertDestination[] = [
      {
        name: "Mount Bromo",
        description: "Sunrise adventures at the iconic volcanic crater",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        isPopular: true,
        isNew: false,
      },
      {
        name: "Batu City",
        description: "Apple orchards and cool mountain air",
        imageUrl: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        isPopular: false,
        isNew: false,
      },
      {
        name: "Old Town",
        description: "Heritage walks through colonial architecture",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        isPopular: false,
        isNew: false,
      },
      {
        name: "Coban Sewu",
        description: "Spectacular waterfall trekking adventure",
        imageUrl: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        isPopular: false,
        isNew: true,
      },
    ];

    destinationsData.forEach((dest) => {
      const id = randomUUID();
      const destination: Destination = { ...dest, id };
      this.destinations.set(id, destination);
    });

    // Seed packages
    const packagesData: InsertPackage[] = [
      {
        name: "Essential Explorer",
        description: "Perfect for first-time visitors wanting to experience Malang's highlights in 3 days",
        price: 299,
        duration: "3 Days / 2 Nights",
        imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        features: [
          "3 Days / 2 Nights accommodation",
          "Mount Bromo sunrise tour",
          "Malang city heritage walk",
          "Local guide & transportation"
        ],
        category: "essential",
        isPopular: false,
      },
      {
        name: "Premium Adventure",
        description: "Complete 5-day journey including exclusive experiences and luxury accommodations",
        price: 599,
        duration: "5 Days / 4 Nights",
        imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        features: [
          "5 Days / 4 Nights luxury hotels",
          "Mount Bromo & Semeru trekking",
          "Coban Sewu waterfall adventure",
          "Cultural cooking class",
          "Private guide & premium transport"
        ],
        category: "premium",
        isPopular: true,
      },
      {
        name: "Luxury Escape",
        description: "Ultimate 7-day luxury experience with private accommodations and exclusive access",
        price: 1299,
        duration: "7 Days / 6 Nights",
        imageUrl: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        features: [
          "7 Days / 6 Nights private villa",
          "Helicopter Mount Bromo tour",
          "Private spa treatments",
          "Exclusive cultural experiences",
          "24/7 concierge service"
        ],
        category: "luxury",
        isPopular: false,
      },
    ];

    packagesData.forEach((pkg) => {
      const id = randomUUID();
      const packageObj: Package = { ...pkg, id };
      this.packages.set(id, packageObj);
    });
  }

  // Destinations
  async getDestinations(): Promise<Destination[]> {
    return Array.from(this.destinations.values());
  }

  async getDestination(id: string): Promise<Destination | undefined> {
    return this.destinations.get(id);
  }

  async createDestination(destination: InsertDestination): Promise<Destination> {
    const id = randomUUID();
    const newDestination: Destination = { ...destination, id };
    this.destinations.set(id, newDestination);
    return newDestination;
  }

  // Packages
  async getPackages(): Promise<Package[]> {
    return Array.from(this.packages.values());
  }

  async getPackage(id: string): Promise<Package | undefined> {
    return this.packages.get(id);
  }

  async createPackage(pkg: InsertPackage): Promise<Package> {
    const id = randomUUID();
    const newPackage: Package = { ...pkg, id };
    this.packages.set(id, newPackage);
    return newPackage;
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const newBooking: Booking = { 
      ...booking, 
      id,
      status: "confirmed",
      createdAt: new Date()
    };
    this.bookings.set(id, newBooking);
    return newBooking;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.status = status;
      this.bookings.set(id, booking);
      return booking;
    }
    return undefined;
  }

  // Contact Messages
  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const newMessage: ContactMessage = { 
      ...message, 
      id,
      createdAt: new Date()
    };
    this.contactMessages.set(id, newMessage);
    return newMessage;
  }

  // Availability checking
  async checkAvailability(packageId: string, departureDate: string, numberOfTravelers: number): Promise<boolean> {
    // Simple availability logic - check if there are too many bookings on the same date
    const existingBookings = Array.from(this.bookings.values())
      .filter(booking => 
        booking.packageId === packageId && 
        booking.departureDate === departureDate &&
        booking.status === "confirmed"
      );
    
    const totalTravelers = existingBookings.reduce((sum, booking) => sum + booking.numberOfTravelers, 0);
    
    // Assume max capacity of 20 travelers per package per date
    return (totalTravelers + numberOfTravelers) <= 20;
  }
}

export const storage = new MemStorage();
