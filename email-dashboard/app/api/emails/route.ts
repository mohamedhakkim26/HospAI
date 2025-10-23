import { NextResponse } from 'next/server'
// @ts-ignore
const { Pool } = require('pg')

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'email_automation',
  user: 'postgres',
  password: '2004'
})  

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || 'all'
  const timeRange = searchParams.get('timeRange') || '7d'

  // Calculate date range
  const days = parseInt(timeRange.replace('d', ''))
  const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000)

  try {
    const query = `
      SELECT 
        id,
        sender,
        subject,
        content,
        category,
        attachment,
        received_at as timestamp
      FROM emails
      WHERE received_at >= $1
        AND ($2 = 'all' OR category = $2)
      ORDER BY received_at DESC
    `
    
    const result = await pool.query(query, [startDate, category])
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Database error' }, { status: 500 })
  }
}
