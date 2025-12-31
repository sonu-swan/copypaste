import { kv } from '@/lib/kv'
import { now } from '@/lib/time'

export async function GET(req: Request, { params }: any) {
  const key = `paste:${params.id}`
  const paste:any = await kv.get(key)
  if (!paste) return Response.json({}, { status: 404 })

  const current = now(req)
  if (paste.expires_at && current >= paste.expires_at) {
    await kv.del(key)
    return Response.json({}, { status: 404 })
  }

  if (paste.max_views !== null && paste.views >= paste.max_views)
    return Response.json({}, { status: 404 })

  paste.views += 1
  await kv.set(key, paste)

  return Response.json({
    content: paste.content,
    remaining_views: paste.max_views === null ? null : Math.max(paste.max_views - paste.views, 0),
    expires_at: paste.expires_at ? new Date(paste.expires_at).toISOString() : null
  })
}