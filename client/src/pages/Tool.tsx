import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Type, Hash, Sparkles, Copy, RefreshCw, Lock } from "lucide-react";

export default function Tool() {
  const [activeTab, setActiveTab] = useState("captions");
  const { toast } = useToast();

  // Caption generation state
  const [captionForm, setCaptionForm] = useState({
    description: "",
    platform: "instagram",
    tone: "casual"
  });

  // Hashtag generation state  
  const [hashtagForm, setHashtagForm] = useState({
    topic: "",
    platform: "instagram",
    count: 10
  });

  const [generatedCaption, setGeneratedCaption] = useState<{caption: string, hashtags: string[]} | null>(null);
  const [generatedHashtags, setGeneratedHashtags] = useState<{hashtags: string[]} | null>(null);

  // Caption generation mutation
  const captionMutation = useMutation({
    mutationFn: async (data: typeof captionForm) => {
      const response = await apiRequest("POST", "/api/generate-caption", data);
      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedCaption(data);
      toast({
        title: "Caption Generated!",
        description: "Your AI-powered caption is ready to use.",
      });
    },
    onError: (error) => {
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate caption. Please try again.",
        variant: "destructive",
      });
    }
  });

  // Hashtag generation mutation
  const hashtagMutation = useMutation({
    mutationFn: async (data: typeof hashtagForm) => {
      const response = await apiRequest("POST", "/api/generate-hashtags", data);
      return response.json();
    },
    onSuccess: (data) => {
      setGeneratedHashtags(data);
      toast({
        title: "Hashtags Generated!",
        description: "Your trending hashtags are ready to use.",
      });
    },
    onError: (error) => {
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate hashtags. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleCaptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!captionForm.description.trim()) {
      toast({
        title: "Description Required",
        description: "Please describe your content to generate a caption.",
        variant: "destructive",
      });
      return;
    }
    captionMutation.mutate(captionForm);
  };

  const handleHashtagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hashtagForm.topic.trim()) {
      toast({
        title: "Topic Required", 
        description: "Please enter a topic to generate hashtags.",
        variant: "destructive",
      });
      return;
    }
    hashtagMutation.mutate(hashtagForm);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Content copied to clipboard.",
    });
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Caption Generator Tool</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              Describe your content and let AI create the perfect caption
            </p>
          </div>
          
          {/* Tool Interface */}
          <Card className="neumorphism dark:neumorphism-dark border-0">
            <CardContent className="p-8 md:p-12">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="flex space-x-1 p-1 glass rounded-xl mb-8 w-full">
                  <TabsTrigger 
                    value="captions" 
                    className="flex-1 py-3 px-6 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white font-medium transition-all duration-300"
                  >
                    <Type className="w-4 h-4 mr-2" />
                    Captions
                  </TabsTrigger>
                  <TabsTrigger 
                    value="hashtags"
                    className="flex-1 py-3 px-6 rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white font-medium transition-all duration-300"
                  >
                    <Hash className="w-4 h-4 mr-2" />
                    Hashtags
                  </TabsTrigger>
                </TabsList>
                
                {/* Caption Generator Tab */}
                <TabsContent value="captions">
                  <form onSubmit={handleCaptionSubmit} className="space-y-6">
                    {/* Content Description */}
                    <div>
                      <Label className="block text-sm font-medium mb-2">Describe your content</Label>
                      <Textarea 
                        placeholder="E.g., A photo of a sunset at the beach with friends having a bonfire..."
                        className="w-full glass border-white/20 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-none"
                        rows={4}
                        value={captionForm.description}
                        onChange={(e) => setCaptionForm(prev => ({ ...prev, description: e.target.value }))}
                      />
                    </div>
                    
                    {/* Platform & Tone */}
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="block text-sm font-medium mb-2">Platform</Label>
                        <Select value={captionForm.platform} onValueChange={(value) => setCaptionForm(prev => ({ ...prev, platform: value }))}>
                          <SelectTrigger className="glass border-white/20 focus:border-indigo-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="instagram">Instagram</SelectItem>
                            <SelectItem value="tiktok">TikTok</SelectItem>
                            <SelectItem value="twitter">Twitter</SelectItem>
                            <SelectItem value="linkedin">LinkedIn</SelectItem>
                            <SelectItem value="facebook">Facebook</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="block text-sm font-medium mb-2">Tone</Label>
                        <Select value={captionForm.tone} onValueChange={(value) => setCaptionForm(prev => ({ ...prev, tone: value }))}>
                          <SelectTrigger className="glass border-white/20 focus:border-indigo-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="casual">Casual & Fun</SelectItem>
                            <SelectItem value="professional">Professional</SelectItem>
                            <SelectItem value="inspirational">Inspirational</SelectItem>
                            <SelectItem value="witty">Witty & Humorous</SelectItem>
                            <SelectItem value="educational">Educational</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    {/* Generate Button */}
                    <Button 
                      type="submit" 
                      disabled={captionMutation.isPending}
                      className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-4 h-auto font-semibold hover:shadow-xl hover:shadow-indigo-500/25 transition-all duration-300"
                    >
                      {captionMutation.isPending ? (
                        <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="w-5 h-5 mr-2" />
                      )}
                      {captionMutation.isPending ? "Generating..." : "Generate Caption"}
                    </Button>
                  </form>
                  
                  {/* Results */}
                  {generatedCaption && (
                    <Card className="mt-8 glass border-white/20">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-lg font-semibold">Generated Caption</h3>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(`${generatedCaption.caption}\n\n${generatedCaption.hashtags.map(tag => `#${tag}`).join(' ')}`)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => captionMutation.mutate(captionForm)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-slate-600 dark:text-slate-300 leading-relaxed space-y-4">
                          <p>{generatedCaption.caption}</p>
                          <div className="flex flex-wrap gap-2">
                            {generatedCaption.hashtags.map((hashtag, index) => (
                              <span key={index} className="text-indigo-600 dark:text-indigo-400">
                                #{hashtag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
                
                {/* Hashtag Generator Tab */}
                <TabsContent value="hashtags">
                  <form onSubmit={handleHashtagSubmit} className="space-y-6">
                    <div>
                      <Label className="block text-sm font-medium mb-2">Content Topic</Label>
                      <Input 
                        type="text"
                        placeholder="E.g., fitness, food, travel, fashion..."
                        className="glass border-white/20 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                        value={hashtagForm.topic}
                        onChange={(e) => setHashtagForm(prev => ({ ...prev, topic: e.target.value }))}
                      />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label className="block text-sm font-medium mb-2">Platform</Label>
                        <Select value={hashtagForm.platform} onValueChange={(value) => setHashtagForm(prev => ({ ...prev, platform: value }))}>
                          <SelectTrigger className="glass border-white/20 focus:border-indigo-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="instagram">Instagram</SelectItem>
                            <SelectItem value="tiktok">TikTok</SelectItem>
                            <SelectItem value="twitter">Twitter</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="block text-sm font-medium mb-2">Number of Hashtags</Label>
                        <Select value={hashtagForm.count.toString()} onValueChange={(value) => setHashtagForm(prev => ({ ...prev, count: parseInt(value) }))}>
                          <SelectTrigger className="glass border-white/20 focus:border-indigo-500">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10">10 hashtags</SelectItem>
                            <SelectItem value="20">20 hashtags</SelectItem>
                            <SelectItem value="30">30 hashtags</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit"
                      disabled={hashtagMutation.isPending}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-4 h-auto font-semibold hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300"
                    >
                      {hashtagMutation.isPending ? (
                        <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      ) : (
                        <Hash className="w-5 h-5 mr-2" />
                      )}
                      {hashtagMutation.isPending ? "Generating..." : "Generate Hashtags"}
                    </Button>
                  </form>

                  {/* Results */}
                  {generatedHashtags && (
                    <Card className="mt-8 glass border-white/20">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <h3 className="text-lg font-semibold">Generated Hashtags</h3>
                          <div className="flex space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => copyToClipboard(generatedHashtags.hashtags.map(tag => `#${tag}`).join(' '))}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => hashtagMutation.mutate(hashtagForm)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {generatedHashtags.hashtags.map((hashtag, index) => (
                            <span 
                              key={index} 
                              className="text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 px-2 py-1 rounded-lg text-sm"
                            >
                              #{hashtag}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
              </Tabs>
              
              {/* Pro Limitation Overlay */}
              <Card className="mt-8 glass border-white/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-600/10 backdrop-blur-sm flex items-center justify-center">
                  <div className="text-center">
                    <Lock className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                    <h3 className="font-semibold mb-1">Pro Feature</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Upgrade to access unlimited generations</p>
                    <Button className="mt-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
                      Upgrade to Pro
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6 blur-sm">
                  <h3 className="text-lg font-semibold mb-3">Advanced Features</h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    <li>• Unlimited caption generations</li>
                    <li>• Custom tone and style options</li>
                    <li>• Bulk content processing</li>
                    <li>• Analytics and performance tracking</li>
                  </ul>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
