import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { CalendarCheck, CreditCard, Check } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { insertBookingSchema } from "@shared/schema";
import type { Package } from "@shared/schema";
import type { z } from "zod";

type BookingFormData = z.infer<typeof insertBookingSchema>;

export default function Booking() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [availabilityStatus, setAvailabilityStatus] = useState<string | null>(null);
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);

  const { data: packages } = useQuery<Package[]>({
    queryKey: ["/api/packages"],
  });

  const form = useForm<BookingFormData>({
    resolver: zodResolver(insertBookingSchema),
    defaultValues: {
      packageId: "",
      fullName: "",
      email: "",
      phone: "",
      numberOfTravelers: 1,
      departureDate: "",
      returnDate: "",
      specialRequests: "",
      totalPrice: 0,
    },
  });

  const selectedPackageId = form.watch("packageId");
  const numberOfTravelers = form.watch("numberOfTravelers");
  const departureDate = form.watch("departureDate");

  const selectedPackage = packages?.find(pkg => pkg.id === selectedPackageId);

  // Update total price when package or travelers change
  const totalPrice = selectedPackage ? selectedPackage.price * numberOfTravelers : 0;
  form.setValue("totalPrice", totalPrice);

  const bookingMutation = useMutation({
    mutationFn: (data: BookingFormData) => 
      apiRequest("POST", "/api/bookings", data),
    onSuccess: async (response) => {
      const booking = await response.json();
      toast({
        title: "Booking Confirmed!",
        description: `Your booking (ID: ${booking.id.slice(0, 8)}) has been confirmed. We'll contact you shortly with more details.`,
      });
      form.reset();
      setAvailabilityStatus(null);
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
    },
    onError: (error: any) => {
      toast({
        title: "Booking Failed",
        description: error.message || "There was an error processing your booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const checkAvailability = async () => {
    if (!selectedPackageId || !departureDate || !numberOfTravelers) {
      toast({
        title: "Missing Information",
        description: "Please select a package, departure date, and number of travelers to check availability.",
        variant: "destructive",
      });
      return;
    }

    setIsCheckingAvailability(true);
    try {
      const response = await apiRequest("POST", "/api/availability", {
        packageId: selectedPackageId,
        departureDate,
        numberOfTravelers,
      });
      const result = await response.json();
      setAvailabilityStatus(result.available ? "available" : "unavailable");
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to check availability. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  return (
    <section id="booking" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bold text-3xl sm:text-4xl text-[hsl(var(--text-dark))] mb-4">
            Book Your Adventure
          </h2>
          <p className="text-lg text-gray-600">
            Complete your booking with our streamlined reservation system
          </p>
        </div>

        <Card className="bg-[hsl(var(--light-background))] rounded-xl shadow-lg p-8">
          {/* Step indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-[hsl(var(--primary))] text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  1
                </div>
                <span className="ml-2 text-sm font-medium text-[hsl(var(--text-dark))]">
                  Package
                </span>
              </div>
              <div className="w-8 h-0.5 bg-[hsl(var(--primary))]" />
              <div className="flex items-center">
                <div className="w-8 h-8 bg-[hsl(var(--primary))] text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  2
                </div>
                <span className="ml-2 text-sm font-medium text-[hsl(var(--text-dark))]">
                  Dates
                </span>
              </div>
              <div className="w-8 h-0.5 bg-[hsl(var(--primary))]" />
              <div className="flex items-center">
                <div className="w-8 h-8 bg-[hsl(var(--primary))] text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  3
                </div>
                <span className="ml-2 text-sm font-medium text-[hsl(var(--text-dark))]">
                  Details
                </span>
              </div>
            </div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="packageId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                        Selected Package
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose your package" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {packages?.map((pkg) => (
                            <SelectItem key={pkg.id} value={pkg.id}>
                              {pkg.name} - ${pkg.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="numberOfTravelers"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                        Number of Travelers
                      </FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(parseInt(value))}
                        value={field.value.toString()}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1">1 Traveler</SelectItem>
                          <SelectItem value="2">2 Travelers</SelectItem>
                          <SelectItem value="3">3 Travelers</SelectItem>
                          <SelectItem value="4">4 Travelers</SelectItem>
                          <SelectItem value="5">5+ Travelers</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="departureDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                        Departure Date
                      </FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="returnDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                        Return Date
                      </FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Availability checker */}
              <Card className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <CalendarCheck className="w-5 h-5 text-success mr-2" />
                    <span className="text-sm font-medium text-[hsl(var(--text-dark))]">
                      Real-time Availability
                    </span>
                  </div>
                  <Button
                    type="button"
                    onClick={checkAvailability}
                    disabled={isCheckingAvailability}
                    variant="ghost"
                    className="text-[hsl(var(--primary))] hover:text-[hsl(var(--primary))]/80 text-sm font-medium"
                  >
                    {isCheckingAvailability ? "Checking..." : "Check Now"}
                  </Button>
                </div>
                {availabilityStatus && (
                  <div className="mt-2">
                    <div className={`flex items-center text-sm ${
                      availabilityStatus === "available" ? "text-success" : "text-destructive"
                    }`}>
                      <Check className="w-4 h-4 mr-2" />
                      <span>
                        {availabilityStatus === "available"
                          ? "Available for selected dates"
                          : "Not available for selected dates"}
                      </span>
                    </div>
                  </div>
                )}
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                        Email Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="your.email@example.com"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                      Phone Number
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="+62 123 456 7890"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="specialRequests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold text-[hsl(var(--text-dark))]">
                      Special Requests
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder="Any special requirements or requests for your trip..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Booking summary */}
              {selectedPackage && (
                <Card className="bg-white rounded-lg p-6 border border-gray-200">
                  <h4 className="font-semibold text-lg text-[hsl(var(--text-dark))] mb-4">
                    Booking Summary
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Package:</span>
                      <span className="font-medium">{selectedPackage.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-medium">{selectedPackage.duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Travelers:</span>
                      <span className="font-medium">
                        {numberOfTravelers} {numberOfTravelers === 1 ? "Traveler" : "Travelers"}
                      </span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                      <div className="flex justify-between font-semibold">
                        <span>Total Price:</span>
                        <span className="text-[hsl(var(--primary))] text-lg">
                          ${totalPrice}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  disabled={bookingMutation.isPending}
                  className="flex-1 btn-primary font-semibold py-4 px-6 transition-colors transform hover:scale-105"
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  {bookingMutation.isPending ? "Processing..." : "Complete Booking"}
                </Button>
              </div>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
