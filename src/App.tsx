import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ScrollToTop from './components/ScrollToTop';
import GlobalBackground from './components/GlobalBackground';
import PageVignette from './components/PageVignette';
import HomePage from './pages/HomePage';

// 新的课程页面
import DevelopmentEvolutionPage from './pages/course/DevelopmentEvolutionPage';
import TraditionalFrontendPage from './pages/course/TraditionalFrontendPage';
import AIAssistedPage from './pages/course/AIAssistedPage';
import ParadigmComparisonPage from './pages/course/ParadigmComparisonPage';
import FutureTrendsPage from './pages/course/FutureTrendsPage';

// 旧的课程页面（保留以防兼容）
import AutomationIndustryPage from './pages/course/AutomationIndustryPage';
import PLCBasicsPage from './pages/course/PLCBasicsPage';
import IOWiringPage from './pages/course/IOWiringPage';
import ProgramDevelopmentPage from './pages/course/ProgramDevelopmentPage';

import CourseTestPage from './pages/CourseTestPage';
import LecturePage from './pages/LecturePage';



const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen relative">
        <GlobalBackground />
        <PageVignette intensity="medium" />
        <Navigation />
        <div className="container mx-auto px-4 pt-20 relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            
            {/* 新的课程路由 */}
            <Route path="/course/development-evolution" element={<DevelopmentEvolutionPage />} />
            <Route path="/course/traditional-frontend" element={<TraditionalFrontendPage />} />
            <Route path="/course/ai-assisted" element={<AIAssistedPage />} />
            <Route path="/course/paradigm-comparison" element={<ParadigmComparisonPage />} />
            <Route path="/course/future-trends" element={<FutureTrendsPage />} />
            
            {/* 保留旧路由以防兼容问题 */}
            <Route path="/course/automation-industry" element={<DevelopmentEvolutionPage />} />
            <Route path="/course/plc-basics" element={<TraditionalFrontendPage />} />
            <Route path="/course/io-wiring" element={<AIAssistedPage />} />
            <Route path="/course/program-development" element={<ParadigmComparisonPage />} />

            <Route path="/test" element={<CourseTestPage />} />
            <Route path="/course-test" element={<CourseTestPage />} />
            <Route path="/lecture" element={<LecturePage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default App; 