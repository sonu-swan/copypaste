import { kv } from '@/lib/kv'
import { escape } from 'lodash'

export default async function Page({ params }: any) {
  const paste:any = await kv.get(`paste:${params.id}`)
  if (!paste) return <h1>404</h1>
  return <pre style={{whiteSpace:'pre-wrap'}}>{escape(paste.content)}</pre>
}