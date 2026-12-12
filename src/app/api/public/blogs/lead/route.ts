import { clientIp, handle, json, rateLimited, readBody } from "@/lib/blog/http";
import { submitLead } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const POST = handle(async (req: Request) => {
  const body = await readBody(req);
  if (rateLimited(`lead:${clientIp(req)}`)) {
    return json({ success: false, message: "Too many enquiries from this connection. Please try again in a few minutes." }, 429);
  }
  await submitLead(body);
  return json({ success: true, message: "Thank you! Our team will reach out to you shortly." }, 201);
});
