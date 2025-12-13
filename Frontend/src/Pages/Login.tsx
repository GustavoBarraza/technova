import { useState, useEffect } from "react";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "../Components/UI/Button";
import { UserStore } from "../Services/UserStore";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Crear usuario de prueba si no existe
  useEffect(() => {
    const existingUser = UserStore.findByName("admin");
    if (!existingUser) {
      UserStore.create({
        username: "admin",
        password: "admin123",
        name: "Administrador",
        role: "admin",
      });
    }
  }, []);

  // Redirigir si ya está autenticado
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await login({ username, password });
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error || "Error al iniciar sesión");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Error en el inicio de sesión");
      } else {
        setError("Error interno del servidor");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* LADO IZQUIERDO: Imagen o fondo tech */}
      <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-700 text-white p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/tech-bg.jpg')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-4">Bienvenido a <span className="text-blue-200">TechNova</span></h1>
          <p className="text-lg text-blue-100">Gestión inteligente de productos con estilo.</p>
        </div>
      </div>

      {/* LADO DERECHO: Formulario */}
      <div className="flex items-center justify-center bg-gradient-to-br from-gray-50 to-indigo-100 p-8 animate-fadeIn">
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">
              TechNova
            </h1>
            <p className="text-gray-600 mt-2">Sistema de Gestión de Productos</p>
            <h2 className="mt-6 text-2xl font-semibold text-gray-800">Iniciar Sesión</h2>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Usuario
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                placeholder="Ingresa tu usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                placeholder="Ingresa tu contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isLoading}
              disabled={isLoading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 transition-all duration-200"
            >
              {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>Credenciales de prueba:</p>
            <p className="font-mono bg-gray-100 p-2 rounded mt-2 text-gray-700">
              Usuario: <span className="text-indigo-600 font-semibold">admin</span>
              <br />
              Contraseña: <span className="text-indigo-600 font-semibold">admin123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

