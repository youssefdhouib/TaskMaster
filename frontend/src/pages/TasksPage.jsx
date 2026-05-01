import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import taskService from '../services/task.service';
import categoryService from '../services/category.service';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { toast } from 'react-toastify';
import { Plus, Edit, Trash2, Calendar, Tag, CheckCircle2, Clock, AlertCircle, ListTodo } from 'lucide-react';

/**
 * Tasks Management Page
 * 
 * The central workspace where users can:
 * - View a paginated/filtered list of all their tasks.
 * - Filter tasks by workflow status (TODO, DONE, etc.) or Category.
 * - Search for specific tasks by title.
 * - Perform inline status updates or trigger task deletion.
 */
const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tasksRes, categoriesRes] = await Promise.all([
        taskService.getAllTasks(),
        categoryService.getAllCategories()
      ]);
      setTasks(tasksRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      try {
        await taskService.deleteTask(id);
        setTasks(tasks.filter(t => t.id !== id));
        toast.success('Tâche supprimée');
      } catch (error) {
        toast.error('Erreur lors de la suppression');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await taskService.changeTaskStatus(id, newStatus);
      setTasks(tasks.map(t => t.id === id ? { ...t, statut: newStatus } : t));
      toast.success('Statut mis à jour');
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du statut');
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchStatus = statusFilter === 'ALL' || task.statut === statusFilter;
    const matchCategory = categoryFilter === 'ALL' || task.categorieId.toString() === categoryFilter;
    const matchSearch = task.titre.toLowerCase().includes(searchQuery.toLowerCase());
    return matchStatus && matchCategory && matchSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'DONE': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 flex items-center gap-1"><CheckCircle2 size={12}/> Terminée</span>;
      case 'IN_PROGRESS': return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 flex items-center gap-1"><Clock size={12}/> En cours</span>;
      default: return <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-800 flex items-center gap-1"><AlertCircle size={12}/> À faire</span>;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'HIGH': return <span className="text-red-600 font-bold text-xs uppercase tracking-wider">Haute</span>;
      case 'MEDIUM': return <span className="text-amber-600 font-bold text-xs uppercase tracking-wider">Moyenne</span>;
      default: return <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">Basse</span>;
    }
  };

  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Mes Tâches</h1>
          <p className="text-slate-500 mt-1">Gérez et suivez l'avancement de vos tâches.</p>
        </div>
        <Link to="/tasks/new" className="btn-primary flex items-center gap-2 whitespace-nowrap">
          <Plus size={20} /> Nouvelle Tâche
        </Link>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input 
          type="text" 
          placeholder="Rechercher une tâche..." 
          className="input-field"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select 
          className="input-field"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">Tous les statuts</option>
          <option value="TODO">À faire</option>
          <option value="IN_PROGRESS">En cours</option>
          <option value="DONE">Terminées</option>
        </select>
        <select 
          className="input-field"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="ALL">Toutes les catégories</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.nom}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <div key={task.id} className={`card p-5 border-t-4 hover:shadow-md transition-shadow ${task.statut === 'DONE' ? 'border-t-green-500 bg-slate-50' : task.priorite === 'HIGH' ? 'border-t-red-500' : 'border-t-primary-500'}`}>
              <div className="flex justify-between items-start mb-4">
                {getStatusBadge(task.statut)}
                {getPriorityBadge(task.priorite)}
              </div>
              
              <h3 className={`text-lg font-bold text-slate-900 mb-2 ${task.statut === 'DONE' ? 'line-through text-slate-500' : ''}`}>
                {task.titre}
              </h3>
              
              {task.description && (
                <p className="text-slate-600 text-sm mb-4 line-clamp-2">{task.description}</p>
              )}
              
              <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
                <div className="flex items-center text-sm text-slate-500 gap-2">
                  <Calendar size={14} /> 
                  <span>Échéance: <span className={new Date(task.dateLimite) < new Date() && task.statut !== 'DONE' ? 'text-red-500 font-bold' : ''}>{format(new Date(task.dateLimite), 'dd MMM yyyy', { locale: fr })}</span></span>
                </div>
                <div className="flex items-center text-sm text-slate-500 gap-2">
                  <Tag size={14} /> 
                  <span className="bg-slate-100 px-2 rounded-md">{task.categorieNom}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mt-6">
                <select 
                  className="text-sm border-slate-300 rounded focus:ring-primary-500 focus:border-primary-500"
                  value={task.statut}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                >
                  <option value="TODO">À faire</option>
                  <option value="IN_PROGRESS">En cours</option>
                  <option value="DONE">Terminée</option>
                </select>
                
                <div className="flex gap-2">
                  <Link to={`/tasks/edit/${task.id}`} className="text-blue-600 hover:bg-blue-50 p-2 rounded-full transition-colors">
                    <Edit size={18} />
                  </Link>
                  <button onClick={() => handleDelete(task.id)} className="text-red-600 hover:bg-red-50 p-2 rounded-full transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-xl border border-slate-200 border-dashed">
            <ListTodo size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-lg">Aucune tâche trouvée</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TasksPage;
