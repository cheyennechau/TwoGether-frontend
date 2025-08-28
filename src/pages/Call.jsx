import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { partner } from "../data/mock";
import { Phone } from "lucide-react";

const Call = () => {
    
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal flex items-center">
                        <Phone className="h-5 w-5 mr-2 text-pink" /> Call Planner
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-light-pink/10 rounded-lg">
                            <p className="text-sm text-charcoal/70">Your Time</p>
                            <p className="text-lg font-semibold text-charcoal">11:30 PM</p>
                            <p className="text-xs text-charcoal/60">PST</p>
                        </div>
                        <div className="text-center p-4 bg-yellow/10 rounded-lg">
                            <p className="text-sm text-charcoal/70">{partner.name}'s Time</p>
                            <p className="text-lg font-semibold text-charcoal">2:30 AM</p>
                            <p className="text-xs text-charcoal/60">EST</p>
                        </div>
                    </div>


                    <div className="space-y-3">
                        <p className="text-sm font-medium text-charcoal">Best times to call:</p>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
                                <span className="text-sm text-charcoal">Tomorrow 7:00 PM - 9:00 PM</span>
                                <Badge className="bg-green-500 text-white">Good</Badge>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                                <span className="text-sm text-charcoal">Tomorrow 2:00 PM - 4:00 PM</span>
                                <Badge className="bg-yellow-500 text-white">OK</Badge>
                            </div>
                        </div>
                    </div>


                    <Button className="w-full bg-pink hover:bg-pink/90 text-white">
                        <Phone className="h-4 w-4 mr-2" /> Schedule Call
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
};

export default Call;