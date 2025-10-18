// pages/api/bookmark.js
import clientPromise from '../../lib/mongodb';
import { ObjectId } from 'mongodb';

export default async function handler(req, res) {
  const db = (await clientPromise).db();
  const { pdfId, userId } = req.body;

  if (req.method === 'POST') {
    await db.collection('bookmarks').insertOne({ pdfId: new ObjectId(pdfId), userId, createdAt: new Date() });
    return res.json({ success: true });
  }

  if (req.method === 'DELETE') {
    await db.collection('bookmarks').deleteOne({ pdfId: new ObjectId(pdfId), userId });
    return res.json({ success: true });
  }

  res.status(405).end(); // Method not allowed
}
