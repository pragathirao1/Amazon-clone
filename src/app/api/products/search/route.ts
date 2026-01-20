import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    const category = searchParams.get('category');

    try {
        let sql = 'SELECT * FROM products';
        const params: any[] = [];
        const constraints: string[] = [];

        if (category && category !== 'All') {
            constraints.push('category = ?');
            params.push(category);
        }

        if (constraints.length > 0) {
            sql += ' WHERE ' + constraints.join(' AND ');
        }

        const stmt = db.prepare(sql);
        let products = stmt.all(...params);

        if (q) {
            try {
                const regex = new RegExp(q, 'i');
                products = products.filter((p: any) => regex.test(p.name) || regex.test(p.description));
            } catch (e) {
                // Fallback to simple inclusion if regex fails
                const lowerQ = q.toLowerCase();
                products = products.filter((p: any) =>
                    p.name.toLowerCase().includes(lowerQ) ||
                    (p.description && p.description.toLowerCase().includes(lowerQ))
                );
            }
        }

        return NextResponse.json(products);
    } catch (error) {
        console.error('Database error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
