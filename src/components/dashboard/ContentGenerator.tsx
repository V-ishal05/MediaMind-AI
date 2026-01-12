import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Copy,
  RefreshCw,
  Check,
  FileText,
  Mail,
  Megaphone,
  MessageCircle,
  Hash,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useContentStore, ContentType, Tone, ContentLength, GeneratedContent } from "@/stores/contentStore";

const contentTypes: { value: ContentType; label: string; icon: React.ElementType }[] = [
  { value: "linkedin", label: "LinkedIn Post", icon: FileText },
  { value: "email", label: "Professional Email", icon: Mail },
  { value: "advertisement", label: "Advertisement Copy", icon: Megaphone },
  { value: "caption", label: "Marketing Caption", icon: Hash },
  { value: "conversational", label: "Conversational Response", icon: MessageCircle },
];

const tones: { value: Tone; label: string }[] = [
  { value: "professional", label: "Professional" },
  { value: "casual", label: "Casual" },
  { value: "persuasive", label: "Persuasive" },
  { value: "creative", label: "Creative" },
  { value: "formal", label: "Formal" },
];

const lengths: { value: ContentLength; label: string }[] = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Long" },
];

import { model, SYSTEM_INSTRUCTION } from "@/lib/gemini";

// Real AI generation using Gemini
const generateContent = async (
  type: ContentType,
  tone: Tone,
  length: ContentLength,
  userPrompt: string
): Promise<string> => {
  try {
    const fullPrompt = `
${SYSTEM_INSTRUCTION}

CONTEXT:
Content Type: ${type}
Tone: ${tone}
Length: ${length}

USER INPUT:
${userPrompt}

Generate the content now.
    `;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};

export default function ContentGenerator() {
  const [contentType, setContentType] = useState<ContentType>("linkedin");
  const [tone, setTone] = useState<Tone>("professional");
  const [length, setLength] = useState<ContentLength>("medium");
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState("");

  const { addToHistory } = useContentStore();
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Please enter a prompt",
        description: "Describe what content you want to generate",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const content = await generateContent(contentType, tone, length, prompt);
      setGeneratedContent(content);
      setEditedContent(content);

      // Add to history
      const newItem: GeneratedContent = {
        id: Date.now().toString(),
        type: contentType,
        tone,
        length,
        prompt,
        content,
        createdAt: new Date(),
      };
      addToHistory(newItem);

      toast({
        title: "Content generated!",
        description: "Your content is ready to use",
      });
    } catch (error: any) {
      console.error("Generation failed:", error);
      toast({
        title: "Generation failed",
        description: error.message || "Please check your API key and try again",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    const contentToCopy = isEditing ? editedContent : generatedContent;
    if (contentToCopy) {
      await navigator.clipboard.writeText(contentToCopy);
      setCopied(true);
      toast({ title: "Copied to clipboard!" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  const selectedTypeInfo = contentTypes.find((t) => t.value === contentType);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Content Generator</h1>
        <p className="text-muted-foreground">
          Create AI-powered content tailored to your needs
        </p>
      </div>

      {/* Generator Form */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Create New Content
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Dropdowns Row */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Content Type</label>
              <Select value={contentType} onValueChange={(v) => setContentType(v as ContentType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {contentTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center gap-2">
                        <type.icon className="w-4 h-4" />
                        {type.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Tone</label>
              <Select value={tone} onValueChange={(v) => setTone(v as Tone)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tones.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Length</label>
              <Select value={length} onValueChange={(v) => setLength(v as ContentLength)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {lengths.map((l) => (
                    <SelectItem key={l.value} value={l.value}>
                      {l.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Prompt Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Your Prompt</label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe the ${selectedTypeInfo?.label.toLowerCase()} you want to create...`}
              className="min-h-[120px] resize-none"
            />
          </div>

          {/* Generate Button */}
          <Button
            variant="hero"
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full sm:w-auto"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Content
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Content Output */}
      <AnimatePresence mode="wait">
        {(generatedContent || isGenerating) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card variant="glass">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="flex items-center gap-2">
                  {selectedTypeInfo && <selectedTypeInfo.icon className="w-5 h-5 text-primary" />}
                  Generated {selectedTypeInfo?.label}
                </CardTitle>
                {generatedContent && (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        if (isEditing) {
                          setGeneratedContent(editedContent);
                        }
                        setIsEditing(!isEditing);
                      }}
                    >
                      {isEditing ? "Save" : "Edit"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleRegenerate}
                      disabled={isGenerating}
                    >
                      <RefreshCw className={`w-4 h-4 ${isGenerating ? "animate-spin" : ""}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCopy}
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                {isGenerating ? (
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded animate-shimmer w-3/4" />
                    <div className="h-4 bg-muted rounded animate-shimmer w-1/2" style={{ animationDelay: "0.1s" }} />
                    <div className="h-4 bg-muted rounded animate-shimmer w-2/3" style={{ animationDelay: "0.2s" }} />
                    <div className="h-4 bg-muted rounded animate-shimmer w-5/6" style={{ animationDelay: "0.3s" }} />
                  </div>
                ) : isEditing ? (
                  <Textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="min-h-[200px] resize-none font-mono text-sm"
                  />
                ) : (
                  <div className="whitespace-pre-wrap text-sm leading-relaxed p-4 bg-background/50 rounded-lg border">
                    {generatedContent}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
