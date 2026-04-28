import { Link } from 'react-router-dom';

const categoryData = {
  Mammals: {
    bgImage: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800',
    icon: '🦁',
    desc: 'Warm-blooded animals with hair or fur',
  },
  Birds: {
    bgImage: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=800',
    icon: '🦅',
    desc: 'Feathered, winged, bipedal creatures',
  },
  Reptiles: {
    bgImage: 'https://images.unsplash.com/photo-1515439371519-3e839e653032?w=800',
    icon: '🦎',
    desc: 'Cold-blooded vertebrates covered in scales',
  },
  Aquatic: {
    bgImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    icon: '🐋',
    desc: 'Animals that live in water',
  },
  Insects: {
    bgImage: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800',
    icon: '🦋',
    desc: 'Small arthropods with six legs',
  },
};

function CategoryCard({ name, count }) {
  const data = categoryData[name] || {
    bgImage: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800',
    icon: '🐾',
    desc: 'Explore this category',
  };

  return (
    <Link 
      to={`/category/${name}`}
      className="group relative h-72 rounded-3xl overflow-hidden block card-hover border border-dark-200 dark:border-dark-700"
    >
      <img 
        src={data.bgImage} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-900/60 to-transparent flex flex-col justify-end p-6">
        <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-4xl filter drop-shadow-md">{data.icon}</span>
            {count !== undefined && (
              <span className="badge bg-white/20 backdrop-blur-md text-white border border-white/20">
                {count} species
              </span>
            )}
          </div>
          <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary-300 transition-colors">{name}</h3>
          <p className="text-dark-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
            {data.desc}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;
