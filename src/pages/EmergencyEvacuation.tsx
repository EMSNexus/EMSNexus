import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";

const EmergencyEvacuation: React.FC = () => {
  const [pickupLocation, setPickupLocation] = useState<string>("");
  const [destinationLocation, setDestinationLocation] = useState<string>("");
  const [distance, setDistance] = useState<number | null>(null);
  const [cost, setCost] = useState<number | null>(null);

  // Placeholder for distance calculation - in a real app, this would use a Maps API
  const calculateDistance = (loc1: string, loc2: string): number => {
    // Simulate distance based on input length for demonstration
    // In a real application, this would involve a call to a mapping service API
    const simulatedDistance = (loc1.length + loc2.length) * 5; // Example: 5km per character
    return Math.max(10, simulatedDistance); // Minimum 10km for a reasonable distance
  };

  const handleCalculateCost = () => {
    if (!pickupLocation || !destinationLocation) {
      showError("Please provide both pickup and destination locations.");
      return;
    }

    const calculatedDistance = calculateDistance(pickupLocation, destinationLocation);
    const calculatedCost = 5000 + (calculatedDistance * 180); // Ksh 5,000 + (distance in km × Ksh 180)

    setDistance(calculatedDistance);
    setCost(calculatedCost);
    showSuccess("Cost calculated successfully!");
  };

  return (
    <div className="flex justify-center items-center py-8">
      <Card className="w-full max-w-md">
        <CardHeader className="bg-ems-dark-blue text-white rounded-t-lg">
          <CardTitle className="text-center text-ems-gold text-2xl">Emergency Evacuation</CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="pickup">Pickup Location</Label>
            <Input
              id="pickup"
              placeholder="Enter pickup location or share GPS"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="border-ems-dark-blue focus:border-ems-gold"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination">Destination Location</Label>
            <Input
              id="destination"
              placeholder="Enter destination hospital/location"
              value={destinationLocation}
              onChange={(e) => setDestinationLocation(e.target.value)}
              className="border-ems-dark-blue focus:border-ems-gold"
            />
          </div>
          <Button
            onClick={handleCalculateCost}
            className="w-full bg-ems-gold text-ems-dark-blue hover:bg-ems-gold/90 font-bold"
          >
            Calculate Cost
          </Button>

          {cost !== null && distance !== null && (
            <div className="mt-6 p-4 border border-ems-gold rounded-md bg-ems-gold/10 text-center">
              <p className="text-lg font-semibold text-ems-dark-blue">
                Estimated Distance: <span className="text-ems-gold">{distance.toFixed(2)} km</span>
              </p>
              <p className="text-2xl font-bold text-ems-dark-blue mt-2">
                Total Cost: <span className="text-ems-gold">Ksh {cost.toLocaleString()}</span>
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyEvacuation;