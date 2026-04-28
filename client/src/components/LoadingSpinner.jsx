const LoadingSpinner = ({ fullScreen = false }) => {
  const spinner = (
    <div className="flex flex-col items-center justify-center space-y-4 animate-fade-in py-12">
      <div className="relative w-16 h-16">
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-primary-100 dark:border-primary-900"></div>
        {/* Inner animated ring */}
        <div className="absolute inset-0 rounded-full border-4 border-primary-500 border-t-transparent animate-spin"></div>
        {/* Center emoji */}
        <div className="absolute inset-0 flex items-center justify-center text-xl animate-pulse">
          🐾
        </div>
      </div>
      <p className="text-primary-600 dark:text-primary-400 font-medium">Loading amazing animals...</p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export const CardSkeleton = () => (
  <div className="bg-white dark:bg-dark-900 rounded-2xl overflow-hidden border border-dark-100 dark:border-dark-800 flex flex-col">
    <div className="h-56 skeleton rounded-none"></div>
    <div className="p-5 flex-grow space-y-4">
      <div className="h-6 skeleton w-3/4"></div>
      <div className="h-4 skeleton w-1/2"></div>
      <div className="space-y-2 pt-2">
        <div className="h-4 skeleton"></div>
        <div className="h-4 skeleton"></div>
        <div className="h-4 skeleton w-5/6"></div>
      </div>
      <div className="h-10 skeleton w-full mt-auto rounded-xl"></div>
    </div>
  </div>
);

export const CategorySkeleton = () => (
  <div className="h-72 rounded-3xl skeleton"></div>
);

export default LoadingSpinner;
