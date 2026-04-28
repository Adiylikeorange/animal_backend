import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import AnimalCard from '../components/AnimalCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner, { CardSkeleton } from '../components/LoadingSpinner';

const CATEGORIES = ['All', 'Mammals', 'Birds', 'Reptiles', 'Aquatic', 'Insects'];

function CategoryPage() {
  const { categoryName } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State
  const [animals, setAnimals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  // Active category & search
  const currentCategory = categoryName || 'All';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    const fetchAnimals = async () => {
      try {
        setLoading(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Build query string
        let url = `/animals?page=${page}&limit=12`;
        if (currentCategory !== 'All') url += `&category=${currentCategory}`;
        if (searchQuery) url += `&search=${searchQuery}`;

        const response = await API.get(url);
        
        setAnimals(response.data.data);
        setTotalPages(response.data.pagination.pages);
        setTotalCount(response.data.pagination.total);
        setError(null);
      } catch (err) {
        console.error('Error fetching animals:', err);
        setError('Failed to load animals. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnimals();
  }, [currentCategory, page, searchQuery]);

  // Handle Search submit
  const handleSearch = (query) => {
    setPage(1); // Reset to page 1 on new search
    setSearchParams(query ? { search: query } : {});
  };

  // Header content based on state
  const getHeaderInfo = () => {
    if (searchQuery) {
      return {
        title: `Search Results: "${searchQuery}"`,
        subtitle: `Found ${totalCount} animals matching your query in ${currentCategory} category.`
      };
    }
    if (currentCategory === 'All') {
      return {
        title: 'All Animals',
        subtitle: `Explore our complete database of ${totalCount} wild animals.`
      };
    }
    return {
      title: currentCategory,
      subtitle: `Discover ${totalCount} fascinating ${currentCategory.toLowerCase()} from around the world.`
    };
  };

  const headerInfo = getHeaderInfo();

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header & Search */}
      <div className="bg-dark-900 rounded-3xl p-8 mb-12 relative overflow-hidden text-center text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-accent-600/80 -z-10 mix-blend-multiply"></div>
        <img 
          src={
            currentCategory === 'Mammals' ? 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=1200' :
            currentCategory === 'Birds' ? 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=1200' :
            currentCategory === 'Reptiles' ? 'https://images.unsplash.com/photo-1515439371519-3e839e653032?w=1200' :
            currentCategory === 'Aquatic' ? 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200' :
            currentCategory === 'Insects' ? 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=1200' :
            'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=1200'
          }
          className="absolute inset-0 w-full h-full object-cover -z-20 opacity-40"
          alt={currentCategory}
        />
        
        <h1 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-lg">{headerInfo.title}</h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow">{headerInfo.subtitle}</p>
        
        <SearchBar initialValue={searchQuery} onSearch={handleSearch} />
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-3 mb-10 justify-center">
        {CATEGORIES.map(cat => {
          const isActive = cat === currentCategory;
          return (
            <button
              key={cat}
              onClick={() => {
                setPage(1);
                window.location.href = `/category/${cat}${searchQuery ? `?search=${searchQuery}` : ''}`;
              }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                isActive 
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30 -translate-y-1' 
                  : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700 hover:border-primary-400 dark:hover:border-primary-500 hover:text-primary-500'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Error State */}
      {error && (
        <div className="text-center py-20">
          <p className="text-red-500 text-xl font-bold mb-4">⚠️ {error}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">Try Again</button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && animals.length === 0 && (
        <div className="text-center py-20 bg-white/50 dark:bg-dark-900/50 rounded-3xl border border-dark-100 dark:border-dark-800">
          <span className="text-6xl mb-6 block">🦤</span>
          <h3 className="text-2xl font-bold mb-2">No animals found</h3>
          <p className="text-dark-500 dark:text-dark-400">
            {searchQuery 
              ? `We couldn't find any animals matching "${searchQuery}".` 
              : `There are no animals in the ${currentCategory} category yet.`}
          </p>
          {searchQuery && (
            <button onClick={() => handleSearch('')} className="mt-6 btn-secondary">
              Clear Search
            </button>
          )}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading 
          ? Array(8).fill(0).map((_, i) => <CardSkeleton key={i} />)
          : animals.map(animal => <AnimalCard key={animal._id} animal={animal} />)
        }
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="mt-12 flex justify-center items-center gap-4">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-50 transition-colors"
          >
            ← Prev
          </button>
          
          <span className="font-medium text-dark-600 dark:text-dark-300">
            Page {page} of {totalPages}
          </span>
          
          <button 
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-50 transition-colors"
          >
             Next →
          </button>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
