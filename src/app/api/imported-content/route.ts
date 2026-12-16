import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get('path')
  if (!path || !path.startsWith('/')) return NextResponse.json({ items: [] })
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('imported_content')
    .select('id, title, summary, records, created_at')
    .eq('target_path', path)
    .order('created_at', { ascending: false })
    .limit(12)
  if (error) return NextResponse.json({ items: [] })
  return NextResponse.json({ items: data ?? [] })
}
