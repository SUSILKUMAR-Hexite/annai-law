import { handle, json } from "@/lib/blog/http";
import { readEnquiryForm } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const GET = handle(async () => json({ form: await readEnquiryForm() }));
