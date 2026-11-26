// frontend/src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import axiosClient from '../api/axiosClient';

export default function Login() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await axiosClient.post('/auth/login', {
        correo_institucional: correo,
        password: password,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('token_session', res.data.token);
      localStorage.setItem('user_data', JSON.stringify(res.data.user));

      if (res.data.user?.tipo_usuario === 'Administrador') {
        navigate('/admin/dashboard');
      } else {
        navigate('/portal-practicante');
      }
    } catch (err) {
      console.error('Error al iniciar sesión:', err);
      setErrorMsg(err.response?.data?.message || 'Error al iniciar sesión. Verifica tus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B1120] flex items-center justify-center p-4 overflow-hidden">
      {/* Malla tecnológica sutil de fondo */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#3B82F6 1px, transparent 1px), radial-gradient(#06B6D4 1px, #0B1120 1px)`,
          backgroundSize: '40px 40px',
          backgroundPosition: '0 0, 20px 20px',
        }}
      />

      {/* Esferas luminosas dinámicas (colores corporativos Matt Innova) */}
      <div className="absolute -top-28 -left-28 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute -bottom-28 -right-28 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Tarjeta principal con acabado moderno y sombra profunda */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl shadow-blue-950/60 border border-white/20 p-8 max-w-sm w-full space-y-5">
        {/* Cabecera con Logotipo Oficial */}
        <div className="flex flex-col items-center text-center">
          <div className="w-full flex items-center justify-center mb-1">
            <img
              src="/logo.png"
              alt="Matt Innova Solution"
              className="w-auto max-w-[200px] max-h-16 object-contain filter drop-shadow-sm mx-auto"
            />
          </div>
          <p className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-wider mt-1">
            Sistema de Certificados Digitales
          </p>
          <h1 className="text-lg font-bold text-slate-800 mt-4">Bienvenido de nuevo</h1>
          <p className="text-xs text-slate-400">Ingresa tus credenciales para acceder al panel administrativo</p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Correo Electrónico Institucional</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="admin@mattinnova.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 font-medium bg-white transition"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="font-semibold text-slate-700">Contraseña de Acceso</label>
              <Link
                to="/recuperar-password"
                className="text-[11px] text-blue-600 hover:text-blue-800 font-medium hover:underline cursor-pointer"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 font-medium bg-white transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-600" />
              <span>Recordar sesión (20 min)</span>
            </label>
            <span className="text-emerald-600 font-medium flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Conexión HTTPS SSL</span>
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#1E56FF] to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-2.5 rounded-lg shadow-lg shadow-blue-600/30 transition disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión →'}
          </button>
        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-500">
            ¿Eres practicante o colaborador?{' '}
            <Link to="/portal-practicante" className="text-blue-600 font-semibold hover:underline">
              Consulta tus certificados aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}