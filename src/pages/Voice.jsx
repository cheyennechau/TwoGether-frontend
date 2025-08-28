import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play } from "lucide-react";


const Voice = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordingTime, setRecordingTime] = useState(0);
    const intervalRef = useRef(null);


    useEffect(() => {
        if (isRecording) {
            intervalRef.current = setInterval(() => setRecordingTime(t => t + 1), 1000);
        } else {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        return () => clearInterval(intervalRef.current);
    }, [isRecording]);


    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal flex items-center">Voice Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="text-center space-y-4">
                        <div className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center ${isRecording ? "bg-pink animate-pulse" : "bg-light-pink/20"
                            }`}>
                            <svg className={`h-12 w-12 ${isRecording ? "text-white" : "text-pink"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 1v22" /><path d="M5 8v8a7 7 0 0 0 14 0V8" />
                            </svg>
                        </div>


                        {isRecording && (
                            <div className="text-pink font-mono text-lg">
                                {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, "0")}
                            </div>
                        )}


                        <Button
                            className={`w-full ${isRecording ? "bg-red-500 hover:bg-red-600" : "bg-pink hover:bg-pink/90"} text-white`}
                            onClick={() => setIsRecording(v => !v)}
                        >
                            {isRecording ? "Stop Recording" : "Start Recording"}
                        </Button>
                    </div>
                </CardContent>
            </Card>


            <Card>
                <CardHeader>
                    <CardTitle className="text-charcoal text-lg">Recent Voice Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-[#FFB4A2]/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                            <Button size="sm" variant="ghost" className="p-2">
                                <Play className="h-4 w-4 text-pink" />
                            </Button>
                            <div>
                                <p className="text-sm font-medium text-charcoal">From Bia</p>
                                <p className="text-xs text-charcoal/60">1:23 • 3 hours ago</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow/10 rounded-lg">
                        <div className="flex items-center space-x-3">
                            <Button size="sm" variant="ghost" className="p-2">
                                <Play className="h-4 w-4 text-yellow" />
                            </Button>
                            <div>
                                <p className="text-sm font-medium text-charcoal">You sent</p>
                                <p className="text-xs text-charcoal/60">0:45 • Yesterday</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Voice;