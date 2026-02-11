import { NextResponse } from 'next/server';
import { mockDishes } from '@/lib/mock-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pincode = searchParams.get('pincode') || '110001';
  const guna = searchParams.get('guna');
  const spiceLevel = searchParams.get('spiceLevel');

  let dishes = mockDishes;

  if (guna && guna !== 'all') {
    dishes = dishes.filter((d) => d.guna === guna);
  }
  if (spiceLevel) {
    const level = Number(spiceLevel);
    if (!isNaN(level)) dishes = dishes.filter((d) => d.spiceLevel === level);
  }

  return NextResponse.json(dishes);
}
