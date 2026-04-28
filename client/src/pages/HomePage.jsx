import { useState, useEffect } from 'react';
import API from '../api/axios';
import CategoryCard from '../components/CategoryCard';
import AnimalCard from '../components/AnimalCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner, { CardSkeleton, CategorySkeleton } from '../components/LoadingSpinner';

const CATEGORIES = ['Mammals', 'Birds', 'Reptiles', 'Aquatic', 'Insects'];

function HomePage() {
  const [stats, setStats] = useState(null);
  const [featuredAnimals, setFeaturedAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        // Fetch stats and a few recent animals
        const [statsRes, animalsRes] = await Promise.all([
          API.get('/animals/stats/categories'),
          API.get('/animals?limit=4') // Get 4 newest animals
        ]);
        
        setStats(statsRes.data.data);
        setFeaturedAnimals(animalsRes.data.data);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Helper to get category count safely
  const getCategoryCount = (catName) => {
    if (!stats) return undefined;
    const cat = stats.categories.find(c => c._id === catName);
    return cat ? cat.count : 0;
  };

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-500/10 to-transparent dark:from-primary-900/20 dark:to-transparent -z-10"></div>
        
        {/* Animated background blobs */}
        <div className="absolute top-0 right-0 -mr-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl animate-pulse-soft -z-10"></div>
        <div className="absolute bottom-0 left-0 -ml-40 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl animate-pulse-soft -z-10" style={{ animationDelay: '1s' }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-dark-800/80 border border-dark-200 dark:border-dark-700 backdrop-blur-md mb-8 animate-slide-down shadow-sm">
            <span className="animate-bounce">🌍</span>
            <span className="text-sm font-semibold text-dark-800 dark:text-dark-200">
              Discover {stats ? stats.total : 'hundreds of'} wild animals
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 animate-slide-up bg-clip-text text-transparent bg-gradient-to-r from-dark-950 to-dark-600 dark:from-white dark:to-dark-300">
            Explore the Wonders of the<br />
            <span className="text-gradient">Animal Kingdom</span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-dark-600 dark:text-dark-300 mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Dive into our interactive encyclopedia. Learn about habitats, diets, and fascinating facts of wildlife across the globe.
          </p>

          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Categories</h2>
            <p className="text-dark-500 dark:text-dark-400">Browse animals by their classification</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {loading ? (
            Array(5).fill(0).map((_, i) => <CategorySkeleton key={i} />)
          ) : (
            CATEGORIES.map(category => (
              <CategoryCard 
                key={category} 
                name={category} 
                count={getCategoryCount(category)} 
              />
            ))
          )}
        </div>
      </section>

      {/* Featured/Recently Added Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2 text-gradient-accent">Recently Added</h2>
            <p className="text-dark-500 dark:text-dark-400">Meet the newest additions to our catalog</p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array(4).fill(0).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAnimals.map(animal => (
              <AnimalCard key={animal._id} animal={animal} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
