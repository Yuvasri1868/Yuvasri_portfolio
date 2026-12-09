// Renders a real link when `href` is set; otherwise a disabled control,
// so un-configured links never lead to a dead or invented URL.
export default function SafeLink({ href, children, className = "", label, ...rest }) {
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={className}
        aria-label={label}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <span className={`${className} is-disabled`} role="link" aria-disabled="true" aria-label={`${label || "Link"} (link coming soon)`} title="Link coming soon" tabIndex={0}>
      {children}
    </span>
  );
}
