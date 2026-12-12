import { admin, json, readBody } from "@/lib/blog/http";
import { readEnquiryForm, saveEnquiryForm } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = admin(async () => json({ form: await readEnquiryForm() }));

export const PUT = admin(async (req: Request) => json({ form: await saveEnquiryForm(await readBody(req)) }));
