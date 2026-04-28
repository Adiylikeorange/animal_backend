import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function AnimalCard({ animal }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(animal._id);

  // Fallback image if none provided
  const image = animal.images?.length > 0
    ? animal.images[0]
    : 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800';

  return (
    <div className="bg-white dark:bg-dark-900 rounded-2xl overflow-hidden card-hover border border-dark-100 dark:border-dark-800 flex flex-col group relative">
      {/* Image Section */}
      <div className="h-56 overflow-hidden relative">
        <img
          src={image}
          alt={animal.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent"></div>
        
        {/* Category Badge */}
        <div className="absolute bottom-4 left-4">
          <span className="badge bg-white/20 backdrop-blur-md text-white border border-white/30">
            {animal.category}
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(animal._id);
          }}
          className="absolute top-4 right-4 p-2 rounded-full glass hover:scale-110 transition-transform z-10"
          aria-label="Toggle Favorite"
        >
          {favorite ? '❤️' : '🤍'}
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold mb-1 group-hover:text-primary-500 transition-colors">
          {animal.name}
        </h3>
        <p className="text-sm font-medium text-dark-400 dark:text-dark-500 italic mb-3">
          {animal.scientificName}
        </p>
        <p className="text-dark-600 dark:text-dark-300 text-sm line-clamp-3 mb-4 flex-grow">
          {animal.description}
        </p>

        {/* Quick Facts */}
        <div className="flex items-center gap-4 text-xs text-dark-500 dark:text-dark-400 mb-5">
          <div className="flex items-center gap-1">
            <span>🌍</span>
            <span className="truncate max-w-[100px]" title={animal.habitat}>
              {animal.habitat}
            </span>
          </div>
          <div className="flex items-center gap-1">
             <span className={(animal.conservationStatus === 'Extinct' || animal.conservationStatus === 'Critically Endangered') ? 'text-red-500' : 'text-primary-500'}>
              ●
             </span>
             <span className="truncate max-w-[100px]">{animal.conservationStatus}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link
          to={`/animal/${animal._id}`}
          className="text-center py-2.5 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 font-semibold hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-colors w-full"
        >
          Explore Profile
        </Link>
      </div>
    </div>
  );
}

export default AnimalCard;
