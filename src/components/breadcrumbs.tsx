import Link from "next/link";

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail for dark hero backgrounds. The last crumb is the current page. */
const Breadcrumbs = ({ items, className = "" }: { items: Crumb[]; className?: string }) => (
  <nav aria-label="Breadcrumb" className={className}>
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-400">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <li key={item.label} className="flex items-center gap-2">
            {item.href && !last ? (
              <Link href={item.href} className="transition hover:text-secondary-300">
                {item.label}
              </Link>
            ) : (
              <span aria-current={last ? "page" : undefined} className={last ? "text-slate-200" : ""}>
                {item.label}
              </span>
            )}
            {!last ? (
              <span aria-hidden="true" className="text-slate-600">
                /
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumbs;
