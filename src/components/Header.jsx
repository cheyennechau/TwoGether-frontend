import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { LogOut } from "lucide-react";

const Header = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await supabase.auth.signOut();
      navigate("/auth", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-light-pink/20 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-charcoal">TwoGether</h1>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-pink rounded-full animate-pulse"></div>
            <span className="text-sm text-charcoal/70">Connected</span>
          </div>

          <button
            onClick={handleSignOut}
            disabled={loading}
            className="flex items-center text-sm text-charcoal/70 hover:text-pink transition-colors"
          >
            <LogOut className="h-4 w-4 mr-1" />
            {loading ? "…" : "Sign out"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
