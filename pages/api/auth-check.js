export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.substring(7);
  
  try {
    // Decode the simple token (in production, verify proper JWT)
    const decoded = Buffer.from(token, 'base64').toString('utf-8');
    const [id, email] = decoded.split(':');
    
    if (!id || !email) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    res.status(200).json({
      authenticated: true,
      user: { id: parseInt(id), email }
    });
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}