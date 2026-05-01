import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import categoryService from '../services/category.service';
import { toast } from 'react-toastify';
import { Plus, Edit, Trash2, Tags } from 'lucide-react';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await categoryService.getAllCategories();
      setCategories(res.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des catégories');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ? Cette action est impossible si des tâches y sont liées.')) {
      try {
        await categoryService.deleteCategory(id);
        setCategories(categories.filter(c => c.id !== id));
        toast.success('Catégorie supprimée');
      } catch (error) {
        toast.error(error.response?.data?.message || 'Erreur lors de la suppression');
      }
    }
  };

  if (loading) return <div className="text-center py-10">Chargement...</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Catégories</h1>
          <p className="text-slate-500 mt-1">Gérez les catégories de vos tâches.</p>
        </div>
        <Link to="/categories/new" className="btn-primary flex items-center gap-2">
          <Plus size={20} /> Nouvelle Catégorie
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {categories.length > 0 ? (
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Nom
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Description
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {categories.map((category) => (
                <tr key={category.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-primary-100 text-primary-600 rounded flex items-center justify-center">
                        <Tags size={16} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-slate-900">{category.nom}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-slate-500">{category.description || '-'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Link to={`/categories/edit/${category.id}`} className="text-blue-600 hover:text-blue-900 mr-4 inline-flex items-center gap-1">
                      <Edit size={16} /> Modifier
                    </Link>
                    <button onClick={() => handleDelete(category.id)} className="text-red-600 hover:text-red-900 inline-flex items-center gap-1">
                      <Trash2 size={16} /> Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-12 text-center text-slate-500">
            <Tags size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-lg">Aucune catégorie existante</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoriesPage;
