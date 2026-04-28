import { useState, useEffect } from 'react';
import API from '../api/axios';
import { CardSkeleton } from '../components/LoadingSpinner';

function ComparePage() {
  const [allAnimals, setAllAnimals] = useState([]);
  const [animal1Id, setAnimal1Id] = useState('');
  const [animal2Id, setAnimal2Id] = useState('');
  
  const [animal1, setAnimal1] = useState(null);
  const [animal2, setAnimal2] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [fetchingDetails, setFetchingDetails] = useState(false);

  // Initial load: fetch minified list for dropdowns
  useEffect(() => {
    const fetchAllList = async () => {
      try {
        setLoading(true);
        // Get all animals without pagination for dropdowns (in prod, use search/autocomplete instead)
        const res = await API.get('/animals?limit=100&sort=name');
        setAllAnimals(res.data.data);
      } catch (err) {
        console.error('Error fetching list for compare:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllList();
  }, []);

  // Fetch full details when IDs change
  useEffect(() => {
    const fetchDetails = async () => {
      if (!animal1Id && !animal2Id) return;
      
      setFetchingDetails(true);
      try {
        const promises = [];
        if (animal1Id) promises.push(API.get(`/animals/${animal1Id}`));
        else promises.push(Promise.resolve(null));
        
        if (animal2Id) promises.push(API.get(`/animals/${animal2Id}`));
        else promises.push(Promise.resolve(null));
        
        const [res1, res2] = await Promise.all(promises);
        
        if (res1) setAnimal1(res1.data.data);
        if (res2) setAnimal2(res2.data.data);
      } catch (err) {
        console.error('Error fetching compare details:', err);
      } finally {
        setFetchingDetails(false);
      }
    };

    fetchDetails();
  }, [animal1Id, animal2Id]);

  const renderStatRow = (label, stat1, stat2, icon) => {
    // Determine winner purely for UX visual flair (just highlighting both for now unless numeric)
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border-b border-dark-100 dark:border-dark-800 last:border-0 hover:bg-dark-50 dark:hover:bg-dark-800/50 transition-colors rounded-xl">
        <div className="md:col-start-2 row-start-1 md:row-auto flex items-center justify-center font-bold text-dark-500 uppercase tracking-wide text-xs">
          {icon} {label}
        </div>
        <div className="text-center md:text-right font-medium row-start-2 md:row-auto md:col-start-1">
          {stat1 || '-'}
        </div>
        <div className="text-center md:text-left font-medium row-start-3 md:row-auto md:col-start-3">
          {stat2 || '-'}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10 page-enter">
        <div className="h-20 skeleton mb-10 w-1/3"></div>
        <div className="grid grid-cols-2 gap-8">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-black mb-4"><span className="text-primary-500">⚖️</span> Compare Animals</h1>
        <p className="text-xl text-dark-500 dark:text-dark-400">Select two animals to compare their traits head-to-head.</p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white dark:bg-dark-900 rounded-2xl p-6 shadow-sm border border-dark-200 dark:border-dark-700">
          <label className="block text-sm font-bold text-dark-500 mb-2">Animal 1 (Left)</label>
          <select 
            className="input-field"
            value={animal1Id}
            onChange={(e) => setAnimal1Id(e.target.value)}
          >
            <option value="">-- Select an animal --</option>
            {allAnimals.map(a => (
              <option key={a._id} value={a._id} disabled={a._id === animal2Id}>{a.name} ({a.category})</option>
            ))}
          </select>
        </div>
        
        <div className="bg-white dark:bg-dark-900 rounded-2xl p-6 shadow-sm border border-dark-200 dark:border-dark-700">
          <label className="block text-sm font-bold text-dark-500 mb-2">Animal 2 (Right)</label>
          <select 
            className="input-field"
            value={animal2Id}
            onChange={(e) => setAnimal2Id(e.target.value)}
          >
            <option value="">-- Select an animal --</option>
            {allAnimals.map(a => (
              <option key={a._id} value={a._id} disabled={a._id === animal1Id}>{a.name} ({a.category})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Area */}
      {fetchingDetails ? (
        <div className="grid grid-cols-2 gap-8 animate-pulse">
           <div className="h-96 skeleton"></div>
           <div className="h-96 skeleton"></div>
        </div>
      ) : animal1 || animal2 ? (
        <div className="bg-white dark:bg-dark-900 rounded-3xl shadow-xl border border-dark-100 dark:border-dark-800 overflow-hidden animate-scale-in">
          
          {/* Header Images */}
          <div className="grid grid-cols-2">
            <div className="h-48 md:h-64 bg-dark-800 relative">
              {animal1 && (
                <>
                  <img src={animal1.images[0]} alt={animal1.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent flex items-end p-4">
                    <h3 className="text-xl md:text-3xl font-bold text-white drop-shadow-md">{animal1.name}</h3>
                  </div>
                </>
              )}
            </div>
            <div className="h-48 md:h-64 bg-dark-800 relative border-l-4 border-white dark:border-dark-900">
              <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white dark:bg-dark-900 rounded-full z-10 flex items-center justify-center font-bold shadow-lg border-2 border-dark-100 dark:border-dark-800 hidden md:flex">
                VS
              </div>
              {animal2 && (
                <>
                  <img src={animal2.images[0]} alt={animal2.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent flex items-end p-4">
                    <h3 className="text-xl md:text-3xl font-bold text-white drop-shadow-md">{animal2.name}</h3>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Stats Rows */}
          <div className="p-4 md:p-6 space-y-2">
            {renderStatRow('Category', animal1?.category, animal2?.category, '🏷️')}
            {renderStatRow('Scientific Name', animal1?.scientificName, animal2?.scientificName, '🔬')}
            {renderStatRow('Conservation', animal1?.conservationStatus, animal2?.conservationStatus, '⚠️')}
            {renderStatRow('Lifespan', animal1?.lifespan, animal2?.lifespan, '⏳')}
            {renderStatRow('Diet', animal1?.diet, animal2?.diet, '🍽️')}
            {renderStatRow('Habitat', animal1?.habitat, animal2?.habitat, '🌍')}
          </div>

        </div>
      ) : (
        <div className="text-center py-20 bg-white/50 dark:bg-dark-900/50 rounded-3xl border border-dashed border-dark-300 dark:border-dark-700">
          <p className="text-xl text-dark-500">Select two animals from the dropdowns above to begin the comparison.</p>
        </div>
      )}
    </div>
  );
}

export default ComparePage;
