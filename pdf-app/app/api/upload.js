// pages/api/upload.js
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import clientPromise from '../../lib/mongodb';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  const form = new formidable.IncomingForm({ uploadDir: './public/uploads', keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'Upload failed' });

    const file = files.file[0];
    const newName = Date.now() + '-' + file.originalFilename;
    const newPath = `./public/uploads/${newName}`;
    fs.renameSync(file.filepath, newPath);

    const db = (await clientPromise).db();
    const result = await db.collection('pdfs').insertOne({
      name: file.originalFilename,
      url: `/uploads/${newName}`,
      uploadedAt: new Date(),
    });

    res.json({ pdf: { name: file.originalFilename, url: `/uploads/${newName}` } });
  });
}
