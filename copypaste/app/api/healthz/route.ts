import { kv } from '@/lib/kv'
export async function GET() {
  await kv.ping()
  return Response.json({ ok: true })
}