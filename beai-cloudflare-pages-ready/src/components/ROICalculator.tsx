import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

export default function ROICalculator() {
  const [monthlyLeads, setMonthlyLeads] = useState([100]);
  const [currentResponseTime, setCurrentResponseTime] = useState([4]);
  const [bookingRate, setBookingRate] = useState([20]);
  const [avgBookingValue, setAvgBookingValue] = useState([500]);

  // Calculate improvements with BE.AI
  const improvedResponseTime = 0.02; // ~60 seconds = 0.02 hours
  const responseTimeImprovement = Math.max(0, (currentResponseTime[0] - improvedResponseTime) / currentResponseTime[0]);
  const bookingRateImprovement = Math.min(0.4, responseTimeImprovement * 0.6); // Up to 40% improvement
  const newBookingRate = bookingRate[0] + (bookingRate[0] * bookingRateImprovement);
  
  const currentMonthlyRevenue = monthlyLeads[0] * (bookingRate[0] / 100) * avgBookingValue[0];
  const improvedMonthlyRevenue = monthlyLeads[0] * (newBookingRate / 100) * avgBookingValue[0];
  const monthlyIncrease = improvedMonthlyRevenue - currentMonthlyRevenue;
  const roiPercentage = Math.round((monthlyIncrease / 1000) * 100); // Assuming £1k monthly cost

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-4">
            Calculate Your ROI
          </h2>
          <p className="text-xl text-foreground">
            See how BE.AI could impact your bottom line
          </p>
        </div>

        <Card className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-outfit font-bold text-heading mb-6">
                Your Current Metrics
              </h3>
              
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-foreground mb-2 block">
                    Monthly Leads: {monthlyLeads[0]}
                  </Label>
                  <Slider
                    value={monthlyLeads}
                    onValueChange={setMonthlyLeads}
                    max={1000}
                    min={10}
                    step={10}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground mb-2 block">
                    Response Time (hours): {currentResponseTime[0]}
                  </Label>
                  <Slider
                    value={currentResponseTime}
                    onValueChange={setCurrentResponseTime}
                    max={24}
                    min={0.5}
                    step={0.5}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground mb-2 block">
                    Booking Rate: {bookingRate[0]}%
                  </Label>
                  <Slider
                    value={bookingRate}
                    onValueChange={setBookingRate}
                    max={80}
                    min={5}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-foreground mb-2 block">
                    Avg Booking Value: £{avgBookingValue[0]}
                  </Label>
                  <Slider
                    value={avgBookingValue}
                    onValueChange={setAvgBookingValue}
                    max={5000}
                    min={100}
                    step={50}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-outfit font-bold text-heading mb-6">
                Projected Results
              </h3>
              
              <div className="bg-background rounded-xl p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Current Revenue:</span>
                  <span className="font-bold text-heading">£{currentMonthlyRevenue.toLocaleString()}/month</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-foreground">With BE.AI:</span>
                  <span className="font-bold text-heading">£{improvedMonthlyRevenue.toLocaleString()}/month</span>
                </div>
                
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Monthly Increase:</span>
                    <span className="font-bold text-primary">+£{monthlyIncrease.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="bg-primary/10 rounded-lg p-4 text-center">
                  <div className="text-3xl font-outfit font-bold text-primary mb-2">
                    {roiPercentage}%
                  </div>
                  <div className="text-sm text-foreground">
                    Estimated ROI
                  </div>
                </div>
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>* Calculations based on ~60 second response times and typical booking rate improvements. Results vary by industry.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}