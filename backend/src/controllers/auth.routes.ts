import { Router } from "express";

const router = Router();

// Simulación de login (por ahora sin base de datos)
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Ejemplo sencillo de autenticación
  if (username === "admin" && password === "1234") {
    return res.json({
      success: true,
      message: "Login exitoso",
      token: "fake-jwt-token",
      user: { id: 1, username },
    });
  }

  return res.status(401).json({
    success: false,
    message: "Credenciales inválidas",
  });
});

export default router;