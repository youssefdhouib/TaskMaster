import React, { useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle2, List, Shield, Zap } from 'lucide-react';

const HomePage = () => {
  const { user } = useContext(AuthContext);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-20 text-center">
      <div className="max-w-3xl space-y-8">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Gérez vos tâches avec <span className="text-primary-600">simplicité</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          TaskMaster est l'outil parfait pour organiser votre quotidien. Planifiez, priorisez et atteignez vos objectifs facilement.
        </p>
        
        <div className="flex gap-4 justify-center pt-4">
          <Link to="/register" className="btn-primary px-8 py-3 text-lg">Commencer gratuitement</Link>
          <Link to="/login" className="btn-secondary px-8 py-3 text-lg">Se connecter</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20 pt-10 border-t border-slate-200 text-left">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
              <List size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Organisation</h3>
            <p className="text-slate-600">Classez vos tâches par catégories et priorités pour ne plus rien oublier.</p>
          </div>
          
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Productivité</h3>
            <p className="text-slate-600">Suivez votre progression grâce au tableau de bord et restez motivé.</p>
          </div>
          
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-4">
              <Shield size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Sécurisé</h3>
            <p className="text-slate-600">Vos données sont protégées grâce à une authentification moderne.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
