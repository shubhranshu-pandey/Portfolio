import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function BlogBackLink({ toBlog = false }: { toBlog?: boolean }) {
  return (
    <Link
      href={toBlog ? "/blog" : "/"}
      className="mb-5 inline-flex min-h-10 items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <ArrowLeft aria-hidden="true" className="size-4" />
      {toBlog ? "Back to blog" : "Back to home"}
    </Link>
  );
}
