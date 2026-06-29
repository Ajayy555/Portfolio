import { Router } from "express";
import { fallbackPortfolio } from "../data/fallbackPortfolio.js";
import { getSupabaseAdmin } from "../lib/supabase.js";
import { ok } from "../lib/responses.js";

export const portfolioRouter = Router();

portfolioRouter.get("/", async (_req, res, next) => {
  try {
    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return ok(res, fallbackPortfolio);
    }

    const { data, error } = await supabase.rpc("get_public_portfolio");

    if (error || !data) {
      return ok(res, fallbackPortfolio);
    }

    const hasSeedData =
      Boolean(data.profile) ||
      (Array.isArray(data.projects) && data.projects.length > 0) ||
      (Array.isArray(data.experiences) && data.experiences.length > 0);

    if (!hasSeedData) {
      return ok(res, fallbackPortfolio);
    }

    return ok(res, data);
  } catch (error) {
    return next(error);
  }
});
