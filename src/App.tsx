import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

// Telas carregadas sob demanda (cada uma vira um arquivo separado no build)
const Dashboard = lazy(() => import('./components/Dashboard'));
const Pacientes = lazy(() => import('./components/Pacientes'));
const Profissionais = lazy(() => import('./components/Profissionais'));
const Usuarios = lazy(() => import('./components/Usuarios'));
const Agendamentos = lazy(() => import('./components/Agendamentos'));
const Atendimentos = lazy(() => import('./components/Atendimentos'));
const EvolucaoMedica = lazy(() => import('./components/EvolucaoMedica'));
const FilaEspera = lazy(() => import('./components/FilaEspera'));
const PreferenciaHorario = lazy(() => import('./components/PreferenciaHorario'));
const UnidadesSaude = lazy(() => import('./components/UnidadesSaude'));
const InstrucoesPos = lazy(() => import('./components/InstrucoesPos'));
const MateriaisTreinamento = lazy(() => import('./components/MateriaisTreinamento'));
const Relatorios = lazy(() => import('./components/Relatorios'));
const Logs = lazy(() => import('./components/Logs'));

// Telas de Impressão e Ficha
const ImpressaoEvolucao = lazy(() => import('./components/ImpressaoEvolucao'));
const ImpressaoInstrucao = lazy(() => import('./components/ImpressaoInstrucao'));
const FichaPaciente = lazy(() => import('./components/FichaPaciente'));
const ImpressaoAtestado = lazy(() => import('./components/ImpressaoAtestado'));

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedToken = localStorage.getItem('authToken');
    if (savedUser && savedToken) {
      setCurrentUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (user: any) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar userRole={currentUser?.papel} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar currentUser={currentUser} onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto p-6">
          <Suspense fallback={<div className="p-6 text-sm text-slate-500">Carregando...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard currentUser={currentUser} />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/profissionais" element={<Profissionais />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/agendamentos" element={<Agendamentos />} />
            <Route path="/atendimentos" element={<Atendimentos />} />
            <Route path="/evolucao" element={<EvolucaoMedica />} />
            <Route path="/fila" element={<FilaEspera />} />
            <Route path="/preferencias" element={<PreferenciaHorario />} />
            <Route path="/unidades" element={<UnidadesSaude />} />
            <Route path="/instrucoes" element={<InstrucoesPos />} />
            <Route path="/materiais" element={<MateriaisTreinamento currentUser={currentUser} />} />
            <Route path="/relatorios" element={<Relatorios />} />
            <Route path="/logs" element={<Logs />} />
            
            {/* --- NOVAS ROTAS --- */}
            <Route path="/pacientes/:id/ficha" element={<FichaPaciente />} />
            <Route path="/imprimir/atestado" element={<ImpressaoAtestado />} />
            {/* --- ROTAS DE IMPRESSÃO EXISTENTES --- */}
            <Route path="/imprimir/evolucao" element={<ImpressaoEvolucao />} />
            <Route path="/imprimir/instrucao" element={<ImpressaoInstrucao />} />

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          </Suspense>
        </main>
      </div>
    </div>
  );
}
