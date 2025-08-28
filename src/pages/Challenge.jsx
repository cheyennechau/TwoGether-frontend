import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera, MessageCircle } from "lucide-react";
import { dailyChallenge } from "../data/mock";


const Challenge = () => {
    
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal flex items-center">
                        <Camera className="h-5 w-5 mr-2 text-yellow" /> Daily Challenge
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="p-4 bg-yellow/10 rounded-lg">
                        <p className="text-charcoal font-medium">{dailyChallenge.content}</p>
                    </div>
                    <div className="space-y-3">
                        <Button variant="outline" className="w-full h-12 border-light-pink/30 hover:bg-light-pink/10 bg-transparent">
                            <Camera className="h-4 w-4 mr-2 text-pink" /> Take Photo
                        </Button>
                        <Button variant="outline" className="w-full h-12 border-light-pink/30 hover:bg-light-pink/10 bg-transparent">
                            <MessageCircle className="h-4 w-4 mr-2 text-pink" /> Write Response
                        </Button>
                    </div>
                </CardContent>
            </Card>


            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal text-lg">Previous Challenges</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="p-3 bg-charcoal/10 rounded-lg">
                        <p className="text-sm font-medium text-charcoal mb-1">Yesterday</p>
                        <p className="text-sm text-charcoal/70">{"Share a photo of your current view"}</p>
                        <Badge variant="secondary" className="bg-green-100 text-green-800 mt-2">Completed</Badge>
                    </div>
                    <div className="p-3 bg-yellow/10 rounded-lg">
                        <p className="text-sm font-medium text-charcoal mb-1">2 days ago</p>
                        <p className="text-sm text-charcoal/70">{"What's your favorite memory from this week?"}</p>
                        <Badge variant="secondary" className="bg-green-100 text-green-800 mt-2">Completed</Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Challenge;