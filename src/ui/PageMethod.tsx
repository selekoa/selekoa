import type { ReactNode } from 'react';

/*
 * Reading pages put their content first (review/reading-first-2026-11-23.md).
 * A page opens with a short lead, then one visible line with its main
 * limit, then a stack of closed drawers: how the records were searched,
 * what the statuses mean, the page's limits and its known gaps. The drawers
 * are plain <details>: keyboard-accessible, readable without JavaScript and
 * present in the pre-rendered HTML, so no qualification leaves the page.
 */

/** The page's main limit, always visible under the lead. */
export function PageLimit({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={'page-limit' + (className ? ' ' + className : '')}>
      <span className="page-limit-label">Main limit:</span> {children}
    </p>
  );
}

/** The page's method drawers, stacked directly under the lead. */
export function MethodDrawers({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={'method-drawers' + (className ? ' ' + className : '')}
      role="group"
      aria-label="About this page"
    >
      {children}
    </div>
  );
}

/** One closed drawer: a summary line and the method text, unchanged. */
export function MethodDrawer({
  title,
  className,
  children,
}: {
  title: ReactNode;
  /** Classes the page already styles or tests by (`doc-limits-box`, …). */
  className?: string;
  children: ReactNode;
}) {
  return (
    <details className={'method-drawer' + (className ? ' ' + className : '')}>
      <summary>{title}</summary>
      {children}
    </details>
  );
}
