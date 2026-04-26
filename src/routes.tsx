import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';

import SplashScreen      from './modules/splash/SplashScreen';
import Accueil           from './modules/accueil/Accueil';
import ChoixProfil       from './modules/choix-profil/ChoixProfil';
import Inscription       from './modules/inscription/Inscription';
import Competences       from './modules/competences/Competences';
import Onboarding1       from './modules/onboarding/Onboarding1';
import Onboarding2       from './modules/onboarding/Onboarding2';
import Onboarding3       from './modules/onboarding/Onboarding3';
import Menu              from './modules/menu/Menu';
import Missions          from './modules/missions/Missions';
import DetailOpportunite from './modules/detail-opportunite/DetailOpportunite';
import AssistantIA       from './modules/assistant-ia/AssistantIA';
import ChatIA            from './modules/assistant-ia/ChatIA';
import MeFormer          from './modules/me-former/MeFormer';
import FormationDetail   from './modules/me-former/FormationDetail';
import FormationCours    from './modules/me-former/FormationCours';
import AmeliorerProfil   from './modules/ameliorer-profil/AmeliorerProfil';
import FormationVideo    from './modules/ameliorer-profil/FormationVideo';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/"                  element={<SplashScreen />} />
      <Route path="/accueil"           element={<Accueil />} />
      <Route path="/choix-profil"      element={<ChoixProfil />} />
      <Route path="/inscription"       element={<Inscription />} />
      <Route path="/competences"       element={<Competences />} />
      <Route path="/onboarding"        element={<Onboarding1 />} />
      <Route path="/onboarding2"       element={<Onboarding2 />} />
      <Route path="/onboarding3"       element={<Onboarding3 />} />
      <Route path="/menu"              element={<Menu />} />
      <Route path="/missions"          element={<Missions />} />
      <Route path="/opportunite"       element={<DetailOpportunite />} />
      <Route path="/ia"                element={<AssistantIA />} />
      <Route path="/chat-ia"           element={<ChatIA />} />
      <Route path="/formation"         element={<MeFormer />} />
      <Route path="/formation/detail"  element={<FormationDetail />} />
      <Route path="/formation/cours"   element={<FormationCours />} />
      <Route path="/profil"            element={<AmeliorerProfil />} />
      <Route path="/formation/video"   element={<FormationVideo />} />
      <Route path="*"                  element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;