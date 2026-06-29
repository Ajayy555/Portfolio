import { Router } from "express";
import { ok } from "../lib/responses.js";
import { getSupabaseAdmin } from "../lib/supabase.js";
import { env } from "../env.js";

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  ok(res, {
    status: "ok",
    service: "@portfolio/api",
    timestamp: new Date().toISOString()
  });
});

healthRouter.get("/db", async (_req, res, next) => {
  try {
    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return ok(res, {
        status: "missing-env",
        connected: false,
        message: "Supabase URL or service role key is missing."
      });
    }

    const { data, error } = await supabase.rpc("get_public_portfolio");

    if (error) {
      return ok(res, {
        status: "schema-not-ready",
        connected: false,
        message: error.message
      });
    }

    return ok(res, {
      status: "ok",
      connected: true,
      hasProfile: Boolean(data?.profile),
      projectCount: Array.isArray(data?.projects) ? data.projects.length : 0
    });
  } catch (error) {
    return next(error);
  }
});

healthRouter.get("/env", (_req, res) => {
  const supabaseUrl = env.SUPABASE_URL ?? "";

  ok(res, {
    status: "ok",
    supabase: {
      urlPresent: Boolean(supabaseUrl),
      urlShapeValid: supabaseUrl.startsWith("https://") && supabaseUrl.endsWith(".supabase.co"),
      anonKeyPresent: Boolean(env.SUPABASE_ANON_KEY),
      serviceRolePresent: Boolean(env.SUPABASE_SERVICE_ROLE_KEY)
    },
    ai: {
      groqKeyPresent: Boolean(env.GROQ_API_KEY),
      openRouterKeyPresent: Boolean(env.OPENROUTER_API_KEY),
      activeFallback: env.GROQ_API_KEY ? "groq" : "resume-scaffold"
    },
    security: {
      jwtSecretConfigured: Boolean(env.JWT_SECRET && env.JWT_SECRET !== "change-me"),
      cookieSecretConfigured: Boolean(env.COOKIE_SECRET && env.COOKIE_SECRET !== "change-me")
    }
  });
});
