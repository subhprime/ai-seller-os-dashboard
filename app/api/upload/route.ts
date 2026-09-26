import { NextRequest, NextResponse } from 'next/server';
import { parse } from 'papaparse';
import { readFileSync } from 'fs';
import * as XLSX from 'xlsx';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  const ext = file.name.split('.').pop()?.toLowerCase();

  try {
    if (ext === 'csv') {
      // CSV handling
      const text = await file.text();
      const parsed = parse(text, { header: true });
      return NextResponse.json({ parsed });

    } else if (ext === 'xlsx' || ext === 'xls') {
      // XLSX handling
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);
      return NextResponse.json({ json });

    } else if (ext === 'pdf') {
      // PDF handling placeholder
      // Normally process PDF or store it
      return NextResponse.json({ message: 'PDF upload received' });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Upload or parsing failed' }, { status: 500 });
  }

  return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 });
}
