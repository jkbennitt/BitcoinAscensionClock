import { useState, useRef, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { TrendingUp, Building2, BarChart3, Settings } from "lucide-react";
import type { Metrics } from "@shared/schema";

export default function Home() {
  const [apiKey, setApiKey] = useState("");
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  const fetchMetrics = useMutation({
    mutationFn: async (alphaVantageKey?: string) => {
      const response = await apiRequest("POST", "/api/metrics", {
        alphaVantageKey,
      });
      return response.json();
    },
    onSuccess: (data: Metrics) => {
      setMetrics(data);
      toast({
        title: "Data Updated",
        description: "Successfully fetched latest economic metrics",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to fetch metrics data. Please try again.",
        variant: "destructive",
      });
      console.error("Error fetching metrics:", error);
    },
  });

  const handleLoadData = () => {
    fetchMetrics.mutate(apiKey.trim() || undefined);
  };

  const drawClock = (confidence: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 120;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw outer ring
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius + 10, 0, 2 * Math.PI);
    ctx.strokeStyle = "#2D2D2D";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw clock face
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = "#1A1A1A";
    ctx.fill();
    ctx.strokeStyle = "#F7931A";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Draw hour markers
    ctx.strokeStyle = "#F7931A";
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const angle = (i * 30 - 90) * Math.PI / 180;
      const x1 = centerX + (radius - 15) * Math.cos(angle);
      const y1 = centerY + (radius - 15) * Math.sin(angle);
      const x2 = centerX + (radius - 5) * Math.cos(angle);
      const y2 = centerY + (radius - 5) * Math.sin(angle);
      
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // Draw numbers
    ctx.font = "bold 18px Inter, sans-serif";
    ctx.fillStyle = "#F7931A";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    const numbers = ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"];
    numbers.forEach((num, i) => {
      const angle = (i * 30 - 90) * Math.PI / 180;
      const x = centerX + (radius - 30) * Math.cos(angle);
      const y = centerY + (radius - 30) * Math.sin(angle);
      ctx.fillText(num, x, y);
    });

    // Calculate minutes to midnight
    const maxMinutes = 15;
    const minutesToMidnight = maxMinutes * (1 - confidence / 100);

    // Draw hour hand
    const hourAngle = (11 / 12 * 2 * Math.PI) + (minutesToMidnight / 60 * (2 * Math.PI / 12)) - Math.PI / 2;
    drawHand(ctx, centerX, centerY, hourAngle, radius * 0.5, 6, "#F7931A");

    // Draw minute hand
    const minuteAngle = ((60 - minutesToMidnight) / 60 * 2 * Math.PI) - Math.PI / 2;
    drawHand(ctx, centerX, centerY, minuteAngle, radius * 0.7, 3, "#D4D4D4");

    // Draw center dot
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
    ctx.fillStyle = "#F7931A";
    ctx.fill();
    ctx.strokeStyle = "#1A1A1A";
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const drawHand = (ctx: CanvasRenderingContext2D, cx: number, cy: number, angle: number, length: number, width: number, color: string) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + length * Math.cos(angle), cy + length * Math.sin(angle));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();
  };

  useEffect(() => {
    if (metrics) {
      drawClock(metrics.overall);
    }
  }, [metrics]);

  const minutesToMidnight = metrics ? 15 * (1 - metrics.overall / 100) : 0;

  return (
    <div className="min-h-screen bg-[var(--dark-bg)] text-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold bitcoin-orange mb-4">
            Bitcoin $21M Ascension Clock
          </h1>
          <p className="text-[var(--dark-text-light)] text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            This tool visualizes confidence levels for Bitcoin reaching $21 million by 2035, inspired by the Doomsday Clock. 
            Higher confidence brings us closer to "midnight" – the $21M milestone. Metrics include hyperinflation risk, 
            institutional adoption, and geopolitical risk.
          </p>
        </div>
      </header>

      {/* API Key Section */}
      <section className="container mx-auto px-4 mb-8">
        <Card className="max-w-2xl mx-auto bg-[var(--dark-card)] border-[var(--dark-border)]">
          <CardContent className="p-6">
            <div className="flex items-center mb-4">
              <Settings className="w-5 h-5 bitcoin-orange mr-2" />
              <h2 className="text-lg font-semibold bitcoin-orange">API Configuration</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="alpha-key" className="text-[var(--dark-text-light)] mb-2 block">
                  Alpha Vantage API Key (required for VIX data)
                </Label>
                <div className="flex gap-3">
                  <Input
                    id="alpha-key"
                    type="text"
                    placeholder="Enter your API key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="flex-1 bg-[var(--dark-bg)] border-[var(--dark-border)] text-white placeholder:text-[var(--dark-text)]"
                  />
                  <Button
                    onClick={handleLoadData}
                    disabled={fetchMetrics.isPending}
                    className="bitcoin-orange-bg text-black font-semibold hover:bg-[var(--bitcoin-dark)] focus:ring-2 focus:ring-[var(--bitcoin)]"
                  >
                    {fetchMetrics.isPending ? "Loading..." : "Load Data"}
                  </Button>
                </div>
                <p className="text-sm text-[var(--dark-text)] mt-2">
                  Get your free API key at{" "}
                  <a 
                    href="https://www.alphavantage.co/support/#api-key" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bitcoin-orange hover:text-[var(--bitcoin-dark)] underline"
                  >
                    alphavantage.co
                  </a>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Metric 1: Hyperinflation Risk */}
          <Card className="bg-[var(--dark-card)] border-[var(--dark-border)] hover:border-[var(--bitcoin)] transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[var(--bitcoin)]/10 rounded-lg flex items-center justify-center mr-4">
                  <TrendingUp className="w-6 h-6 bitcoin-orange" />
                </div>
                <h3 className="text-xl font-semibold bitcoin-orange">Hyperinflation Risk</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[var(--dark-text-light)]">US Inflation Rate (YoY)</span>
                  <span className="text-white font-semibold">
                    {metrics ? `${metrics.inflation.toFixed(2)}%` : "Loading..."}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[var(--dark-text-light)]">US National Debt</span>
                  <span className="text-white font-semibold">
                    ${metrics ? `${metrics.debt.toFixed(2)}T` : "Loading..."}
                  </span>
                </div>
                <div className="pt-3 border-t border-[var(--dark-border)]">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--dark-text-light)]">Confidence Level</span>
                    <span className="bitcoin-orange font-bold text-lg">
                      {metrics ? `${metrics.conf1.toFixed(0)}%` : "Loading..."}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metric 2: Institutional Adoption */}
          <Card className="bg-[var(--dark-card)] border-[var(--dark-border)] hover:border-[var(--bitcoin)] transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[var(--bitcoin)]/10 rounded-lg flex items-center justify-center mr-4">
                  <Building2 className="w-6 h-6 bitcoin-orange" />
                </div>
                <h3 className="text-xl font-semibold bitcoin-orange">Institutional Adoption</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[var(--dark-text-light)]">Bitcoin Market Cap</span>
                  <span className="text-white font-semibold">
                    ${metrics ? `${metrics.marketcap.toFixed(2)}T` : "Loading..."}
                  </span>
                </div>
                <div className="pt-3 border-t border-[var(--dark-border)]">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--dark-text-light)]">Confidence Level</span>
                    <span className="bitcoin-orange font-bold text-lg">
                      {metrics ? `${metrics.conf2.toFixed(0)}%` : "Loading..."}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Metric 3: Geopolitical Risk */}
          <Card className="bg-[var(--dark-card)] border-[var(--dark-border)] hover:border-[var(--bitcoin)] transition-colors">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-[var(--bitcoin)]/10 rounded-lg flex items-center justify-center mr-4">
                  <BarChart3 className="w-6 h-6 bitcoin-orange" />
                </div>
                <h3 className="text-xl font-semibold bitcoin-orange">Geopolitical Risk</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[var(--dark-text-light)]">VIX Index</span>
                  <span className="text-white font-semibold">
                    {metrics ? (
                      metrics.vix !== undefined ? metrics.vix.toFixed(2) : "API key required"
                    ) : "Loading..."}
                  </span>
                </div>
                <div className="pt-3 border-t border-[var(--dark-border)]">
                  <div className="flex justify-between items-center">
                    <span className="text-[var(--dark-text-light)]">Confidence Level</span>
                    <span className="bitcoin-orange font-bold text-lg">
                      {metrics ? `${metrics.conf3.toFixed(0)}%` : "Loading..."}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overall Confidence & Clock */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Overall Confidence */}
          <Card className="bg-[var(--dark-card)] border-[var(--dark-border)]">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-semibold bitcoin-orange mb-4">Overall Confidence</h3>
                <div className="text-6xl font-bold bitcoin-orange mb-2">
                  {metrics ? `${metrics.overall.toFixed(0)}%` : "Loading..."}
                </div>
                <p className="text-[var(--dark-text-light)]">
                  Aggregate confidence across all metrics
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Ascension Clock */}
          <Card className="bg-[var(--dark-card)] border-[var(--dark-border)]">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-semibold bitcoin-orange mb-4">Ascension Clock</h3>
                <div className="flex justify-center mb-4">
                  <canvas
                    ref={canvasRef}
                    width={300}
                    height={300}
                    className="max-w-full h-auto"
                  />
                </div>
                <p className="text-[var(--dark-text-light)] text-lg">
                  Minutes to $21M Ascension: {minutesToMidnight.toFixed(1)}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-[var(--dark-text)] border-t border-[var(--dark-border)]">
        <p>&copy; 2024 Bitcoin $21M Ascension Clock. Real-time data visualization for Bitcoin milestone tracking.</p>
      </footer>
    </div>
  );
}
