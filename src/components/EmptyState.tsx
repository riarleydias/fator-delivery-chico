import type { ReactNode } from 'react';

export function EmptyState({
  title,
  description,
  action,
  asPageTitle = false,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  /** true quando este é o único conteúdo da página (early-return) — vira <h1>, não <h3>. */
  asPageTitle?: boolean;
}) {
  const Heading = asPageTitle ? 'h1' : 'h3';
  return (
    <div className="empty-state">
      <Heading>{title}</Heading>
      {description && <p>{description}</p>}
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}
