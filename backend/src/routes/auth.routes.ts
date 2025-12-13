import { Router } from 'express';

const router = Router();

// Simulación de login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (email === 'admin@admin.com' && password === '123456') {
    return res.json({
      success: true,
      message: 'Login exitoso',
      token: 'fake-jwt-token',
      user: { id: 1, name: 'Admin' }
    });
  }

  res.status(401).json({ success: false, message: 'Credenciales inválidas' });
});

export default router;
