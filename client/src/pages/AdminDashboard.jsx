import { useState, useEffect } from 'react';
import API from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORIES = ['Mammals', 'Birds', 'Reptiles', 'Aquatic', 'Insects'];
const CONSERVATION_STATUSES = [
  'Least Concern', 
  'Near Threatened', 
  'Vulnerable', 
  'Endangered', 
  'Critically Endangered', 
  'Extinct', 
  'Data Deficient'
];

function AdminDashboard() {
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [currentAnimal, setCurrentAnimal] = useState(null);

  // Form State
  const initialFormState = {
    name: '',
    scientificName: '',
    category: 'Mammals',
    habitat: '',
    diet: '',
    lifespan: '',
    description: '',
    conservationStatus: 'Least Concern',
    images: '',
    funFacts: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  // Fetch data
  const fetchAllAnimals = async () => {
    try {
      setLoading(true);
      const res = await API.get('/animals?limit=1000&sort=-createdAt');
      setAnimals(res.data.data);
    } catch (err) {
      setError('Failed to fetch animals');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAnimals();
  }, []);

  // Handlers
  const handleOpenEdit = (animal) => {
    setCurrentAnimal(animal);
    setFormData({
      ...animal,
      images: animal.images ? animal.images.join(', ') : '',
      funFacts: animal.funFacts ? animal.funFacts.join('\\n') : ''
    });
    setIsModalOpen(true);
  };

  const handleOpenCreate = () => {
    setCurrentAnimal(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const handleOpenDelete = (animal) => {
    setCurrentAnimal(animal);
    setIsDeleteModalOpen(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form Submission (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    
    try {
      // Process strings into arrays
      const payload = {
        ...formData,
        images: formData.images.split(',').map(s => s.trim()).filter(s => s),
        funFacts: formData.funFacts.split('\\n').map(s => s.trim()).filter(s => s)
      };

      if (currentAnimal) {
        await API.put(`/animals/${currentAnimal._id}`, payload);
      } else {
        await API.post('/animals', payload);
      }
      
      setIsModalOpen(false);
      fetchAllAnimals(); // Refresh list
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Error saving animal');
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Action
  const handleDelete = async () => {
    setActionLoading(true);
    try {
      await API.delete(`/animals/${currentAnimal._id}`);
      setIsDeleteModalOpen(false);
      fetchAllAnimals(); // Refresh
    } catch (err) {
      console.error(err);
      alert('Failed to delete animal');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 page-enter">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <span className="p-2 bg-dark-200 dark:bg-dark-800 rounded-lg">⚙️</span> 
            Dashboard Console
          </h1>
          <p className="text-dark-500 mt-1">Manage the encyclopedia database</p>
        </div>
        
        <button 
          onClick={handleOpenCreate}
          className="btn-primary flex items-center gap-2"
        >
          <span className="text-xl">+</span> Add New Animal
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6">{error}</div>
      )}

      {/* Table Section */}
      <div className="bg-white dark:bg-dark-900 rounded-2xl shadow-sm border border-dark-200 dark:border-dark-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-dark-50 dark:bg-dark-800/50 border-b border-dark-200 dark:border-dark-800 text-sm font-semibold text-dark-500 uppercase tracking-wider">
                <th className="p-4 pl-6">Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-100 dark:divide-dark-800">
              {animals.map(animal => (
                <tr key={animal._id} className="hover:bg-dark-50/50 dark:hover:bg-dark-800/30 transition-colors">
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-3">
                      <img src={animal.images?.[0] || 'https://via.placeholder.com/40'} alt={animal.name} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <div className="font-bold text-dark-900 dark:text-gray-100">{animal.name}</div>
                        <div className="text-xs text-dark-400 italic">{animal.scientificName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="badge bg-primary-50 dark:bg-primary-900/30 text-primary-600 border border-primary-200 dark:border-primary-800">
                      {animal.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm font-medium">{animal.conservationStatus}</span>
                  </td>
                  <td className="p-4 text-right pr-6 space-x-2">
                    <button 
                      onClick={() => handleOpenEdit(animal)}
                      className="px-3 py-1 rounded bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-sm"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleOpenDelete(animal)}
                      className="px-3 py-1 rounded bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {animals.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-8 text-dark-400">No animals found. Add one!</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ----------- MODALS ----------- */}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-dark-900 rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto border border-dark-200 dark:border-dark-700 shadow-2xl animate-scale-in">
            
            <div className="sticky top-0 bg-white dark:bg-dark-900 p-6 border-b border-dark-100 dark:border-dark-800 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold">{currentAnimal ? 'Edit Animal' : 'Add New Animal'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-dark-400 hover:text-red-500 text-2xl font-bold p-1">&times;</button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-1">Name *</label>
                  <input required name="name" value={formData.name} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Scientific Name *</label>
                  <input required name="scientificName" value={formData.scientificName} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="input-field">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Conservation Status</label>
                  <select name="conservationStatus" value={formData.conservationStatus} onChange={handleChange} className="input-field">
                    {CONSERVATION_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Habitat *</label>
                  <input required name="habitat" value={formData.habitat} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Diet *</label>
                  <input required name="diet" value={formData.diet} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-1">Lifespan *</label>
                  <input required name="lifespan" value={formData.lifespan} onChange={handleChange} className="input-field" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">Description *</label>
                <textarea required name="description" value={formData.description} onChange={handleChange} rows="4" className="input-field"></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">Image URLs (comma separated)</label>
                <input name="images" value={formData.images} onChange={handleChange} className="input-field" placeholder="https://..., https://..." />
              </div>

              <div>
                <label className="block text-sm font-bold mb-1">Fun Facts (one per line)</label>
                <textarea name="funFacts" value={formData.funFacts} onChange={handleChange} rows="4" className="input-field" placeholder="Fact 1\nFact 2"></textarea>
              </div>

              <div className="pt-4 border-t border-dark-100 dark:border-dark-800 flex justify-end gap-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancel</button>
                <button type="submit" disabled={actionLoading} className="btn-primary">
                  {actionLoading ? 'Saving...' : 'Save Animal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 max-w-md w-full text-center border border-red-500/30 shadow-2xl shadow-red-500/20 animate-scale-in">
            <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">🗑️</div>
            <h2 className="text-2xl font-bold mb-2">Delete Animal?</h2>
            <p className="text-dark-500 mb-8">
              Are you sure you want to permanently delete <strong>{currentAnimal?.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setIsDeleteModalOpen(false)} 
                className="btn-secondary w-full"
                disabled={actionLoading}
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete} 
                className="btn-danger w-full"
                disabled={actionLoading}
              >
                {actionLoading ? 'Deleting...' : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
