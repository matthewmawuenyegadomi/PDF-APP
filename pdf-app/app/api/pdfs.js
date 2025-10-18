// pages/api/pdfs.js
import clientPromise from '../../lib/mongodb';

export default async function handler(req, res) {
  const db = (await clientPromise).db();
  const pdfs = await db.collection('pdfs').find().sort({ uploadedAt: -1 }).toArray();
  res.json(pdfs);
}
