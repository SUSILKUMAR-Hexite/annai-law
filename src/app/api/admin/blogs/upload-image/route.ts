import { admin, json } from "@/lib/blog/http";
import { saveUpload, ServiceError } from "@/lib/blog/service";

export const dynamic = "force-dynamic";

export const POST = admin(async (req: Request) => {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    throw new ServiceError(400, "Send the image as multipart form data in the field \"image\"");
  }
  const file = form.get("image");
  if (!(file instanceof File)) throw new ServiceError(400, "No image was sent");
  return json({ success: true, ...(await saveUpload(file)) });
});
