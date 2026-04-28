import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useFavorites } from '../context/FavoritesContext';
import LoadingSpinner from '../components/LoadingSpinner';

function AnimalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchAnimal = async () => {
      try {
        setLoading(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        const response = await API.get(`/animals/${id}`);
        setAnimal(response.data.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching animal details:', err);
        setError('Animal not found. It may have been removed or the ID is invalid.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAnimal();
    }
  }, [id]);

  if (loading) return <LoadingSpinner fullScreen />;
  
  if (error || !animal) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <span className="text-6xl mb-4">🦇</span>
        <h2 className="text-2xl font-bold text-red-500 mb-2">Oops!</h2>
        <p className="text-dark-600 dark:text-dark-400 mb-6">{error}</p>
        <button onClick={() => navigate(-1)} className="btn-primary">Go Back</button>
      </div>
    );
  }

  const favorite = isFavorite(animal._id);
  const hasMultipleImages = animal.images && animal.images.length > 1;

  // Determine conservation status color
  const getConservationColor = (status) => {
    switch(status) {
      case 'Extinct':
      case 'Critically Endangered': return 'text-red-500 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/30';
      case 'Endangered': return 'text-orange-500 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/30';
      case 'Vulnerable': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-500/10 border-yellow-200 dark:border-yellow-500/30';
      default: return 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10 border-primary-200 dark:border-primary-500/30';
    }
  };

  return (
    <div className="page-enter pb-20">
      {/* Hero Image Section */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] w-full bg-dark-900 overflow-hidden">
        {animal.images?.length > 0 ? (
          <img 
            src={animal.images[activeImage]} 
            alt={animal.name} 
            className="w-full h-full object-cover animate-fade-in"
          />
        ) : (
           <div className="w-full h-full flex items-center justify-center bg-dark-800 text-dark-500 text-6xl">
             🐾
           </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-900/40 to-transparent"></div>
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-4 md:left-8 w-12 h-12 glass rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform z-10"
        >
          ←
        </button>

        {/* Favorite Button */}
        <button 
          onClick={() => toggleFavorite(animal._id)}
          className="absolute top-6 right-4 md:right-8 w-12 h-12 glass rounded-full flex items-center justify-center text-2xl hover:scale-110 transition-transform z-10"
        >
          {favorite ? '❤️' : '🤍'}
        </button>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="animate-slide-up">
              <span className="badge bg-primary-500 text-white mb-4 shadow-lg shadow-primary-500/30">
                {animal.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg mb-2">
                {animal.name}
              </h1>
              <p className="text-xl text-white/80 italic font-medium drop-shadow">
                {animal.scientificName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Details */}
          <div className="lg:col-span-2 space-y-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            
            {/* Overview Card */}
            <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-xl border border-dark-100 dark:border-dark-800">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <span className="text-primary-500">📖</span> Overview
              </h2>
              <p className="text-dark-600 dark:text-dark-300 leading-relaxed text-lg">
                {animal.description}
              </p>
            </div>

            {/* Image Gallery */}
            {hasMultipleImages && (
              <div className="bg-white dark:bg-dark-900 rounded-3xl p-8 shadow-sm border border-dark-100 dark:border-dark-800">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-primary-500">📸</span> Gallery
                </h2>
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                  {animal.images.map((img, index) => (
                    <button 
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all duration-300 ${activeImage === index ? 'border-primary-500 shadow-lg shadow-primary-500/20' : 'border-transparent hover:border-primary-300 dark:border-dark-700'}`}
                    >
                      <img src={img} alt={`${animal.name} ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Fun Facts */}
            {animal.funFacts?.length > 0 && (
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-dark-900 dark:to-dark-800 rounded-3xl p-8 border border-primary-200 dark:border-dark-700">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-primary-900 dark:text-primary-400">
                  <span className="text-2xl">💡</span> Fun Facts
                </h2>
                <ul className="space-y-4">
                  {animal.funFacts.map((fact, index) => (
                    <li key={index} className="flex gap-4 items-start">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-200 dark:bg-primary-900/50 text-primary-700 dark:text-primary-400 flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <p className="text-dark-700 dark:text-dark-300 mt-1">{fact}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
          </div>

          {/* Right Column - Stats */}
          <div className="lg:col-span-1 space-y-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Stat Cards */}
            <div className="bg-white dark:bg-dark-900 rounded-2xl p-6 border border-dark-100 dark:border-dark-800 flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 text-2xl flex-shrink-0">
                🌍
              </div>
              <div>
                <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-wider mb-1">Habitat</h3>
                <p className="font-medium text-dark-800 dark:text-dark-200">{animal.habitat}</p>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-900 rounded-2xl p-6 border border-dark-100 dark:border-dark-800 flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 text-2xl flex-shrink-0">
                🌿
              </div>
              <div>
                <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-wider mb-1">Diet</h3>
                <p className="font-medium text-dark-800 dark:text-dark-200 capitalize">{animal.diet}</p>
              </div>
            </div>

            <div className="bg-white dark:bg-dark-900 rounded-2xl p-6 border border-dark-100 dark:border-dark-800 flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 text-2xl flex-shrink-0">
                ⏳
              </div>
              <div>
                <h3 className="text-sm font-semibold text-dark-400 dark:text-dark-500 uppercase tracking-wider mb-1">Lifespan</h3>
                <p className="font-medium text-dark-800 dark:text-dark-200">{animal.lifespan}</p>
              </div>
            </div>

            {/* Conservation Status Card */}
            <div className={`mt-8 rounded-2xl p-6 border ${getConservationColor(animal.conservationStatus)}`}>
              <h3 className="text-sm font-bold uppercase tracking-wider mb-2 opacity-80">Conservation Status</h3>
              <p className="text-2xl font-black">{animal.conservationStatus}</p>
            </div>

            {/* Quick action */}
            <button 
              onClick={() => navigate('/compare')}
              className="w-full mt-4 btn-secondary flex items-center justify-center gap-2"
            >
              <span>⚖️</span> Compare this animal
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimalDetailPage;
