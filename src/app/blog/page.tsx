import { permanentRedirect } from "next/navigation";

/** The blog moved to /blogs. */
export default function OldBlogIndex() {
  permanentRedirect("/blogs");
}
