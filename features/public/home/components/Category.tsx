interface CategoryProps {
  title: string;
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  onSeeAllClick?: () => void;
}

export const Category = ({
  title,
  categories,
  activeCategory,
  onCategoryChange,
  onSeeAllClick,
}: CategoryProps) => {
  return (
    <div className="w-full max-w-306 flex flex-col justify-start items-start gap-4 sm:gap-6 mx-auto">
      <div className="w-full py-2 border-b border-neutral-800 flex justify-between items-center min-h-16">
        <h2 className="text-white text-2xl sm:text-3xl font-semibold font-['Inter']">
          {title}
        </h2>
        <button
          onClick={onSeeAllClick}
          className="px-3 sm:px-4 py-1.5 sm:py-0.75 rounded-lg flex justify-center items-center hover:bg-neutral-800 transition-colors duration-200 cursor-pointer"
        >
          <span className="text-white text-sm sm:text-base font-normal font-['Inter'] leading-5">
            See all
          </span>
        </button>
      </div>

      <div className="site-scroll w-full flex flex-nowrap justify-start items-center gap-2 overflow-x-auto pb-2 scroll-smooth">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`ml-1 mt-1 px-4 py-2 rounded-2xl outline-1 outline-offset-1 flex justify-center items-center shrink-0 transition-all duration-300 cursor-pointer ${
                isActive
                  ? "linear-to-b from-primary-500/30 to-transparent outline-primary-600"
                  : "bg-neutral-800 outline-neutral-700 hover:bg-neutral-700 hover:outline-neutral-500"
              }`}
            >
              <span
                className={`text-sm font-normal font-['Inter'] transition-colors duration-300 ${
                  isActive
                    ? "text-primary-400"
                    : "text-neutral-200 hover:text-white"
                }`}
              >
                {category}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
