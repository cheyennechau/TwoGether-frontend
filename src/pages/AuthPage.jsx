import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Mail, Lock, User, ArrowRight } from "lucide-react";

import AuthLogin from "./auth/AuthLogin.jsx";
import AuthSignup from "./auth/AuthSignup.jsx";

const AuthPage = () => {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState("welcome"); // "welcome", "login", "signup", "connect"
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", confirmPassword: "", partnerCode: "",
  });

  const handleInputChange = (field, value) => setFormData((p) => ({ ...p, [field]: value }));

  async function handleLogin() {
    try {
      setErr(""); setLoading(true);
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email.trim(),
        password: formData.password,
      });
      if (error) throw error;
      navigate("/home", { replace: true });
    } catch (e) {
      setErr(e.message ?? "Sign in failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleSignup() {
    if (formData.password !== formData.confirmPassword) {
      setErr("Passwords do not match"); return;
    }
    try {
      setErr(""); setLoading(true);
      const { error } = await supabase.auth.signUp({
        email: formData.email.trim(),
        password: formData.password,
        options: { data: { full_name: formData.name } },
      });
      if (error) throw error;
      navigate("/home", { replace: true });
    } catch (e) {
      setErr(e.message ?? "Sign up failed");
    } finally {
      setLoading(false);
    }
  }

  // Welcome & Connect
  const renderWelcome = () => (
    <div className="space-y-8 text-center">
      <div className="space-y-4">
        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-pink to-pink rounded-full flex items-center justify-center">
          <Heart className="h-12 w-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-charcoal">TwoGether</h1>
        <p className="text-charcoal/70 text-lg leading-relaxed">
          Stay connected with the people who matter most, no matter the distance
        </p>
      </div>

      <div className="space-y-3">
        <Button
          className="w-full h-12 bg-pink hover:bg-pink/90 text-white text-lg"
          onClick={() => setCurrentView("signup")}
        >
          Get Started
          <ArrowRight className="h-5 w-5 ml-2" />
        </Button>
        <Button
          variant="ghost"
          className="w-full text-[#2C3E50]/70 hover:text-pink hover:bg-charcoal/5"
          onClick={() => setCurrentView("login")}
        >
          Already have an account? Sign in
        </Button>
      </div>
    </div>
  );

  const renderConnect = () => (
    <div className="space-y-6">
      <Card className="border-charcoal/50 bg-gradient-to-br from-charcoal/5 to-light-pink/5">
        <CardHeader className="pb-3">
          <CardTitle className="text-charcoal text-center">Your Connection Code</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-yellow/20 px-4 py-3 rounded-lg">
              <span className="text-2xl font-mono font-bold text-charcoal">TG-4K8M</span>
              <Button size="sm" variant="ghost" className="text-pink hover:bg-pink/10">
                Copy
              </Button>
            </div>
          </div>
          <p className="text-sm text-charcoal/60 text-center">Share this code with your partner or friend</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderCurrentView = () => {
    if (currentView === "login")
      return (
        <AuthLogin
          formData={formData}
          handleInputChange={handleInputChange}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          loading={loading}
          onBack={() => setCurrentView("welcome")}
          onSubmit={handleLogin}
          onToSignup={() => setCurrentView("signup")}
        />
      );

    if (currentView === "signup")
      return (
        <AuthSignup
          formData={formData}
          handleInputChange={handleInputChange}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
          loading={loading}
          onBack={() => setCurrentView("welcome")}
          onSubmit={handleSignup}
          onToLogin={() => setCurrentView("login")}
        />
      );

    if (currentView === "connect") return renderConnect();
    return renderWelcome();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-light-pink/5">
      <div className="max-w-md mx-auto bg-white min-h-screen">
        <div className="p-6 pt-12">
          {err && <p className="mb-4 text-sm text-red-600">{err}</p>}
          {renderCurrentView()}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
