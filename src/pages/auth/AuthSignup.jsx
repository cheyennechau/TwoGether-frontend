import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import * as Label from "@radix-ui/react-label";
import { Mail, Lock, User, ArrowLeft, ArrowRight, Eye, EyeOff } from "lucide-react";

const AuthSignup = ({
  formData,
  handleInputChange,
  showPassword,
  setShowPassword,
  loading,
  onBack,
  onSubmit,
  onToLogin,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <button
          onClick={onBack}
          className="inline-flex items-center text-charcoal/60 hover:text-pink mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
        <h2 className="text-2xl font-bold text-charcoal">Create Account</h2>
        <p className="text-charcoal/70">Start your journey of staying connected</p>
      </div>

      <Card className="border-light-pink/30">
        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <Label.Root htmlFor="name" className="text-charcoal">Full Name</Label.Root>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="pl-10 h-10 w-full rounded-md border border-light-pink/30 focus:outline-none focus:ring-2 focus:ring-pink/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label.Root htmlFor="signup-email" className="text-charcoal">Email</Label.Root>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
              <input
                id="signup-email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="pl-10 h-10 w-full rounded-md border border-light-pink/30 focus:outline-none focus:ring-2 focus:ring-pink/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label.Root htmlFor="signup-password" className="text-charcoal">Password</Label.Root>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className="pl-10 pr-10 h-10 w-full rounded-md border border-pink/30 focus:outline-none focus:ring-2 focus:ring-pink/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-pink"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label.Root htmlFor="confirm-password" className="text-charcoal">Confirm Password</Label.Root>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-charcoal/40" />
              <input
                id="confirm-password"
                type={showPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                className="pl-10 h-10 w-full rounded-md border border-light-pink/30 focus:outline-none focus:ring-2 focus:ring-pink/20"
              />
            </div>
          </div>

          <Button
            className="w-full h-11 bg-pink hover:bg-pink/90 text-white"
            onClick={onSubmit}
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Account"}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>

          <div className="text-xs text-charcoal/60 text-center leading-relaxed">
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </div>
        </CardContent>
      </Card>

      <div className="text-center">
        <span className="text-charcoal/60">Already have an account? </span>
        <button onClick={onToLogin} className="text-pink hover:underline font-medium">
          Sign in
        </button>
      </div>
    </div>
  );
}

export default AuthSignup;
