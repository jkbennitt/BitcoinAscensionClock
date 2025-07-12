import { z } from "zod";

export const metricsSchema = z.object({
  inflation: z.number(),
  debt: z.number(),
  marketcap: z.number(),
  vix: z.number().optional(),
  conf1: z.number(),
  conf2: z.number(),
  conf3: z.number(),
  overall: z.number(),
});

export type Metrics = z.infer<typeof metricsSchema>;

export const apiKeySchema = z.object({
  alphaVantageKey: z.string().optional(),
});

export type ApiKey = z.infer<typeof apiKeySchema>;
