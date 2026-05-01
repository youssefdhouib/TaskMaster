import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import taskService from '../services/task.service';
import { AuthContext } from '../context/AuthContext';
import { CheckCircle2, Clock, ListTodo, Plus, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';

/**
 * Dashboard Page
 * 
 * Provides a high-level overview of the user's productivity.
 * - Fetches aggregated statistics from the backend on load.
 * - Displays summary cards for total, pending, and completed tasks.
 * - Visualizes progress with a dynamic progress bar.
 */
const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await taskService.getDashboardStats();
      setStats(response.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des statistiques');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500 mt-1">Bienvenue, voici un aperçu de vos tâches.</p>
        </div>
        <Link to="/tasks/new" className="btn-primary flex items-center gap-2">
          <Plus size={20} /> Nouvelle Tâche
        </Link>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <StatCard 
            title="Total Tâches" 
            value={stats.totalTasks} 
            icon={<ListTodo size={24} className="text-blue-600" />}
            bgColor="bg-blue-50"
          />
          <StatCard 
            title="À faire" 
            value={stats.todoTasks} 
            icon={<Clock size={24} className="text-slate-600" />}
            bgColor="bg-slate-100"
          />
          <StatCard 
            title="En cours" 
            value={stats.inProgressTasks} 
            icon={<TrendingUp size={24} className="text-amber-600" />}
            bgColor="bg-amber-50"
          />
          <StatCard 
            title="Terminées" 
            value={stats.doneTasks} 
            icon={<CheckCircle2 size={24} className="text-primary-600" />}
            bgColor="bg-primary-50"
          />
        </div>
      )}

      <div className="mt-10 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Progression</h2>
        {stats && stats.totalTasks > 0 ? (
          <div>
            <div className="flex justify-between mb-2 text-sm text-slate-600">
              <span>Tâches accomplies</span>
              <span className="font-bold">{Math.round((stats.doneTasks / stats.totalTasks) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-4">
              <div 
                className="bg-primary-500 h-4 rounded-full transition-all duration-500" 
                style={{ width: `${(stats.doneTasks / stats.totalTasks) * 100}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <p className="text-slate-500 text-center py-4">Aucune tâche pour le moment. Commencez par en créer une !</p>
        )}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, bgColor }) => (
  <div className="card p-6 flex items-center justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
    </div>
    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${bgColor}`}>
      {icon}
    </div>
  </div>
);

export default DashboardPage;
