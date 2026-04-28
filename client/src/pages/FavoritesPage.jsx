import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/axios';
import { useFavorites } from '../context/FavoritesContext';
import AnimalCard from '../components/AnimalCard';
import LoadingSpinner, { CardSkeleton } from '../components/LoadingSpinner';

function FavoritesPage() {
  const { favorites, favoritesCount } = useFavorites();
  const [favoriteAnimals, setFavoriteAnimals] = useState([]);
  const [loading, setLoading] = useState(true);

  // When favorites change, fetch the full animal data for those IDs
  useEffect(() => {
    const fetchFavoriteAnimals = async () => {
      if (favorites.length === 0) {
        setFavoriteAnimals([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // We'll fetch them individually since our API doesn't have a batch IDs endpoint yet
        // In a real prod app, you'd add a GET /api/animals?ids=1,2,3 endpoint
        const promises = favorites.map(id => API.get(`/animals/${id}`).catch(() => null));
        const results = await Promise.all(promises);
        
        // Filter out nulls (in case an ID was deleted from DB) and extract data
        const validAnimals = results
          .filter(res => res && res.data && res.data.success)
          .map(res => res.data.data);
          
        setFavoriteAnimals(validAnimals);
      } catch (error) {
        console.error('Error fetching favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavoriteAnimals();
  }, [favorites]);

  return (
    <div className="page-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-4 mb-10 border-b border-dark-200 dark:border-dark-800 pb-8">
        <div className="w-16 h-16 bg-red-100 dark:bg-red-500/20 text-red-500 rounded-3xl flex items-center justify-center text-3xl shadow-lg shadow-red-500/20">
          ❤️
        </div>
        <div>
          <h1 className="text-4xl font-black">Your Favorites</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">
            You have {favoritesCount} saved {favoritesCount === 1 ? 'animal' : 'animals'}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array(Math.max(4, favoritesCount)).fill(0).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : favoriteAnimals.length === 0 ? (
        <div className="text-center py-20 px-4 max-w-2xl mx-auto bg-white dark:bg-dark-900 rounded-3xl border border-dark-100 dark:border-dark-800 shadow-sm animate-scale-in">
          <div className="text-7xl mb-6 inline-block opacity-80">🤍</div>
          <h2 className="text-2xl font-bold mb-4">No favorites yet</h2>
          <p className="text-dark-500 dark:text-dark-400 mb-8 text-lg">
            Start exploring the encyclopedia and click the heart icon on any animal you love to save it here for quick access later.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/category/All" className="btn-primary">
              Explore All Animals
            </Link>
            <Link to="/" className="btn-secondary">
              Go to Home
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteAnimals.map(animal => (
            <AnimalCard key={animal._id} animal={animal} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
