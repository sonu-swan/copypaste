import { kv } from '@/lib/kv'
import { nanoid } from 'nanoid'
import { validateCreate } from '@/lib/validate'

export async function POST(req: Request) {
  const body = await req.json()
  const error = validateCreate(body)
  if (error) return Response.json({ error }, { status: 400 })

  const id = nanoid(10)
  const now = Date.now()

  await kv.set(`paste:${id}`, {
    content: body.content,
    created_at: now,
    expires_at: body.ttl_seconds ? now + body.ttl_seconds * 1000 : null,
    max_views: body.max_views ?? null,
    views: 0
  })

  return Response.json({
    id,
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`
  })
}