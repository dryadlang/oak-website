import { NextResponse } from 'next/server';
import { getPackageByName } from '@/lib/database';
import pool from '@/lib/database';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name } = await params;
    const packageInfo = await getPackageByName(name);

    if (!packageInfo) {
      return NextResponse.json(
        { error: 'Package not found' },
        { status: 404 }
      );
    }

    // Buscar última versão
    const versionsResult = await pool.query(
      `SELECT version, filename, checksum, file_size, tarball_url, created_at 
       FROM package_versions 
       WHERE package_id = $1 
       ORDER BY created_at DESC 
       LIMIT 1`,
      [packageInfo.id]
    );

    if (versionsResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'No versions found for this package' },
        { status: 404 }
      );
    }

    const latestVersion = versionsResult.rows[0];

    // Retornar formato compatível com Oak CLI
    return NextResponse.json({
      name: packageInfo.name,
      version: latestVersion.version,
      description: packageInfo.description,
      author: null, // TODO: buscar do owner
      license: null, // TODO: adicionar ao schema
      dependencies: {}, // TODO: implementar dependências
      download_url: latestVersion.tarball_url,
      checksum: latestVersion.checksum,
      file_size: parseInt(latestVersion.file_size) || 0,
    });
  } catch (error) {
    console.error('Error fetching package:', error);
    return NextResponse.json(
      { error: 'Package not found' },
      { status: 404 }
    );
  }
}