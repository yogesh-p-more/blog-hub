// Mock database
const users = [
  { id: 1, name: 'Demo User', email: 'demo@example.com', password: 'password123' }
];

function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  // Find user
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Generate a simple token (in production, use proper JWT)
  const token = Buffer.from(`${user.id}:${user.email}`).toString('base64');

  res.status(200).json({
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
}

export {
  handler
}