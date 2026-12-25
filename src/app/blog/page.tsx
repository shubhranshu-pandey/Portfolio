import BlurFade from "@/components/magicui/blur-fade";

export const metadata = {
  title: "Blog",
  description: "Notes and recommended reading on software development and DevOps.",
};

const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage() {
  return (
    <section>
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="font-medium text-2xl mb-8 tracking-tighter">blog</h1>
      </BlurFade>
      <BlurFade delay={BLUR_FADE_DELAY * 2}>
        <a
          href="https://unlux.dev/blog/Git-squash-vs"
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-lg border p-5 transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <p className="text-xs text-muted-foreground">Recommended read · 4 min</p>
          <h2 className="mt-2 text-lg font-semibold tracking-tight group-hover:underline">
            Git Rebase vs Merge vs Squash <span aria-hidden="true">↗</span>
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your pull request has six commits, three called “fix CI”. What
            should someone see in the Git history six months from now?
          </p>
        </a>
      </BlurFade>
    </section>
  );
}
