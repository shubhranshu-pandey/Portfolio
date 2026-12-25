"use client";

import { useId, useRef } from "react";
import { ArrowDown, Github, Network, X } from "lucide-react";
import { Badge, badgeVariants } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

type NodeInfo = { name: string; label: string; detail: string };

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image: string;
  planned: boolean;
  architecture: readonly [NodeInfo, NodeInfo, ...NodeInfo[]];
}

function DiagramNode({ node }: { node: NodeInfo }) {
  return (
    <div className="flex flex-col items-center">
      {node.label && (
        <div className="flex flex-col items-center gap-1 py-2 text-xs text-muted-foreground">
          <span className="h-3 border-l border-current" />
          {node.label}
          <ArrowDown className="size-4" aria-hidden />
        </div>
      )}
      <div className="w-full rounded-lg border bg-muted/50 p-3 text-center">
        <h3 className="text-sm font-semibold">{node.name}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{node.detail}</p>
      </div>
    </div>
  );
}

export function ProjectCard({ title, href, description, dates, tags, image, planned, architecture }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const [client, service, ...targets] = architecture;
  const action = badgeVariants({ className: "flex gap-2 px-2 py-1 text-[10px]" });
  const preview = (
    <Image
      src={image}
      alt={title}
      width={500}
      height={300}
      className="h-40 w-full overflow-hidden object-cover object-top"
    />
  );

  return (
    <Card className="flex h-full flex-col overflow-hidden border transition-all duration-300 ease-out hover:shadow-lg">
      {href ? (
        <a href={href} className="block" target="_blank" rel="noopener noreferrer">{preview}</a>
      ) : (
        <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`View planned architecture for ${title}`}>
          {preview}
        </button>
      )}
      <CardHeader className="px-2">
        <div className="space-y-1">
          <CardTitle className="mt-1 text-base">{title}</CardTitle>
          {planned ? (
            <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">{dates}</Badge>
          ) : (
            <time className="font-sans text-xs">{dates}</time>
          )}
          <p className="text-pretty font-sans text-xs leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col px-2">
        <div className="mt-2 flex flex-wrap gap-1">
          {tags.map(tag => (
            <Badge className="px-1 py-0 text-[10px]" variant="secondary" key={tag}>{tag}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-1 px-2 pb-2">
        {href && (
          <a href={href} target="_blank" rel="noopener noreferrer" className={action} aria-label={`${title} source on GitHub`}>
            <Github className="size-3" aria-hidden /> Source
          </a>
        )}
        <button type="button" className={action} onClick={() => dialog.current?.showModal()}
          aria-haspopup="dialog" aria-label={`Architecture for ${title}`}>
          <Network className="size-3" aria-hidden /> Architecture
        </button>
      </CardFooter>
      <dialog ref={dialog} aria-labelledby={heading}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-xl border bg-background p-4 text-foreground shadow-xl backdrop:bg-black/50 sm:p-6"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">{planned ? "Planned architecture" : "Architecture"}</p>
            <h2 id={heading} className="text-lg font-semibold tracking-tight">{title}</h2>
          </div>
          <button type="button" aria-label="Close diagram" className="rounded-md p-2 hover:bg-muted"
            onClick={() => dialog.current?.close()}><X className="size-5" aria-hidden /></button>
        </div>
        <DiagramNode node={client} />
        <DiagramNode node={service} />
        <div className={targets.length > 1 ? "grid grid-cols-2 gap-2" : ""}>
          {targets.map(node => <DiagramNode key={node.name} node={node} />)}
        </div>
      </dialog>
    </Card>
  );
}
