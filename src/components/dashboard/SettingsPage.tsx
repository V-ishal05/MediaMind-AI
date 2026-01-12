import { motion } from "framer-motion";
import { Moon, Sun, Monitor, Palette, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useTheme } from "@/components/ThemeProvider";
import { cn } from "@/lib/utils";

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
] as const;

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Customize your MediaMind AI experience
        </p>
      </div>

      {/* Theme Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5 text-primary" />
              Appearance
            </CardTitle>
            <CardDescription>
              Choose how MediaMind AI looks to you
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {themeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTheme(option.value)}
                  className={cn(
                    "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200",
                    "hover:border-primary/50 hover:bg-accent/50",
                    theme === option.value
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  )}
                >
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      theme === option.value ? "bg-primary/20" : "bg-muted"
                    )}
                  >
                    <option.icon
                      className={cn(
                        "w-6 h-6",
                        theme === option.value ? "text-primary" : "text-muted-foreground"
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-sm font-medium",
                      theme === option.value ? "text-primary" : "text-foreground"
                    )}
                  >
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* API Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              AI Configuration
            </CardTitle>
            <CardDescription>
              Configure your AI provider settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-muted/50 border border-dashed">
              <p className="text-sm text-muted-foreground">
                To enable real AI generation, connect Lovable Cloud and configure your API keys. 
                Currently using demo mode with simulated responses.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" disabled>
                Configure Gemini
              </Button>
              <Button variant="outline" disabled>
                Configure OpenAI
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card variant="glass">
          <CardContent className="py-6">
            <div className="text-center space-y-2">
              <h3 className="font-semibold">MediaMind AI</h3>
              <p className="text-sm text-muted-foreground">
                Intelligent Content Personalization Platform
              </p>
              <p className="text-xs text-muted-foreground">
                Version 1.0.0 • Built with ❤️
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
