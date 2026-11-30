export function projectSlug(title = "") {
  return title
    .normalize("NFKD")
    .replace(/\p{Mark}/gu, "")
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProjectRoute() {
  const { pathname, search } = window.location;
  const query = new URLSearchParams(search);
  const projectPath = pathname.slice(import.meta.env.BASE_URL.length);
  const match = /^projects\/([^/]+)\/?$/.exec(projectPath);
  if (match) {
    try {
      return { slug: decodeURIComponent(match[1]) };
    } catch {
      return { slug: "" };
    }
  }
  return query.has("project") ? { id: query.get("project"), source: query.get("source") } : null;
}
