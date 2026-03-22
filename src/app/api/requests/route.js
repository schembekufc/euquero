import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function POST(req) {
  try {
    const body = await req.json();
    const { request_text, is_anonymous, user_email } = body;

    if (!request_text) {
      return NextResponse.json({ error: 'O pedido não pode estar vazio.' }, { status: 400 });
    }

    const db = getDb();
    
    const stmt = db.prepare(`
      INSERT INTO requests (request_text, is_anonymous, user_email) 
      VALUES (?, ?, ?)
    `);

    const result = stmt.run(
      request_text,
      is_anonymous ? 1 : 0,
      is_anonymous ? null : user_email
    );

    return NextResponse.json({ success: true, id: result.lastInsertRowid }, { status: 201 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Falha ao salvar o pedido.' }, { status: 500 });
  }
}
