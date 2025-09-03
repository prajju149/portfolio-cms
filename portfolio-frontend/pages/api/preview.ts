import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.query.secret !== process.env.REVALIDATE_SECRET) {
    return res.status(401).json({ message: 'Invalid secret' });
  }
  const slug = req.query.slug;
  if (!slug || typeof slug !== 'string') return res.status(400).json({ message: 'Missing slug' });
  res.setPreviewData({});
  res.writeHead(307, { Location: `/projects/${slug}` });
  res.end();
}
