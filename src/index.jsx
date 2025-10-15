/* eslint-disable import/prefer-default-export */
import 'core-js/stable';
import 'regenerator-runtime/runtime';

import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Route, Navigate, Routes,
} from 'react-router-dom';

import {
  AppProvider,
  ErrorPage,
  PageWrap,
} from '@edx/frontend-platform/react';
import store from 'data/store';
import {
  APP_READY,
  APP_INIT_ERROR,
  initialize,
  subscribe,
  mergeConfig,
} from '@edx/frontend-platform';

import { configuration } from './config';

import messages from './i18n';

import App from './App';
import NoticesWrapper from './components/NoticesWrapper';
import Dashboard from "./containers/Dashboard";
import LearningPage from "./containers/LearningPage";
import PhrasesMain from "./containers/SidePage/PhrasesPage/PhrasesMain";
import PhrasesDetail from "./containers/SidePage/PhrasesPage/PhrasesDetail";
import WordsMain from "./containers/SidePage/WordsPage/WordsMain";
import WordsDetail from "./containers/SidePage/WordsPage/WordsDetail";
import CityMain from "./containers/SidePage/CityPage/CityMain";
import CityDetail from "./containers/SidePage/CityPage/CityDetail";
import GameMain from "./containers/SidePage/GamePage/GameMain";
import GameDetail from "./containers/SidePage/GamePage/GameDetail";
import MediaMain from "./containers/SidePage/MediaPage/MediaMain";
import MediaDetail from "./containers/SidePage/MediaPage/MediaDetail";
import PlusMain from "./containers/SidePage/PlusPage/PlusMain";
import PlusDetail from "./containers/SidePage/PlusPage/PlusDetail";
import About from "./containers/HeaderPage/About";
import Tariff from "./containers/HeaderPage/Tariff";
import News from "./containers/HeaderPage/News";
import Translator from "./containers/HeaderPage/Translator";
import Calendar from "./containers/HeaderPage/Calendar";
import {Chat} from "./containers/HeaderPage/Chat";

subscribe(APP_READY, () => {
  const root = createRoot(document.getElementById('root'));

  root.render(
    <StrictMode>
      <AppProvider store={store}>
        <NoticesWrapper>
          <Routes>
            <Route element={<PageWrap><App /></PageWrap>}>
              {/* /learner-dashboard → Dashboard */}
              <Route index element={<Dashboard />} />

              {/* внутренняя страница префикса */}
              <Route path="courses" element={<LearningPage />} />

              <Route path="phrases" element={<PhrasesMain />} />
              <Route path='phrases/:id' element={<PhrasesDetail />} />

              <Route path="words" element={<WordsMain />} />
              <Route path='words/:id' element={<WordsDetail />} />

              <Route path="city" element={<CityMain />} />
              <Route path='city/:id' element={<CityDetail />} />

              <Route path="games" element={<GameMain />} />
              <Route path='games/:id' element={<GameDetail />} />

              <Route path="media" element={<MediaMain />} />
              <Route path='media/:id' element={<MediaDetail />} />

              <Route path="plus" element={<PlusMain />} />
              <Route path='plus/:id' element={<PlusDetail />} />

              <Route path="about" element={<About />} />
              <Route path="tariff" element={<Tariff />} />
              <Route path="news" element={<News />} />
              <Route path="chat" element={<Chat />} />

              <Route path="translator" element={<Translator />} />
              <Route path="calendar" element={<Calendar />} />

              {/* подстраховка */}
              <Route path="*" element={<Navigate to="learning" replace />} />
            </Route>
          </Routes>
        </NoticesWrapper>
      </AppProvider>
    </StrictMode>,
  );
});

subscribe(APP_INIT_ERROR, (error) => {
  const root = createRoot(document.getElementById('root'));

  root.render(
    <StrictMode>
      <ErrorPage message={error.message} />
    </StrictMode>,
  );
});

export const appName = 'LearnerHomeAppConfig';

initialize({
  handlers: {
    config: () => {
      mergeConfig(configuration, appName);
    },
  },
  messages,
  requireAuthenticatedUser: true,
});
