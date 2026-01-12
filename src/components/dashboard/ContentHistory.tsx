import { motion } from "framer-motion";
import { format } from "date-fns";
import { 
  FileText, 
  Mail, 
  Megaphone, 
  MessageCircle, 
  Hash,
  Copy,
  Trash2,
  Clock,
  Check
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useContentStore, ContentType, GeneratedContent } from "@/stores/contentStore";
import { useToast } from "@/hooks/use-toast";

const typeIcons: Record<ContentType, React.ElementType> = {
  linkedin: FileText,
  email: Mail,
  advertisement: Megaphone,
  caption: Hash,
  conversational: MessageCircle,
};

const typeLabels: Record<ContentType, string> = {
  linkedin: "LinkedIn Post",
  email: "Professional Email",
  advertisement: "Advertisement",
  caption: "Marketing Caption",
  conversational: "Conversational",
};

const toneColors: Record<string, string> = {
  professional: "bg-blue-500/10 text-blue-500",
  casual: "bg-green-500/10 text-green-500",
  persuasive: "bg-orange-500/10 text-orange-500",
  creative: "bg-purple-500/10 text-purple-500",
  formal: "bg-slate-500/10 text-slate-500",
};

function HistoryItem({ item }: { item: GeneratedContent }) {
  const [copied, setCopied] = useState(false);
  const { removeFromHistory } = useContentStore();
  const { toast } = useToast();
  const Icon = typeIcons[item.type];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(item.content);
    setCopied(true);
    toast({ title: "Copied to clipboard!" });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = () => {
    removeFromHistory(item.id);
    toast({ title: "Removed from history" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      layout
    >
      <Card variant="default" className="hover:shadow-elevated transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-base">{typeLabels[item.type]}</CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${toneColors[item.tone]}`}>
                    {item.tone}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {format(new Date(item.createdAt), "MMM d, h:mm a")}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" onClick={handleCopy}>
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={handleDelete}>
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-3">
            <span className="font-medium text-foreground">Prompt:</span> {item.prompt}
          </p>
          <div className="text-sm whitespace-pre-wrap bg-background/50 rounded-lg p-4 border max-h-40 overflow-hidden relative">
            {item.content}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function ContentHistory() {
  const { history, clearHistory } = useContentStore();
  const { toast } = useToast();

  const handleClearAll = () => {
    clearHistory();
    toast({ title: "History cleared" });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Content History</h1>
          <p className="text-muted-foreground">
            Browse and reuse your previously generated content
          </p>
        </div>
        {history.length > 0 && (
          <Button variant="outline" onClick={handleClearAll}>
            Clear All
          </Button>
        )}
      </div>

      {/* History List */}
      {history.length === 0 ? (
        <Card variant="glass" className="py-16">
          <CardContent className="text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2">No History Yet</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              Generated content will appear here. Start creating to build your history.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <HistoryItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
