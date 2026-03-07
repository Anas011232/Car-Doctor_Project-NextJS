import dbConnect from '@/lib/dbConnect';

export async function POST(req) {

    const body=await req.json();

    const collection=await dbConnect("bookings");

    await collection.insertOne({
        ...body,
        createdAt: new Date()
    })

  return  new Response(JSON.stringify({ success: true }), { status: 200 });
}
