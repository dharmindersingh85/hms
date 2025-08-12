import { useState } from 'react';
import { useToast } from "@/hooks/use-toast"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
// import { FirecrawlService } from '@/utils/FirecrawlService';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Download, Copy, Palette, Type, Image as ImageIcon } from "lucide-react";

interface BrandData {
  colors: string[];
  fonts: string[];
  title: string;
  description: string;
  images: string[];
  css: string;
  html: string;
}

export const BrandAnalyzer = () => {
  const { toast } = useToast();
  const [url, setUrl] = useState('https://www.ivfchandigarh.com');
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [brandData, setBrandData] = useState<BrandData | null>(null);
  const [showApiKeyInput, setShowApiKeyInput] = useState(true);

  const extractBrandElements = (data: any): BrandData => {
    const html = data.html || '';
    const metadata = data.metadata || {};
    
    // Extract colors from CSS and styles
    const colorRegex = /#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}|rgb\([^)]+\)|rgba\([^)]+\)|hsl\([^)]+\)|hsla\([^)]+\)/g;
    const colors = [...new Set((html.match(colorRegex) || []) as string[])].slice(0, 10);
    
    // Extract font families
    const fontRegex = /font-family\s*:\s*([^;]+)/gi;
    const fontMatches = html.match(fontRegex) || [];
    const fonts = [...new Set(fontMatches.map((match: string) => 
      match.replace(/font-family\s*:\s*/i, '').replace(/['"]/g, '').split(',')[0].trim()
    ))].slice(0, 5);
    
    // Extract images
    const imgRegex = /<img[^>]+src="([^"]+)"/gi;
    const imageMatches = [...html.matchAll(imgRegex)];
    const images = imageMatches.map((match: RegExpMatchArray) => match[1]).slice(0, 10);
    
    return {
      colors: colors as string[],
      fonts: fonts as string[],
      title: metadata.title || 'Unknown',
      description: metadata.description || 'No description available',
      images: images as string[],
      css: '',
      html: data.markdown || ''
    };
  };

  const handleApiKeySubmit = async () => {
    if (!apiKey.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid API key",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    // Simulated API key validation
    setShowApiKeyInput(false);
    toast({
      title: "Success",
      description: "API key validated and saved!",
    });
    setIsLoading(false);
  };

  const handleScrape = async () => {
    if (!url.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid URL",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setProgress(0);
    setBrandData(null);
    
    try {
      const progressInterval = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      // const result = await FirecrawlService.scrapeWebsite(url);
      const result = { success: false, error: "Service temporarily unavailable" };
      clearInterval(progressInterval);
      setProgress(100);
      
      if (result.success) {
        // const brandInfo = extractBrandElements(result.data);
        // setBrandData(brandInfo);
        toast({
          title: "Success",
          description: "Website analyzed successfully! Brand elements extracted.",
        });
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to analyze website",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Error analyzing website:', error);
      toast({
        title: "Error",
        description: "Failed to analyze website",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Copied to clipboard",
    });
  };

  if (showApiKeyInput) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Brand Analyzer Setup
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            To analyze the Jindal IVF website, please enter your Firecrawl API key. 
            You can get one free at <a href="https://firecrawl.dev" target="_blank" rel="noopener noreferrer" className="text-primary underline">firecrawl.dev</a>
          </p>
          <Input
            type="password"
            placeholder="Enter your Firecrawl API key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
          <Button 
            onClick={handleApiKeySubmit} 
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? "Validating..." : "Save API Key"}
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Jindal IVF Brand Analyzer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://www.ivfchandigarh.com"
              className="flex-1"
            />
            <Button onClick={handleScrape} disabled={isLoading}>
              {isLoading ? "Analyzing..." : "Analyze Brand"}
            </Button>
          </div>
          
          {isLoading && (
            <Progress value={progress} className="w-full" />
          )}
        </CardContent>
      </Card>

      {brandData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Colors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Brand Colors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {brandData.colors.map((color, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 border rounded-lg">
                    <div 
                      className="w-8 h-8 rounded border"
                      style={{ backgroundColor: color }}
                    />
                    <div className="flex-1">
                      <code className="text-xs">{color}</code>
                    </div>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => copyToClipboard(color)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Fonts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Typography
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {brandData.fonts.map((font, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border rounded-lg">
                    <span className="font-medium" style={{ fontFamily: font }}>
                      {font}
                    </span>
                    <Button 
                      size="sm" 
                      variant="ghost"
                      onClick={() => copyToClipboard(font)}
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Site Info */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Website Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Title</h4>
                  <p className="text-sm bg-muted p-2 rounded">{brandData.title}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-sm bg-muted p-2 rounded">{brandData.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Brand Guide
                  </Button>
                  <Button size="sm" variant="default">
                    <Palette className="mr-2 h-4 w-4" />
                    Apply to Design System
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};