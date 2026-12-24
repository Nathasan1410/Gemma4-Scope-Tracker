"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownBlock({
  md,
  onSelectKnowledgePath,
}: {
  md: string;
  onSelectKnowledgePath?: (publicPath: string) => void;
}) {
  return (
    <article className="max-w-none text-sm text-zinc-700 dark:text-zinc-300">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (props) => (
            <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-100" {...props} />
          ),
          h2: (props) => (
            <h2
              className="mt-6 border-b border-zinc-200 pb-1.5 text-base font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100"
              {...props}
            />
          ),
          h3: (props) => (
            <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100" {...props} />
          ),
          h4: (props) => (
            <h4 className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-700 dark:text-zinc-300" {...props} />
          ),
          p: (props) => <p className="mt-2.5 leading-6" {...props} />,
          strong: (props) => <strong className="font-semibold text-zinc-900 dark:text-zinc-100" {...props} />,
          hr: (props) => <hr className="my-5 border-zinc-200 dark:border-zinc-800" {...props} />,
          ul: (props) => <ul className="mt-2 list-disc space-y-1 pl-5 leading-6" {...props} />,
          ol: (props) => <ol className="mt-2 list-decimal space-y-1 pl-5 leading-6" {...props} />,
          li: (props) => <li className="leading-6" {...props} />,
          blockquote: (props) => (
            <blockquote
              className="mt-3 rounded-r-xl border-l-2 border-zinc-400 bg-zinc-50/80 py-2 pr-3 pl-3.5 text-xs leading-5 text-zinc-700 dark:border-[#f2ff37]/70 dark:bg-zinc-900/70 dark:text-zinc-300"
              {...props}
            />
          ),
          table: (props) => (
            <div className="mt-3 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full border-collapse text-left text-xs" {...props} />
            </div>
          ),
          thead: (props) => (
            <thead className="bg-zinc-100/90 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100" {...props} />
          ),
          tbody: (props) => (
            <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950/60" {...props} />
          ),
          tr: (props) => <tr className="align-top" {...props} />,
          th: (props) => (
            <th className="px-3 py-2 font-semibold text-zinc-900 dark:text-zinc-100" {...props} />
          ),
          td: (props) => (
            <td className="px-3 py-2 leading-5 text-zinc-700 dark:text-zinc-300" {...props} />
          ),
          code: ({ className, ...props }) => (
            <code
              className={[
                "rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-900 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:ring-zinc-700",
                className ?? "",
              ].join(" ")}
              {...props}
            />
          ),
          pre: (props) => (
            <pre
              className="mt-3 overflow-auto rounded-xl bg-zinc-100 p-3.5 text-xs leading-5 text-zinc-900 ring-1 ring-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:ring-zinc-800"
              {...props}
            />
          ),
          a: ({ href, children, ...props }) => {
            const isInternalKnowledge = typeof href === "string" && href.startsWith("/knowledge/") && href.endsWith(".md");
            if (isInternalKnowledge && onSelectKnowledgePath) {
              return (
                <button
                  type="button"
                  onClick={() => onSelectKnowledgePath(href)}
                  className="inline font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-2 hover:decoration-zinc-900 dark:text-[#f2ff37] dark:decoration-[#f2ff37]/50 dark:hover:decoration-[#f2ff37]"
                >
                  {children}
                </button>
              );
            }
            const isExternal = typeof href === "string" && /^https?:\/\//i.test(href);
            return (
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="break-words font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-2 hover:decoration-zinc-900 dark:text-[#f2ff37] dark:decoration-[#f2ff37]/50 dark:hover:decoration-[#f2ff37]"
                {...props}
              >
                {children}
              </a>
            );
          },
          img: (props) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className="mt-3 w-full rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
              {...props}
              alt={props.alt ?? ""}
            />
          ),
        }}
      >
        {md}
      </ReactMarkdown>
    </article>
  );
}
