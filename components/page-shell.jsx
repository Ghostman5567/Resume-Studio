/** Standard content width for app pages (not full-bleed resume site). */
export function PageShell({ children, className = "" }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
