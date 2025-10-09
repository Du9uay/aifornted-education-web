import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Cpu, Play, X } from './Icons';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCoursesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const courseModules = [
    { name: '前端开发效率演进', path: '/course/development-evolution' },
    { name: '传统前端开发范式', path: '/course/traditional-frontend' },
    { name: 'AI辅助开发范式', path: '/course/ai-assisted' },
    { name: '范式对比分析', path: '/course/paradigm-comparison' },
    { name: '未来发展趋势', path: '/course/future-trends' },
  ];

  const additionalPages = [
    { name: '课堂测试', path: '/course-test' }
  ];

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-tech-dark-900/80 backdrop-blur-xl border-b border-tech-dark-600/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Trial Experience Button - 最左侧独立按钮 */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2">
          <button
            onClick={() => setIsTrialModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-purple-500/30"
          >
            <Play className="w-4 h-4" />
            <span>直播回放</span>
          </button>
        </div>

        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4 ml-32">
            <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-tech-blue-500/20 group-hover:shadow-tech-blue-500/40 transition-all duration-300">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg">前端AI导论</span>
              <span className="text-tech-blue-300 text-xs">传统前端 vs AI大前端范式</span>
            </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`relative text-sm font-medium transition-colors focus-accent ${
                isActivePath('/') ? 'text-base-50' : 'text-base-50/80 hover:text-base-50'
              }`}
              onClick={() => setIsCoursesOpen(false)}
            >
              课程首页
            </Link>

            {/* 课程章节下拉菜单 */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsCoursesOpen(!isCoursesOpen)}
                className="text-sm font-medium text-base-50/80 hover:text-base-50 focus-accent transition-colors flex items-center space-x-1"
              >
                <span>课程章节</span>
                <svg className={`w-4 h-4 transition-transform ${isCoursesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {isCoursesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-tech-dark-800/95 backdrop-blur-xl border border-tech-dark-600/30 rounded-xl shadow-2xl shadow-black/40 overflow-hidden">
                  {courseModules.map((module, index) => (
                    <Link
                      key={index}
                      to={module.path}
                      className={`relative block px-4 py-3 text-sm transition-all duration-200 ${
                        isActivePath(module.path) 
                          ? 'text-tech-blue-300 bg-gradient-to-r from-tech-blue-500/20 to-transparent border-l-2 border-tech-blue-500' 
                          : 'text-gray-300 hover:text-white hover:bg-tech-dark-700/50 hover:pl-6'
                      }`}
                      onClick={() => setIsCoursesOpen(false)}
                    >
                      <span className="relative z-10">{module.name}</span>
                      {isActivePath(module.path) && (
                        <div className="absolute inset-0 bg-gradient-to-r from-tech-blue-500/10 to-transparent" />
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {[...additionalPages].map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className={`relative text-sm font-medium transition-colors focus-accent ${
                  isActivePath(page.path) ? 'text-base-50' : 'text-base-50/80 hover:text-base-50'
                }`}
                onClick={() => setIsCoursesOpen(false)}
              >
                {page.name}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-base-50/80 hover:text-base-50 hover:bg-white/5 transition-colors focus-accent"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            <Link
              to="/"
              className={`block px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                isActivePath('/') ? 'text-base-50 bg-accent-500/10' : 'text-base-50/80 hover:text-base-50 hover:bg-white/5'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              课程首页
            </Link>

            {/* 移动端课程章节 */}
            <div className="px-4 py-2">
              <div className="text-sm font-medium text-base-50/60 mb-2">课程章节</div>
              <div className="pl-4 space-y-1">
                {courseModules.map((module, index) => (
                  <Link
                    key={index}
                    to={module.path}
                    className={`block py-2 text-sm transition-colors ${
                      isActivePath(module.path) ? 'text-accent-500' : 'text-base-50/70 hover:text-base-50'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {module.name}
                  </Link>
                ))}
              </div>
            </div>
            {[{ name: '课堂测试', path: '/course-test' }].map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className={`block px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActivePath(page.path) ? 'text-base-50 bg-accent-500/10' : 'text-base-50/80 hover:text-base-50 hover:bg-white/5'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {page.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>

    {/* Trial Video Modal */}
    {isTrialModalOpen && (
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsTrialModalOpen(false)}
        />

        {/* Modal Content */}
        <div className="relative w-full max-w-5xl bg-gradient-to-br from-gray-900 to-black rounded-2xl shadow-2xl border border-purple-500/30 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-purple-500/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">直播回放</h2>
            </div>
            <button
              onClick={() => setIsTrialModalOpen(false)}
              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Video Container */}
          <div className="relative bg-black" style={{ paddingBottom: '56.25%' }}>
            <video
              className="absolute inset-0 w-full h-full"
              controls
              autoPlay
              src="https://ddcz-1315997005.cos.ap-nanjing.myqcloud.com/static/video/web_teach/recuYzc19WsM1z.mov"
            >
              您的浏览器不支持视频播放
            </video>
          </div>

          {/* Footer */}
          <div className="p-6 bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-t border-purple-500/20">
            <div className="flex items-center justify-between">
              <p className="text-white/80">
                观看完整直播回放，深入了解前端AI开发的核心知识
              </p>
              <button
                onClick={() => setIsTrialModalOpen(false)}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg font-medium transition-all hover:scale-105"
              >
                关闭
              </button>
            </div>
          </div>

        </div>
      </div>
    )}
    </>
  );
};

export default Navigation; 