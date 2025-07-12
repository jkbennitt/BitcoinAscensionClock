import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { apiKeySchema, metricsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/metrics", async (req, res) => {
    try {
      const { alphaVantageKey } = apiKeySchema.parse(req.body);
      
      // Fetch inflation data from BLS
      let inflation = 0;
      let debt = 0;
      let marketcap = 0;
      let vix: number | undefined = undefined;
      
      try {
        const blsRes = await fetch('https://api.bls.gov/publicAPI/v1/timeseries/data/CPIAUCSL');
        const blsData = await blsRes.json();
        
        if (blsData.Results && blsData.Results.series && blsData.Results.series[0]) {
          const series = blsData.Results.series[0].data;
          const latest = parseFloat(series[0].value);
          const latestPeriod = series[0].period;
          const latestYear = parseInt(series[0].year);
          let yearAgoIndex = series.findIndex((d: any) => parseInt(d.year) === latestYear - 1 && d.period === latestPeriod);
          if (yearAgoIndex === -1) yearAgoIndex = 12;
          const yearAgo = parseFloat(series[yearAgoIndex].value);
          inflation = (latest - yearAgo) / yearAgo * 100;
        }
      } catch (error) {
        console.error('Error fetching BLS data:', error);
      }

      // Fetch debt data from Treasury
      try {
        const debtRes = await fetch('https://api.fiscal.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?sort=-record_date&page[number]=1&page[size]=1');
        const debtData = await debtRes.json();
        
        if (debtData.data && debtData.data[0]) {
          debt = parseFloat(debtData.data[0].tot_pub_debt_out_amt) / 1e12;
        }
      } catch (error) {
        console.error('Error fetching debt data:', error);
      }

      // Fetch Bitcoin market cap from CoinGecko
      try {
        const cgRes = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_market_cap=true');
        const cgData = await cgRes.json();
        
        if (cgData.bitcoin && cgData.bitcoin.usd_market_cap) {
          marketcap = cgData.bitcoin.usd_market_cap / 1e12;
        }
      } catch (error) {
        console.error('Error fetching CoinGecko data:', error);
      }

      // Fetch VIX from Alpha Vantage (if API key provided)
      if (alphaVantageKey) {
        try {
          const avRes = await fetch(`https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=VIX&interval=5min&apikey=${alphaVantageKey}`);
          const avData = await avRes.json();
          
          if (avData['Time Series (5min)']) {
            const timeSeries = avData['Time Series (5min)'];
            const latestTime = Object.keys(timeSeries)[0];
            vix = parseFloat(timeSeries[latestTime]['4. close']);
          }
        } catch (error) {
          console.error('Error fetching VIX data:', error);
        }
      }

      // Calculate confidence levels
      let conf1 = 0;
      if (inflation > 3) conf1 += (inflation - 3) * 10;
      if (debt > 30) conf1 += (debt - 30) * 5;
      conf1 = Math.min(100, Math.max(0, conf1));

      let conf2 = ((marketcap - 1) / 9 * 100);
      conf2 = Math.min(100, Math.max(0, conf2));

      let conf3 = 0;
      if (vix !== undefined) {
        conf3 = ((vix - 10) / 40 * 100);
        conf3 = Math.min(100, Math.max(0, conf3));
      }

      const overall = (conf1 + conf2 + conf3) / 3;

      const metrics = {
        inflation,
        debt,
        marketcap,
        vix,
        conf1,
        conf2,
        conf3,
        overall
      };

      res.json(metrics);
    } catch (error) {
      console.error('Error in metrics endpoint:', error);
      res.status(500).json({ error: 'Failed to fetch metrics data' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
