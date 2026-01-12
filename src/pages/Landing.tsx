import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useUser, SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  Zap,
  FileText,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  Check,
  Globe,
  Shield,
  Cpu
} from "lucide-react";
import heroGlow from "@/assets/hero-glow.png";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const features = [
  {
    icon: FileText,
    title: "LinkedIn Posts",
    description: "Craft engaging professional content that drives engagement and builds your brand."
  },
  {
    icon: MessageSquare,
    title: "Professional Emails",
    description: "Generate polished, context-aware emails that communicate with precision."
  },
  {
    icon: TrendingUp,
    title: "Ad Copy",
    description: "Create compelling advertisements that convert viewers into customers."
  },
  {
    icon: Sparkles,
    title: "Marketing Captions",
    description: "Generate scroll-stopping captions for any platform or campaign."
  }
];

const benefits = [
  "AI-powered content generation",
  "Multiple tone options",
  "Platform-optimized formatting",
  "Instant regeneration",
  "Copy & edit inline",
  "Session history"
];

export default function Landing() {
  const { isSignedIn } = useUser();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Cpu className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">MediaMind AI</span>
          </Link>
          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton mode="modal">
                <Button variant="ghost" size="sm">Sign In</Button>
              </SignInButton>
              <SignInButton mode="modal">
                <Button variant="hero" size="sm">
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm">Dashboard</Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <img
          src={heroGlow}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Content Platform</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Create{" "}
              <span className="text-gradient">Intelligent Content</span>
              {" "}in Seconds
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Transform your ideas into polished, professional content.
              From LinkedIn posts to marketing copy—powered by advanced AI.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <SignedIn>
                <Link to="/dashboard">
                  <Button variant="hero" size="xl">
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </SignedIn>
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="hero" size="xl">
                    Sign in to Create
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </SignInButton>
              </SignedOut>
            </motion.div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-20 max-w-5xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-border/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <div className="p-8 glass">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="h-4 w-32 bg-foreground/10 rounded mb-1"></div>
                      <div className="h-3 w-20 bg-foreground/5 rounded"></div>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    🚀 Excited to announce our latest breakthrough in AI technology!
                    <br /><br />
                    We've just launched MediaMind AI, a new way to create professional content at scale.
                    It's not just about speed—it's about quality, context, and impact.
                    <br /><br />
                    Ready to transform your workflow? Join the revolution today.
                    <br /><br />
                    #AI #Innovation #Productivity #TechLaunch
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Content for Every Platform
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Generate perfectly formatted content tailored to your specific needs and audience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group"
              >
                <div className="h-full p-6 rounded-2xl border border-border/50 bg-card/50 hover:bg-card transition-all duration-300 hover:shadow-card hover:border-primary/20">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Everything You Need to{" "}
                <span className="text-gradient">Create Faster</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                MediaMind AI combines powerful language models with intuitive controls,
                giving you complete creative freedom while saving hours of work.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-card border shadow-card">
                    <Globe className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Multi-Platform</h4>
                    <p className="text-sm text-muted-foreground">Optimized for any channel</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-card border shadow-card">
                    <Shield className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Secure</h4>
                    <p className="text-sm text-muted-foreground">Your data stays private</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="p-6 rounded-2xl bg-card border shadow-card">
                    <Zap className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Lightning Fast</h4>
                    <p className="text-sm text-muted-foreground">Results in seconds</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-card border shadow-card">
                    <Cpu className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Smart AI</h4>
                    <p className="text-sm text-muted-foreground">Context-aware generation</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Content?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Join thousands of creators and marketers who save hours every week with MediaMind AI.
            </p>
            <Link to="/dashboard">
              <Button variant="hero" size="xl">
                Start Creating for Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-primary flex items-center justify-center">
                <Cpu className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">MediaMind AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 MediaMind AI. Built with intelligence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
