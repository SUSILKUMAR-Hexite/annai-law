import Link from "next/link";
import { CalendarDays, Clock, FileText } from "lucide-react";

export type CardPost = {
  title: string;
  path: string;
  category?: string | null;
  coverImage?: string | null;
  coverImageAlt?: string | null;
  excerpt?: string | null;
  metaDescription?: string | null;
  publishedAt: string | Date;
  readTime?: string | null;
};

export const formatDate = (d: string | Date) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default function PostCard({ post }: { post: CardPost }) {
  return (
    <Link
      href={post.path}
      className="group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-sm hover:border-[#C5A059] hover:shadow-md transition flex flex-col"
    >
      <div className="aspect-video bg-[#F1EEE6] overflow-hidden">
        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt={post.coverImageAlt || post.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#C5A059]">
            <FileText className="w-10 h-10" />
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col gap-3 flex-grow">
        {post.category && (
          <span className="self-start text-[10px] uppercase font-bold text-[#9A7A3A] bg-[#FAF8F5] px-2.5 py-1 rounded border border-[#E5E0D8]">
            {post.category}
          </span>
        )}
        <h3 className="font-bold text-lg leading-snug text-[#1B315B] group-hover:text-[#9A7A3A] transition">{post.title}</h3>
        {(post.excerpt || post.metaDescription) && (
          <p className="text-sm text-[#64748B] line-clamp-3">{post.excerpt || post.metaDescription}</p>
        )}
        <div className="mt-auto pt-3 border-t border-[#F1EEE6] flex items-center gap-4 text-xs text-[#64748B]">
          <span className="flex items-center gap-1">
            <CalendarDays className="w-3.5 h-3.5 text-[#C5A059]" /> {formatDate(post.publishedAt)}
          </span>
          {post.readTime && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> {post.readTime}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
