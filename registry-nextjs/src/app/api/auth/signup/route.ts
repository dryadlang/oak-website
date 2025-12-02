import { NextRequest, NextResponse } from 'next/server';
import { registerUser } from '@/lib/auth';
import { initDatabase } from '@/lib/database';

// Initialize database
let dbInitialized = false;

async function initializeDB() {
  if (!dbInitialized) {
    try {
      await initDatabase();
      dbInitialized = true;
      console.log('Database initialized successfully');
    } catch (error) {
      console.error('Failed to initialize database:', error);
    }
  }
}

export async function POST(request: NextRequest) {
  await initializeDB();

  try {
    const { username, email, password, fullName } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json(
        { error: 'Username, email and password are required' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters long' },
        { status: 400 }
      );
    }

    const result = await registerUser(username, email, password, fullName);

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('Signup error:', error);
    const message = error instanceof Error ? error.message : 'Failed to create account';
    return NextResponse.json(
      { error: message },
      { status: 400 }
    );
  }
}