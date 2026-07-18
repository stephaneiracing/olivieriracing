import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getLeagueById } from '../utils/dataLoader';

const LeagueLayout = ({ children }) => {
  const { leagueId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const league = getLeagueById(parseInt(leagueId));

  if (!league) {
    return (
      <div className="flex items-center justify-center min-h-96 text-neutral-100">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Ligue introuvable</h2>
          <p>La ligue demandée n'existe pas.</p>
        </div>
      </div>
    );
  }

  const menuItems = [
    { id: 'summary', label: 'Bilan de la ligue', icon: '📊', path: `/league/${leagueId}/summary` },
    { id: 'calendar', label: 'Calendrier', icon: '📅', path: `/league/${leagueId}` },
    { id: 'pilots', label: 'Pilotes', icon: '👥', path: `/league/${leagueId}/pilots` },
    { id: 'liveries', label: 'Les livrées', icon: '🎨', path: `/league/${leagueId}/liveries` },
    { id: 'general', label: 'Classement général', icon: '🏆', path: `/league/${leagueId}/general` },
    { id: 'penalties', label: 'Les pénalités', icon: '⚠️', path: `/league/${leagueId}/penalties` },
    { id: 'rookies', label: 'Les rookies', icon: '🔰', path: `/league/${leagueId}/rookies` },
    { id: 'cleanest', label: 'Hall of Clean', icon: '✨', path: `/league/${leagueId}/cleanest` },
    { id: 'debriefs', label: 'Les debrief', icon: '🎬', path: `/league/${leagueId}/debriefs` }
  ];

  const getActiveSection = () => {
    if (location.pathname === `/league/${leagueId}`) return 'calendar';
    if (location.pathname === `/league/${leagueId}/pilots`) return 'pilots';
    if (location.pathname === `/league/${leagueId}/liveries`) return 'liveries';
    if (location.pathname === `/league/${leagueId}/general`) return 'general';
    if (location.pathname === `/league/${leagueId}/summary`) return 'summary';
    if (location.pathname === `/league/${leagueId}/penalties`) return 'penalties';
    if (location.pathname === `/league/${leagueId}/rookies`) return 'rookies';
    if (location.pathname === `/league/${leagueId}/cleanest`) return 'cleanest';
    if (location.pathname === `/league/${leagueId}/debriefs`) return 'debriefs';
    if (location.pathname.includes('/race/')) return 'calendar';
    return 'calendar';
  };

  const handleMenuClick = (item) => {
    navigate(item.path);
  };

  return (
    <div className="league-page">
      <div className="league-header">
        {/* Mobile layout */}
        <div className="block md:hidden">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate('/')}
              className="bg-neutral-700 hover:bg-neutral-600 text-neutral-200 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Accueil
            </button>
          </div>
          <div className="text-center">
            <h1 className="league-page-title">{league.titre}</h1>
            <div className="league-page-subtitle mt-2">{league.description}</div>
          </div>
        </div>
        
        {/* Desktop layout */}
        <div className="hidden md:block text-center relative">
          <button
            onClick={() => navigate('/')}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-neutral-700 hover:bg-neutral-600 text-neutral-200 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Accueil
          </button>
          <h1 className="league-page-title inline">{league.titre}</h1>
          <span className="league-page-subtitle ml-3 text-sm text-neutral-400">{league.description}</span>
        </div>
      </div>
      
      <div className="league-content">
        <aside className="league-sidebar">
          <nav className="league-menu">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item)}
                className={`menu-item ${getActiveSection() === item.id ? 'active' : ''}`}
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>
        
        <main className="league-main">
          {children}
        </main>
      </div>
    </div>
  );
};

export default LeagueLayout;