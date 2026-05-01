import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import categoryService from '../services/category.service';
import { toast } from 'react-toastify';
import { ArrowLeft, Save } from 'lucide-react';

const CategoryFormPage = () => {
  const { id } = useParams();
  const isEditMode = !!id;
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    nom: '',
    description: ''
  });

  useEffect(() => {
    if (isEditMode) {
      fetchCategory();
    }
  }, [id]);

  const fetchCategory = async () => {
    try {
      const res = await categoryService.getCategoryById(id);
      setFormData({
        nom: res.data.nom,
        description: res.data.description || ''
      });
    } catch (error) {
      toast.error('Erreur lors du chargement de la catégorie');
      navigate('/categories');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEditMode) {
        await categoryService.updateCategory(id, formData);
        toast.success('Catégorie mise à jour avec succès');
      } else {
        await categoryService.createCategory(formData);
        toast.success('Catégorie créée avec succès');
      }
      navigate('/categories');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/categories" className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
          <ArrowLeft size={24} />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {isEditMode ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
          </h1>
        </div>
      </div>

      <div className="card p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700">Nom de la catégorie</label>
            <input
              type="text"
              name="nom"
              required
              className="input-field"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Ex: Travail, Personnel, Achats..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Description (optionnelle)</label>
            <textarea
              name="description"
              rows="4"
              className="input-field resize-none"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description courte..."
            />
          </div>

          <div className="pt-4 flex justify-end gap-4">
            <Link to="/categories" className="btn-secondary">Annuler</Link>
            <button 
              type="submit" 
              disabled={saving}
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

export default CategoryFormPage;
