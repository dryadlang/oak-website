import { NextRequest, NextResponse } from 'next/server';
import { installPackage } from '@/lib/oak';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const { version } = await request.json();
    const result = await installPackage(name, version);

    if (result.success) {
      return NextResponse.json({
        message: 'Package installed successfully',
        output: result.output
      });
    } else {
      return NextResponse.json(
        { error: 'Failed to install package', details: result.error },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error installing package:', error);
    return NextResponse.json(
      { error: 'Failed to install package' },
      { status: 500 }
    );
  }
}