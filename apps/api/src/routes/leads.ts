import { Router } from "express";
import type { LeadInput } from "@portfolio/types";
import { fail, ok } from "../lib/responses.js";
import { getSupabaseAdmin } from "../lib/supabase.js";
import { sendLeadNotification } from "../lib/mail.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";

export const leadsRouter = Router();

leadsRouter.get("/", requireAdminAuth, async (_req, res, next) => {
  try {
    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return ok(res, []);
    }

    const { data, error } = await supabase
      .from("leads")
      .select("id,name,email,phone,company,need_summary,source,status,created_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      throw error;
    }

    return ok(res, data ?? []);
  } catch (error) {
    return next(error);
  }
});

leadsRouter.post("/", async (req, res, next) => {
  try {
    const input = req.body as LeadInput;
    const cleanInput: LeadInput = {
      name: input.name?.trim(),
      email: input.email?.trim().toLowerCase(),
      phone: input.phone?.trim(),
      company: input.company?.trim(),
      role: input.role?.trim(),
      budget: input.budget?.trim(),
      timeline: input.timeline?.trim(),
      need_summary: input.need_summary?.trim(),
      source: input.source?.trim() || "portfolio_contact"
    };

    if (!cleanInput.email && !cleanInput.phone) {
      return fail(res, 400, "Email or phone is required to capture a lead.", "LEAD_CONTACT_REQUIRED");
    }

    const supabase = getSupabaseAdmin();

    if (!supabase) {
      console.log("[leads] Local mode: Supabase missing, triggering email notification...");
      // Still send email even without Supabase
      sendLeadNotification(cleanInput).catch(() => {});
      return ok(res, {
        id: "local-lead",
        stored: false,
        message: "Lead accepted locally. Add Supabase keys to persist leads."
      });
    }

    const { data, error } = await supabase.from("leads").insert(cleanInput).select("*").single();

    if (error) {
      throw error;
    }

    console.log(`[leads] Lead saved to Supabase (id: ${data.id}), triggering email notification...`);
    // Fire-and-forget email notification
    sendLeadNotification(cleanInput).catch(() => {});

    return ok(res, data);
  } catch (error) {
    return next(error);
  }
});
