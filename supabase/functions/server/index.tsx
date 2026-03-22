import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

app.use('*', logger(console.log));

// Global error handler with connection safety
app.onError((err, c) => {
  console.error(`[Global Error] ${c.req.method} ${c.req.url}: ${err.message}`);
  try {
    return c.json({ 
      error: "Internal Server Error", 
      message: err.message,
    }, 500);
  } catch {
    // Connection already closed, return empty response
    return new Response(null, { status: 500 });
  }
});

// Health check endpoint with immediate response
app.get("/make-server-8f3a5ad2/health", (c) => {
  return c.json({ status: "ok" });
});

// Generic KV storage routes with proper async handling
app.get("/make-server-8f3a5ad2/kv/:key", async (c) => {
  const key = c.req.param("key");
  try {
    const value = await kv.get(key);
    return c.json({ value: value ?? null });
  } catch (err) {
    console.error(`[KV Get Error] Key: ${key}, Error: ${err.message}`);
    try {
      return c.json({ error: "Failed to retrieve data" }, 500);
    } catch {
      return new Response(JSON.stringify({ error: "Failed to retrieve data" }), { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
});

app.post("/make-server-8f3a5ad2/kv/:key", async (c) => {
  const key = c.req.param("key");
  try {
    const body = await c.req.json().catch(() => null);
    if (!body || typeof body.value === 'undefined') {
      return c.json({ error: "Invalid request body" }, 400);
    }
    
    await kv.set(key, body.value);
    return c.json({ success: true });
  } catch (err) {
    console.error(`[KV Set Error] Key: ${key}, Error: ${err.message}`);
    try {
      return c.json({ error: "Failed to save data" }, 500);
    } catch {
      return new Response(JSON.stringify({ error: "Failed to save data" }), { 
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }
});

// Send inquiry email endpoint
app.post("/make-server-8f3a5ad2/send-inquiry", async (c) => {
  try {
    const body = await c.req.json().catch(() => null);
    if (!body) {
      return c.json({ error: "Invalid request body" }, 400);
    }

    const { name, company, country, buyerType, productType, volume, message } = body;

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("[Send Inquiry] RESEND_API_KEY is not set");
      return c.json({ error: "Email service not configured" }, 500);
    }

    const emailHtml = `
      <h2>New Inquiry from Frutamerica Landing Page</h2>
      <table style="border-collapse:collapse;width:100%;font-family:sans-serif;font-size:14px;">
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Name</td><td style="padding:8px;border:1px solid #ddd;">${name || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Company</td><td style="padding:8px;border:1px solid #ddd;">${body.company || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Email</td><td style="padding:8px;border:1px solid #ddd;">${body.email || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Phone / WhatsApp</td><td style="padding:8px;border:1px solid #ddd;">${body.phone || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Country</td><td style="padding:8px;border:1px solid #ddd;">${country || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Buyer Type</td><td style="padding:8px;border:1px solid #ddd;">${buyerType || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Product Type</td><td style="padding:8px;border:1px solid #ddd;">${productType || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Volume (tons)</td><td style="padding:8px;border:1px solid #ddd;">${volume || '—'}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;background:#f5f5f5;">Message</td><td style="padding:8px;border:1px solid #ddd;">${message || '—'}</td></tr>
      </table>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Frutamerica Inquiries <onboarding@resend.dev>",
        to: ["girarrazaval@calbu.com"],
        subject: `New Inquiry from ${name || 'Unknown'} — ${company || ''}`,
        html: emailHtml,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(`[Send Inquiry] Resend API error: ${res.status} — ${errText}`);
      return c.json({ error: `Email sending failed: ${errText}` }, 500);
    }

    console.log(`[Send Inquiry] Email sent successfully for ${name} / ${company}`);
    return c.json({ success: true });
  } catch (err) {
    console.error(`[Send Inquiry] Unexpected error: ${err.message}`);
    return c.json({ error: `Unexpected server error: ${err.message}` }, 500);
  }
});

// Serve with proper error handling
Deno.serve({
  handler: async (req) => {
    try {
      return await app.fetch(req);
    } catch (err) {
      console.error("[Server Error]:", err.message);
      return new Response(JSON.stringify({ error: "Server Error" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  },
  onError: (err) => {
    console.error("[Deno Serve Error]:", err.message);
    return new Response(JSON.stringify({ error: "Connection Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
});