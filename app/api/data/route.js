import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const DB_FILE = path.join(process.cwd(), 'db.json');

export async function GET() {
  try {
    // Try to read the file
    const data = await fs.readFile(DB_FILE, 'utf8');
    return NextResponse.json(JSON.parse(data));
  } catch (error) {
    // If the file doesn't exist, return empty states to let frontend initialize it
    if (error.code === 'ENOENT') {
      return NextResponse.json({ history: [], stock: null, recipes: null });
    }
    return NextResponse.json({ error: 'Failed to read database' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Validate we have stock and recipes objects before overwriting
    if (!data || typeof data !== 'object') {
      return NextResponse.json({ error: 'Invalid data format' }, { status: 400 });
    }
    
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Database write error:', error);
    return NextResponse.json({ error: 'Failed to write database' }, { status: 500 });
  }
}
