export function validateCreate(b: any) {
  if (!b.content || typeof b.content !== "string") return "Invalid content"
  if (b.ttl_seconds && b.ttl_seconds < 1) return "Invalid TTL"
  if (b.max_views && b.max_views < 1) return "Invalid views"
  return null
}