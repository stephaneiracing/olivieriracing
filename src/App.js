import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Homepage from './components/Homepage';
import LeaguePage from './components/LeaguePage';
import PilotsPage from './components/PilotsPage';
import LiveriesPage from './components/LiveriesPage';
import PilotDetail from './components/PilotDetail';
import GeneralPage from './components/GeneralPage';
import CleanestPage from './components/CleanestPage';
import PenaltiesPage from './components/PenaltiesPage';
import RookiesPage from './components/RookiesPage';
import DebriefsPage from './components/DebriefsPage';
import RaceResults from './components/RaceResults';
import ChampionshipSummary from './components/ChampionshipSummary';
import LeagueLayout from './components/LeagueLayout';
import ErrorBoundary from './components/ErrorBoundary';
import PilotContentManager from './components/content/PilotContentManager';
import { PilotContentProvider } from './contexts/PilotContentContext';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <PilotContentProvider>
        <div className="App dark">
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/my-content" element={<PilotContentManager />} />
              <Route path="/league/:leagueId" element={
                <LeagueLayout>
                  <LeaguePage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/pilots" element={
                <LeagueLayout>
                  <PilotsPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/liveries" element={
                <LeagueLayout>
                  <LiveriesPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/pilot/:pilotId" element={
                <LeagueLayout>
                  <PilotDetail />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/general" element={
                <LeagueLayout>
                  <GeneralPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/summary" element={
                <LeagueLayout>
                  <ChampionshipSummary />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/cleanest" element={
                <LeagueLayout>
                  <CleanestPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/penalties" element={
                <LeagueLayout>
                  <PenaltiesPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/rookies" element={
                <LeagueLayout>
                  <RookiesPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/debriefs" element={
                <LeagueLayout>
                  <DebriefsPage />
                </LeagueLayout>
              } />
              <Route path="/league/:leagueId/race/:raceId" element={
                <LeagueLayout>
                  <RaceResults />
                </LeagueLayout>
              } />
            </Routes>
          </Layout>
        </Router>
      </div>
      </PilotContentProvider>
    </ErrorBoundary>
  );
}

export default App;
