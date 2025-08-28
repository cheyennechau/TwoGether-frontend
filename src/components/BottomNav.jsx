import { NavLink, useLocation } from "react-router-dom";
import { Heart, Send, Mic, Camera, Phone } from "lucide-react";

const BottomNav = () => {
    const tabs = [
        { to: "/", icon: Heart, label: "Home" },
        { to: "/ping", icon: Send, label: "Ping" },
        { to: "/voice", icon: Mic, label: "Voice" },
        { to: "/challenge", icon: Camera, label: "Challenge" },
        { to: "/call", icon: Phone, label: "Call" },
    ];

    const { pathname } = useLocation();

    return (
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-[#FEFEFE] border-t border-[#FFB4A2]/20 p-4">
            <div className="flex justify-around">
                {tabs.map(({ to, icon: Icon, label }) => {
                    const active = pathname === to;
                    return (
                        <NavLink key={to} to={to}
                            className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${active
                                ? "text-pink bg-pink/10"
                                : "text-charcoal/60 hover:text-pink hover:bg-pink/5"
                                }`}>
                            <Icon className="h-5 w-5" />
                            <span className="text-xs font-medium">{label}</span>
                        </NavLink>
                    );
                })}
            </div>
        </div>
    );
};

export default BottomNav;