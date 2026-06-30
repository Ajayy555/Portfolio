import { Router } from "express";
import { ok } from "../lib/responses.js";
import { getSupabaseAdmin } from "../lib/supabase.js";
import { requireAdminAuth } from "../middleware/adminAuth.js";

export const adminRouter = Router();

adminRouter.use(requireAdminAuth);

// GET /api/admin/sessions — list all chat sessions
adminRouter.get("/sessions", async (_req, res, next) => {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) return ok(res, []);

    const { data, error } = await supabase
      .from("sessions")
      .select("id,visitor_id,status,title,started_at,last_message_at")
      .order("started_at", { ascending: false })
      .limit(100);

    if (error) throw error;
    return ok(res, data ?? []);
  } catch (error) {
    return next(error);
  }
});

// GET /api/admin/sessions/:id/messages — get messages for a session
adminRouter.get("/sessions/:id/messages", async (req, res, next) => {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) return ok(res, []);

    const { data, error } = await supabase
      .from("messages")
      .select("id,session_id,role,content,metadata,created_at")
      .eq("session_id", req.params.id)
      .order("created_at", { ascending: true })
      .limit(200);

    if (error) throw error;
    return ok(res, data ?? []);
  } catch (error) {
    return next(error);
  }
});

// GET /api/admin/visitors — list all visitors with fingerprints
adminRouter.get("/visitors", async (_req, res, next) => {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) return ok(res, []);

    const { data, error } = await supabase
      .from("visitors")
      .select("id,anonymous_id,first_seen_at,last_seen_at,traits")
      .order("last_seen_at", { ascending: false })
      .limit(100);

    if (error) throw error;
    return ok(res, data ?? []);
  } catch (error) {
    return next(error);
  }
});
