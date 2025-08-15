// Mock database
let users = [
  { id: 1, name: 'Demo User', email: 'demo@example.com', password: 'password123' }
];

let nextUserId = 2;

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Check if user already exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Create new user
  const newUser = {
    id: nextUserId++,
    name,
    email,
    password // In a real app, this would be hashed
  };

  users.push(newUser);

  // Generate a simple token (in production, use proper JWT)
  const token = Buffer.from(`${newUser.id}:${newUser.email}`).toString('base64');

  res.status(201).json({
    message: 'User created successfully',
    token,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email
    }
  });
}