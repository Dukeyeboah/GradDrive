import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/i)?.[1];
  if (!token) return new NextResponse(null, {status:401});
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'graddrive-e3695';
  const app = getApps().find(a => a.name === 'downloads') ?? initializeApp({projectId}, 'downloads');
  try {
    await getAuth(app).verifyIdToken(token);
  } catch {
    return new NextResponse(null, {status:401});
  }
  const searchParams = request.nextUrl.searchParams;
  const fileUrl = searchParams.get('url');
  const filename = searchParams.get('filename');

  if (fileUrl === 'template:applications' || fileUrl === 'template:budget') {
    const csv = fileUrl === 'template:applications'
      ? 'Company,Role,Job link,Deadline,Date applied,Status,Contact,Next step,Follow-up date,Notes'
      : [
          'Category,Planned,Actual',
          'Take-home income,0,0', 'Other income,0,0', 'Total income,=SUM(B2:B3),=SUM(C2:C3)',
          'Rent,0,0', 'Utilities,0,0', 'Food,0,0', 'Travel,0,0', 'Health,0,0',
          'Loan payments,0,0', 'Savings,0,0', 'Other,0,0',
          'Total allocated,=SUM(B5:B12),=SUM(C5:C12)', 'Remaining,=B4-B13,=C4-C13',
        ].join('\r\n');
    return new NextResponse(csv, {headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="planner.csv"',
      'Cache-Control': 'private, no-store',
    }});
  }
  if (!fileUrl) {
    return NextResponse.json({ error: 'Missing file URL' }, { status: 400 });
  }

  try {
    const source = new URL(fileUrl);
    const bucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'graddrive-e3695.firebasestorage.app';
    if (source.origin !== 'https://firebasestorage.googleapis.com' ||
        !source.pathname.startsWith('/v0/b/' + bucket + '/o/')) {
      return new NextResponse(null, {status:400});
    }
    // Fetch the file from Firebase Storage (server-side, no CORS issues)
    const response = await fetch(fileUrl, {
      method: 'GET',
      redirect: 'error',
      headers: {
        'User-Agent': 'GradDrive-Downloader/1.0',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch file: ${response.statusText}`);
    }

    // Get the file as a blob
    const blob = await response.blob();

    // Return the file with proper download headers
    return new NextResponse(blob, {
      headers: {
        'Content-Type': blob.type || 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${
          filename || 'download'
        }"`,
        'Content-Length': blob.size.toString(),
      },
    });
  } catch (error) {
    console.error('Download error:', error);
    return NextResponse.json(
      { error: 'Failed to download file' },
      { status: 500 }
    );
  }
}
