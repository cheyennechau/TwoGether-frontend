import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, Camera, Clock, Phone } from "lucide-react";
import { partner, dailyChallenge, nextMeeting } from "../data/mock";


const Home = () => {
    
    return (
        <div className="space-y-6">
            {/* Partner Status */}
            <Card className="bg-gradient-to-r from-light-pink/20 to-pink/20 border-light-pink/30">
                <CardContent className="p-4">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <Avatar className="h-16 w-16 border-2 border-pink">
                                <AvatarImage src={partner.avatar || "/placeholder.svg"} alt={partner.name} />
                                <AvatarFallback className="bg-pink text-white">B</AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-charcoal text-lg">{partner.name}</h3>
                            <p className="text-charcoal/70 text-sm">{partner.timezone} • {partner.localTime}</p>
                            <Badge variant="secondary" className="bg-yellow/30 text-charcoal mt-1">Online now</Badge>
                        </div>
                        <Button size="sm" className="bg-pink hover:bg-light-pink/90 text-white" asChild>
                            <a href="/call"> <Phone className="h-4 w-4 mr-1" /> Call </a>
                        </Button>
                    </div>
                </CardContent>
            </Card>


            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-20 flex-col space-y-2 border-pink/30 hover:bg-pink/10 bg-transparent" asChild>
                    <a href="/ping"><Heart className="h-6 w-6 text-pink" /><span className="text-pink">Send Ping</span></a>
                </Button>
                <Button variant="outline" className="h-20 flex-col space-y-2 border-pink/30 hover:bg-[#FF8A95]/10 bg-transparent" asChild>
                    <a href="/voice"><svg className="h-6 w-6 text-pink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1v22" /><path d="M5 8v8a7 7 0 0 0 14 0V8" /></svg><span className="text-[#2C3E50]">Voice Note</span></a>
                </Button>
            </div>


            {/* Daily Challenge */}
            <Card className="border-yellow/50">
                <CardHeader className="pb-3">
                    <CardTitle className="text-[#2C3E50] flex items-center">
                        <Camera className="h-5 w-5 mr-2 text-yellow" /> Today's Challenge
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-charcoal/80 mb-3">{dailyChallenge.content}</p>
                    <div className="flex justify-between items-center">
                        <Badge variant="secondary" className="bg-yellow/20 text-charcoal">{dailyChallenge.responses}/2 responses</Badge>
                        <Button size="sm" className="bg-yellow hover:bg-yellow/90 text-charcoal" asChild>
                            <a href="/challenge">Respond</a>
                        </Button>
                    </div>
                </CardContent>
            </Card>


            {/* Countdown Timer */}
            <Card className="bg-gradient-to-br from-pink/10 to-pink/10 border-pink/30">
                <CardHeader className="pb-3">
                    <CardTitle className="text-[#2C3E50] flex items-center">
                        <Clock className="h-5 w-5 mr-2 text-pink" /> Next Meeting
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-charcoal/70 text-sm mb-3">{nextMeeting.date} at {nextMeeting.time}</p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div><div className="text-2xl font-bold text-pink">{nextMeeting.daysLeft}</div><div className="text-xs text-[#2C3E50]/60">days</div></div>
                        <div><div className="text-2xl font-bold text-pink">{nextMeeting.hoursLeft}</div><div className="text-xs text-[#2C3E50]/60">hours</div></div>
                        <div><div className="text-2xl font-bold text-pink">{nextMeeting.minutesLeft}</div><div className="text-xs text-[#2C3E50]/60">minutes</div></div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Home;