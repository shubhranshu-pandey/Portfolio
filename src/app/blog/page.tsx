import { BlogBackLink } from "@/components/blog-back-link";
import Link from "next/link";
import { getBlogPosts } from "@/data/blog";
import BlurFade from "@/components/magicui/blur-fade";

export const metadata = {
  title: "Blog",
  description: "Practical notes on software development and DevOps.",
};

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  const posts = (await getBlogPosts())
    .filter(({ slug }) => slug !== "hello-world" && slug !== "second-post")
    .sort((a, b) => b.metadata.publishedAt.localeCompare(a.metadata.publishedAt));

  return (
    <section>
      <BlogBackLink />
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="font-medium text-2xl mb-8 tracking-tighter">blog</h1>
      </BlurFade>
      <div className="space-y-4">
        {posts.map(({ slug, metadata, minutes }, index) => (
          <BlurFade key={slug} delay={BLUR_FADE_DELAY * (index + 2)}>
            <Link
              href={`/blog/${slug}`}
              className="group block rounded-lg border p-5 transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <p className="text-xs text-muted-foreground">
                <time dateTime={metadata.publishedAt}>
                  {new Date(metadata.publishedAt).toLocaleDateString("en-GB", {
                    dateStyle: "long", timeZone: "UTC",
                  })}
                </time>{" "}· {minutes} min read
              </p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight group-hover:underline">
                {metadata.title} <span aria-hidden="true">↗</span>
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">{metadata.summary}</p>
            </Link>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
