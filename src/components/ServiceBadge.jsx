export function ServiceBadge({ vrsta = 'kategorija', children }) {
  return <span className={`storitev-znacka znacka-${vrsta}`}>{children}</span>;
}
