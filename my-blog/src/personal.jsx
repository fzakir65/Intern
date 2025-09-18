import React, { useState, useEffect } from "react";
// Fade-in animation and scroll-to-top button
function useFadeIn() {
  useEffect(() => {
    document.body.classList.add('fade-in');
    return () => document.body.classList.remove('fade-in');
  }, []);
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 z-50 p-3 rounded-full bg-gradient-to-tr from-red-500 via-orange-400 to-yellow-300 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-3xl focus:outline-none ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      aria-label="Scroll to top"
    >
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7"/></svg>
    </button>
  );
}
// Add Google Fonts dynamically
const FONT_URL = "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap";

function useGoogleFont() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = FONT_URL;
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);
}

// Sample blog data
const blogPosts = [
  {
    id: 1,
    title: "Exploring React Hooks",
    category: "Tech",
    description: "A beginner’s guide to understanding and using React Hooks.",
    date: "2025-09-10",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80", // React code
  },
  {
    id: 2,
    title: "Top 5 Places to Visit in Japan",
    category: "Travel",
    description: "Discover breathtaking destinations and cultural experiences in Japan.",
    date: "2025-08-20",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80", // Japan
  },
  {
    id: 3,
    title: "Healthy Vegan Recipes",
    category: "Food",
    description: "Tasty and nutritious vegan recipes you can try at home.",
    date: "2025-08-15",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80", // Vegan food
  },
  {
    id: 4,
    title: "Mastering CSS Grid",
    category: "Tech",
    description: "A practical guide to building responsive layouts with CSS Grid.",
    date: "2025-07-30",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80", // CSS code
  },
  {
    id: 5,
    title: "Backpacking Through Europe",
    category: "Travel",
    description: "Tips and tricks for an unforgettable backpacking adventure in Europe.",
    date: "2025-07-20",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80", // Europe
  },
];

export default function BlogHome() {
  useGoogleFont();
  useFadeIn();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 3;

  // Filter posts
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = category === "All" || post.category === category;
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
  <div className="min-h-screen bg-gradient-to-br from-red-100 via-orange-50 to-yellow-50 flex flex-col justify-between font-['Inter','ui-sans-serif','system-ui'] relative">
      {/* Header */}
  <header className="animated-gradient text-white py-14 shadow-2xl rounded-b-3xl">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-2xl mb-3" style={{letterSpacing: '-0.03em'}}>
            My Personal Blog
          </h1>
          <p className="text-xl md:text-2xl font-light opacity-90 tracking-wide">
            Insights, stories, and adventures
          </p>
        </div>
      </header>

  <main className="flex-1 max-w-6xl mx-auto px-4 py-14 w-full bg-white/60 backdrop-blur-2xl rounded-3xl shadow-2xl mt-10 mb-10 animate-fadein">
        {/* Search + Category Filter */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          {/* Modern Search Bar */}
          <div className="relative w-full md:w-2/5">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400">
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </span>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 border border-orange-200 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white text-base backdrop-blur-md"
            />
          </div>

          {/* Modern Category Pills */}
          <div className="flex flex-wrap gap-3 w-full md:w-auto justify-start md:justify-end mt-2 md:mt-0">
            {['All', 'Tech', 'Travel', 'Food'].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-5 py-2 rounded-full border text-base font-semibold transition-all duration-150 shadow-lg
                  ${category === cat
                    ? 'bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 text-white border-transparent scale-110 shadow-xl ring-2 ring-orange-300'
                    : 'bg-yellow-50 text-red-700 border-orange-200 hover:bg-orange-100'}
                `}
              >
                {cat === 'All' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
                )}
                {cat === 'Tech' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/></svg>
                )}
                {cat === 'Travel' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 21l-6-6"/><circle cx="11" cy="11" r="8"/></svg>
                )}
                {cat === 'Food' && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 2v20m10-10H2"/></svg>
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        {currentPosts.length > 0 ? (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {currentPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl hover:shadow-3xl hover:scale-[1.03] transition-all duration-200 p-7 flex flex-col border border-yellow-100 ring-1 ring-orange-100 animate-fadein"
              >
                <div className="relative w-full h-48 mb-5 rounded-2xl overflow-hidden bg-gradient-to-br from-orange-100 to-yellow-100 shadow-inner">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center transition-opacity duration-300 rounded-2xl shadow-lg"
                    onError={e => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/400x250?text=No+Image";
                    }}
                  />
                </div>
                <h3 className="text-2xl font-extrabold text-gray-800 mb-2 line-clamp-2 tracking-tight flex items-center gap-2">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="inline-block text-orange-400">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  {post.title}
                </h3>
                <p className="text-xs text-gray-400 mb-3 font-semibold tracking-wide">{post.date}</p>
                <p className="text-gray-700 flex-grow mb-4 line-clamp-3 text-base font-medium">{post.description}</p>
                <span className="mt-auto inline-block text-xs px-4 py-2 bg-gradient-to-r from-red-100 via-orange-100 to-yellow-100 text-red-700 rounded-full font-semibold shadow flex items-center gap-1">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="inline-block text-orange-400">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                  </svg>
                  {post.category}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-orange-500 mt-20 text-xl font-semibold tracking-wide">
            No posts found. Try another keyword or category.
          </p>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-12 space-x-3">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-5 py-2 rounded-2xl font-bold text-base shadow-lg transition-all duration-150 border-2 border-transparent
                  ${
                    currentPage === i + 1
                      ? "bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 text-white border-orange-300 scale-110 shadow-xl ring-2 ring-orange-200"
                      : "bg-yellow-50 text-red-700 hover:bg-orange-100 border-orange-100"
                  }
                `}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
  <footer className="w-full py-7 animated-gradient text-white text-center text-base font-semibold tracking-wide mt-16 rounded-t-3xl shadow-2xl flex flex-col items-center gap-2">
  <ScrollToTopButton />
        <span className="flex items-center gap-2 justify-center">
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="inline-block text-white">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          elevvo pathway
        </span>
        <span>© {new Date().getFullYear()} elevvo pathway. All rights reserved.</span>
      </footer>
    </div>
  );
}
