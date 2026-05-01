import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import taskService from '../services/task.service';
import categoryService from '../services/category.service';
import { toast } from 'react-toastify';
import { ArrowLeft, Save } from 'lucide-react';

const TaskFormPage = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();
  
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    dateLimite: '',
    statut: 'TODO',
    priorite: 'MEDIUM',
    categorieId: ''
  });

  useEffect(() => {
    fetchCategories();
    if (isEditMode) {
      fetchTask();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const res = await categoryService.getAllCategories();
      setCategories(res.data);
      if (res.data.length > 0 && !isEditMode) {
        setFormData(prev => ({ ...prev, categorieId: res.data[0].id }));
      }
    } catch (error) {
      toast.error('Erreur lors du chargement des catégories');
    }
  };

  const fetchTask = async () => {
    try {
      const res = await taskService.getTaskById(id);
      const task = res.data;
      setFormData({
        titre: task.titre,
        description: task.description || '',
        dateLimite: task.dateLimite,
        statut: task.statut,
        priorite: task.priorite,
        categorieId: task.categorieId
      });
    } catch (error) {
      toast.error('Erreur lors du chargement de la tâche');
      navigate('/tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.categorieId) {
      toast.error('Veuillez sélectionner une catégorie');
      return;
    }

    setSaving(true);
    try {
      if (isEditMode) {
        await taskService.updateTask(id, formData);
        toast.success('Tâche mise à jour avec succès');
      } else {
        await taskService.createTask(formData);
        toast.success('Tâche créée avec succès');
      }
      navigate('/tasks');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/tasks" className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {isEditMode ? 'Modifier la tâche' : 'Nouvelle tâche'}
          </h1>
        </div>
      </div>

      <div className="card p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Titre</label>
            <input
              type="text"
              name="titre"
              required
              className="input-field"
              value={formData.titre}
              onChange={handleChange}
              placeholder="Ex: Faire les courses"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Description</label>
            <textarea
              name="description"
              rows="4"
              className="input-field resize-none"
              value={formData.description}
              onChange={handleChange}
              placeholder="Détails de la tâche..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700">Date limite</label>
              <input
                type="date"
                name="dateLimite"
                required
                className="input-field"
                value={formData.dateLimite}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Catégorie</label>
              {categories.length === 0 ? (
                <div className="mt-1 text-sm text-red-500">
                  Veuillez d'abord créer une catégorie. <Link to="/categories/new" className="underline">Créer ici</Link>.
                </div>
              ) : (
                <select
                  name="categorieId"
                  required
                  className="input-field"
                  value={formData.categorieId}
                  onChange={handleChange}
                >
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.nom}</option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Priorité</label>
              <select
                name="priorite"
                required
                className="input-field"
                value={formData.priorite}
                onChange={handleChange}
              >
                <option value="LOW">Basse</option>
                <option value="MEDIUM">Moyenne</option>
                <option value="HIGH">Haute</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Statut</label>
              <select
                name="statut"
                required
                className="input-field"
                value={formData.statut}
                onChange={handleChange}
              >
                <option value="TODO">À faire</option>
                <option value="IN_PROGRESS">En cours</option>
                <option value="DONE">Terminée</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-4">
            <Link to="/tasks" className="btn-secondary">Annuler</Link>
            <button 
              type="submit" 
              disabled={saving || categories.length === 0}
              className="btn-primary flex items-center gap-2"
            >
              <Save size={18} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskFormPage;
