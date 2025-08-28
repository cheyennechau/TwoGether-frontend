import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { partner } from "../data/mock";


const Ping = () => {
    
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal flex items-center">Send a Ping</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-charcoal/70">Let {partner.name} know you're thinking of them!</p>


                    <div className="grid grid-cols-2 gap-3">
                        {["💕", "🌟", "☀️", "🌙", "🎉", "🤗"].map((emoji, index) => (
                            <Button key={index} variant="outline" className="h-16 text-2xl border-light-pink/30 hover:bg-light-pink/20 bg-transparent">
                                {emoji}
                            </Button>
                        ))}
                    </div>


                    <Button className="w-full bg-pink hover:bg-pink/90 text-white">Send Ping</Button>
                </CardContent>
            </Card>


            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal text-lg">Recent Pings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-light-pink/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                            <span className="text-xl">💕</span>
                            <div>
                                <p className="text-sm font-medium text-charcoal">From {partner.name}</p>
                                <p className="text-xs text-charcoal/60">2 hours ago</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                            <span className="text-xl">🌟</span>
                            <div>
                                <p className="text-sm font-medium text-charcoal">You sent</p>
                                <p className="text-xs text-charcoal/60">5 hours ago</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Ping;