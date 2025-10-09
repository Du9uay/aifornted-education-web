import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Code, Cpu, Bot, GitBranch, Zap, TrendingUp, Target, ChevronRight } from 'lucide-react';
import { motion, useAnimation, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Award, Settings, Network,  Rocket, Trophy, Sparkles, CheckCircle, GPT, N8N, Runway, SeedDream, LumaAI, Building2, Film, Camera, Lightbulb, Edit3 ,Briefcase,Coze,Claude, Copilot} from '../components/Icons';
import DigitalAvatarPlayer from '../components/DigitalAvatarPlayer';

const HomePage: React.FC = () => {
  const [animatedStats, setAnimatedStats] = useState<{[key: string]: number}>({});
  const [activeCareerTab, setActiveCareerTab] = useState('frontend');

  useEffect(() => {
    // 统计数字动画 - 延迟启动以配合页面动画
    const animateNumbers = () => {
      const stats = [
        { key: 'chapters', target: 5 },
        { key: 'objectives', target: 6 },
        { key: 'cases', target: 10 },
        { key: 'efficiency', target: 10 }
      ];

      stats.forEach(({ key, target }) => {
        let current = 0;
        const increment = target / 50;
        const interval = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          setAnimatedStats(prev => ({ ...prev, [key]: Math.floor(current) }));
        }, 50);
      });
    };

    // 延迟启动统计数字动画，配合页面动画时序
    const statsTimer = setTimeout(animateNumbers, 1500);

    return () => {
      clearTimeout(statsTimer);
    };
  }, []);

  const courseModules = [
    {
      id: 1,
      title: '前端开发效率演进简史',
      description: '梳理前端开发从手工编码到框架驱动，再到AI辅助的演进历程，了解不同阶段的效率飞跃。',
      icon: <TrendingUp className="w-6 h-6" />,
      link: '/course/development-evolution',
      gradient: 'from-orange-500 to-red-500',
      keyPoints: ['1995年手工编码时代', '2013年框架驱动革命', '2022年AI辅助时代']
    },
    {
      id: 2,
      title: '传统前端开发范式解析',
      description: '深入理解HTML、CSS、JavaScript技术栈，掌握React、Vue、Angular等主流框架的核心概念。',
      icon: <Code className="w-6 h-6" />,
      link: '/course/traditional-frontend',
      gradient: 'from-blue-500 to-cyan-500',
      keyPoints: ['HTML/CSS/JavaScript基础', 'React/Vue/Angular框架', '传统开发工作流程']
    },
    {
      id: 3,
      title: 'AI辅助前端开发范式',
      description: '探索AI在代码生成、界面设计、自动化测试等方面的应用，实现人机协作的高效开发。',
      icon: <Bot className="w-6 h-6" />,
      link: '/course/ai-assisted',
      gradient: 'from-purple-500 to-pink-500',
      keyPoints: ['智能代码生成', '设计稿转代码', 'AI自动化测试']
    },
    {
      id: 4,
      title: '范式对比：传统前端 VS AI辅助开发',
      description: '对比传统开发与AI辅助开发在效率、质量、适用场景等方面的差异，找到最佳实践。',
      icon: <GitBranch className="w-6 h-6" />,
      link: '/course/paradigm-comparison',
      gradient: 'from-green-500 to-teal-500',
      keyPoints: ['开发效率提升60%-80%', '代码质量对比', '适用场景分析']
    },
    {
      id: 5,
      title: '前端开发的未来趋势',
      description: '展望AI与前端深度融合的未来，探讨全链路智能化和企业级应用的发展方向。',
      icon: <Zap className="w-6 h-6" />,
      link: '/course/future-trends',
      gradient: 'from-indigo-500 to-purple-500',
      keyPoints: ['AI与框架深度集成', '全链路智能化', '企业级应用前景']
    }
  ];


  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl mb-6 shadow-2xl shadow-tech-blue-500/30 animate-in">
            <Cpu className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-6xl font-bold mb-6 animate-in-up delay-100">
            <span className="bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent">
              前端AI导论
            </span>
          </h1>
          
          <p className="text-2xl text-gray-200 mb-4 animate-in-up delay-200">
            传统前端 vs AI大前端范式
          </p>
          
          <p className="text-lg text-gray-200 max-w-3xl mx-auto animate-in-up delay-300">
            本课程将带你深入理解前端开发从手工编码到AI驱动的演进历程，
            掌握传统开发与AI辅助开发的核心差异，为未来的智能化开发做好准备。
          </p>
        </div>

        {/* 新增大标题：为什么要学习这节课 */}
        <motion.section
          className="mb-16 text-center relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-5xl font-bold mb-4 bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            为什么要学习这节课
          </motion.h1>
          <motion.p
            className="text-lg text-gray-200 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            前端开发与人工智能的结合正在重塑技术行业格局
          </motion.p>
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 mx-auto mt-6 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 128 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />

          {/* 数字人播放器1 - 为什么要学习这节课标题 */}
          <DigitalAvatarPlayer
            videoUrl="https://ddcz-1315997005.cos.ap-nanjing.myqcloud.com/static/video/web_teach/recuYqXCNXNeDA.mov"
            position={{ top: 0, right: '-12rem' }}
          />
        </motion.section>

        {/* 第一部分：为什么要关注行业 */}
        <motion.section
          className="mb-20 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* 章节标题 */}
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 rounded-2xl mr-6">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white">为什么要关注行业？</h2>
              <p className="text-tech-purple-400 mt-2">前端开发与人工智能的结合正在重塑技术行业格局，带来前所未有的职业机会和发展潜力</p>
            </div>
          </motion.div>

          {/* 主内容区 - 大卡片 */}
          <motion.div
            className="bg-gradient-to-br from-tech-dark-800/80 to-tech-dark-700/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-12 relative overflow-hidden mb-8"
            style={{
              backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* 装饰性背景元素 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-tech-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-tech-purple-500/10 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              {/* 原因与现状 - 全宽展示 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <h3 className="text-3xl font-bold text-white mb-6">
                  <span className="text-tech-cyan-400">原因与现状</span>
                </h3>

                {/* 四个核心数据点 */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {/* 技术壁垒逐步打破 */}
                  <motion.div
                    className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-tech-dark-700/60 to-tech-dark-800/40 border border-tech-blue-500/20"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业_原因与现状_技术壁垒逐步打破.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(22, 119, 255, 0.5)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <TrendingUp className="w-8 h-8 text-tech-blue-400 mb-3" />
                    <h4 className="text-lg font-bold text-white mb-2">技术壁垒逐步打破</h4>
                    <p className="text-gray-200 text-sm">
                      AI技术正降低技术门槛，使大专生、初级工程师也能迅速上手，<span className="font-bold text-tech-cyan-400">利用AI工具提升开发效率与质量</span>
                    </p>
                  </motion.div>

                  {/* 技术迭代 */}
                  <motion.div
                    className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-tech-dark-700/60 to-tech-dark-800/40 border border-tech-purple-500/20"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业_原因与现状_技术飞跃，颠覆传统.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(114, 46, 209, 0.5)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Building2 className="w-8 h-8 text-tech-purple-400 mb-3" />
                    <h4 className="text-lg font-bold text-white mb-2">技术飞跃，颠覆传统</h4>
                    <p className="text-gray-200 text-sm">
                      前端开发已进入<span className="font-bold text-tech-purple-400">智能化时代</span>，AI驱动的智能编程、自动化测试、代码优化工具迅速普及
                    </p>
                  </motion.div>

                  {/* 需求广泛 */}
                  <motion.div
                    className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-tech-dark-700/60 to-tech-dark-800/40 border border-tech-cyan-500/20"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业_原因与现状_市场需求暴涨.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(19, 194, 194, 0.5)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Film className="w-8 h-8 text-tech-cyan-400 mb-3" />
                    <h4 className="text-lg font-bold text-white mb-2">市场需求暴涨</h4>
                    <p className="text-gray-200 text-sm">
                      超过84%的科技公司正在使用AI开发工具，掌握AI工具的前端工程师<span className="font-bold text-tech-cyan-400">成为市场"香饽饽"</span>
                    </p>
                  </motion.div>

                  {/* 职业机遇 */}
                  <motion.div
                    className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-tech-dark-700/60 to-tech-dark-800/40 border border-tech-blue-500/20"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业_原因与现状_行业变革，赋能未来.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(22, 119, 255, 0.5)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Network className="w-8 h-8 text-tech-blue-400 mb-3" />
                    <h4 className="text-lg font-bold text-white mb-2">行业变革，赋能未来</h4>
                    <p className="text-gray-200 text-sm">
                      前端开发正向"AI大前端"转型，<span className="text-tech-blue-400 font-bold">AI不仅是辅助工具，更是驱动技术演进的核心力量</span>
                    </p>
                  </motion.div>
                </div>
              </motion.div>

              {/* 结果导向 - 分为两列 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-3xl font-bold text-white mb-6">
                  <span className="text-tech-purple-400">结果导向</span>
                </h3>

                <div className="grid lg:grid-cols-2 gap-6">
                  {/* 对企业而言 */}
                  <motion.div
                    className="relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-tech-blue-500/10 to-tech-dark-800/60 border border-tech-blue-500/30"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业_结果导向_对企业而言.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(22, 119, 255, 0.6)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center mb-4">
                      <Target className="w-10 h-10 text-tech-blue-400 mr-3" />
                      <h4 className="text-2xl font-bold text-tech-blue-400">对企业来说</h4>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      企业寻求能够利用<span className="font-bold text-tech-cyan-400">AI工具优化开发流程</span>、提升项目质量和<span className="font-bold text-tech-cyan-400">加速创新</span>的技术专家。
                    </p>
                  </motion.div>

                  {/* 对学生而言 */}
                  <motion.div
                    className="relative overflow-hidden rounded-2xl p-8 bg-gradient-to-br from-tech-purple-500/10 to-tech-dark-800/60 border border-tech-purple-500/30"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要关注行业_结果导向_对学生而言.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(114, 46, 209, 0.6)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center mb-4">
                      <Users className="w-10 h-10 text-tech-purple-400 mr-3" />
                      <h4 className="text-2xl font-bold text-tech-purple-400">对学生来说</h4>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">
                      掌握前端与AI融合的技术，成为企业争抢的"抢手货"，开启更高薪、更具发展空间的职业道路。
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* 数字人播放器2 - 为什么要关注行业 */}
          <DigitalAvatarPlayer
            videoUrl="https://ddcz-1315997005.cos.ap-nanjing.myqcloud.com/static/video/web_teach/recuYzc19WglMj.mov"
            position={{ top: 380, right: '-12rem' }}
          />
        </motion.section>

        {/* 第二部分：为什么要分清企业类型 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-20 relative"
        >
          {/* 章节标题 */}
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-tech-purple-500 to-tech-cyan-500 rounded-2xl mr-6">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-white">为什么要分清企业类型？</h2>
              <p className="text-tech-purple-400 mt-2">理解企业架构，才能找到最适合自己的位置</p>
            </div>
          </motion.div>

          {/* 主内容区 - 阶梯式企业类型布局 */}
          <div className="relative max-w-5xl mx-auto">
            <div className="space-y-8">
              {/* 上游企业 */}
              <motion.div
                className="relative max-w-3xl mr-auto ml-0"
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <div className="flex items-center gap-6">
                  {/* 左侧大图标 */}
                  <div className="flex-shrink-0">
                    <motion.div
                      className="w-24 h-24 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-3xl flex items-center justify-center shadow-2xl"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Building2 className="w-12 h-12 text-white" />
                    </motion.div>
                  </div>

                  {/* 右侧内容卡片 */}
                  <motion.div
                    className="flex-1 relative overflow-hidden rounded-3xl p-8 border border-tech-blue-500/30"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要分清企业类型_上游企业.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.02, x: 10 }}
                  >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-tech-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-3xl font-bold text-tech-blue-400">上游</h3>
                        <span className="text-tech-blue-400/60 text-sm font-semibold">技术基础</span>
                      </div>
                      <p className="text-gray-200 text-base mb-6">提供前端开发所需的"硬件"和"技术基础"，是技术创新的源头</p>

                      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">AI工具与平台提供商</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">云服务与数据提供商</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">开发工具和IDE提供商</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* 向下的流动箭头 */}
                <div className="flex justify-center mt-6">
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <ChevronRight className="w-10 h-10 text-tech-blue-400/50 rotate-90" />
                  </motion.div>
                </div>
              </motion.div>

              {/* 中游企业 */}
              <motion.div
                className="relative max-w-3xl mx-auto"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <div className="flex items-center gap-6">
                  {/* 左侧大图标 */}
                  <div className="flex-shrink-0">
                    <motion.div
                      className="w-24 h-24 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-3xl flex items-center justify-center shadow-2xl"
                      whileHover={{ rotate: -5, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Camera className="w-12 h-12 text-white" />
                    </motion.div>
                  </div>

                  {/* 右侧内容卡片 */}
                  <motion.div
                    className="flex-1 relative overflow-hidden rounded-3xl p-8 border border-tech-blue-500/30"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要分清企业类型_中游企业.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-tech-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-3xl font-bold text-tech-blue-400">中游</h3>
                        <span className="text-tech-blue-400/60 text-sm font-semibold">技术集成</span>
                      </div>
                      <p className="text-gray-200 text-base mb-6">核心是开发与技术集成，提供前端开发与AI应用的完整解决方案</p>

                      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">AI前端开发公司</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">技术咨询与系统集成商</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">AI前端项目外包公司</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* 向下的流动箭头 */}
                <div className="flex justify-center mt-6">
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                  >
                    <ChevronRight className="w-10 h-10 text-tech-blue-400/50 rotate-90" />
                  </motion.div>
                </div>
              </motion.div>

              {/* 下游企业 */}
              <motion.div
                className="relative max-w-3xl ml-auto mr-0"
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="flex items-center gap-6">
                  {/* 左侧大图标 */}
                  <div className="flex-shrink-0">
                    <motion.div
                      className="w-24 h-24 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-3xl flex items-center justify-center shadow-2xl"
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Users className="w-12 h-12 text-white" />
                    </motion.div>
                  </div>

                  {/* 右侧内容卡片 */}
                  <motion.div
                    className="flex-1 relative overflow-hidden rounded-3xl p-8 border border-tech-blue-500/30"
                    style={{
                      backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/为什么要分清企业类型_下游企业.jpg')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                    whileHover={{ scale: 1.02, x: -10 }}
                  >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-tech-blue-500/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-3xl font-bold text-tech-blue-400">下游</h3>
                        <span className="text-tech-blue-400/60 text-sm font-semibold">商业应用</span>
                      </div>
                      <p className="text-gray-200 text-base mb-6">面向最终的B端参展商与C端观众/客户，直接创造商业价值与观展体验</p>

                      <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">互联网公司</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">企业IT部门</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-tech-blue-500 rounded-full animate-pulse"></div>
                          <span className="text-gray-200 text-sm">教育与培训机构</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>

          <motion.div
            className="mt-8 p-6 bg-gradient-to-r from-[color:var(--gold-cinema)]/10 to-[color:var(--gold-warm)]/10 rounded-2xl border border-tech-blue-500/30"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <p className="text-white text-lg font-semibold text-center">
              上下游不同，所涉及的技术需求也有所不同。明晰个人定位，了解不同企业的技术需求，可以帮助你在这一行业中找到最适合自己发展的方向
            </p>
          </motion.div>
        </motion.section>

        {/* 第三部分：关于岗位你该知道的是 */}
        <motion.section
          className="mb-20 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* 章节标题 */}
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 rounded-2xl mr-6">
              <Briefcase className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r text-white bg-clip-text text-transparent">关于岗位你该知道的是</h2>
              <p className="text-tech-purple-400 mt-2">前端开发与AI结合的行业，岗位类别众多，涉及的技能和职责也多种多样</p>
            </div>
          </motion.div>

          {/* 岗位分类卡片 */}
          <div className="grid lg:grid-cols-4 gap-6 mb-8">
            {/* 前期策划 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl p-6 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/关于岗位你该知道的是_前端开发与设计.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-tech-blue-500 rounded-xl flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-tech-blue-400 ml-3">前端开发与设计</h3>
                </div>
                <p className="text-gray-200 text-sm mb-4">负责设计和开发用户交互界面，确保用户体验和界面美观性，结合AI工具提升界面智能化</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">前端开发工程师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">UI/UX设计师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">Web前端工程师</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 中期拍摄 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl p-6 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/关于岗位你该知道的是_AI与前端技术结合.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-tech-blue-500 rounded-xl flex items-center justify-center">
                    <Camera className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-tech-blue-400 ml-3">AI与前端技术结合</h3>
                </div>
                <p className="text-gray-200 text-sm mb-4">专注于将人工智能技术集成到前端开发中，通过机器学习、自然语言处理等技术优化用户交互</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">AI前端开发工程师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">机器学习前端开发工程师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">AI产品经理</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 后期制作 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl p-6 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/关于岗位你该知道的是_前端架构与优化.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-tech-blue-500 rounded-xl flex items-center justify-center">
                    <Edit3 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-tech-blue-400 ml-3">前端架构与优化</h3>
                </div>
                <p className="text-gray-200 text-sm mb-4">负责前端架构设计和技术选型，确保开发流程的高效性和项目的可扩展性</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">前端架构师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">前端性能优化工程师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">全栈开发工程师</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 宣传运营 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl p-6 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/关于岗位你该知道的是_技术支持.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-tech-blue-500 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-tech-blue-400 ml-3">技术支持</h3>
                </div>
                <p className="text-gray-200 text-sm mb-4">负责前端项目的管理与协调，确保项目按时交付，保障技术支持与系统稳定性</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">前端项目经理</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">技术支持工程师</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-tech-blue-400" />
                    <span className="text-gray-200 text-sm">售后支持工程师</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 普遍要求与待遇 */}
          <motion.div
            className="glass-cinema p-8 relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-tech-blue-500/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-tech-blue-400 mb-6 text-center">普遍要求与待遇</h3>

              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[color:var(--gold-cinema)]/20 to-[color:var(--gold-warm)]/20 border border-tech-blue-500/30">
                  <div className="text-2xl font-bold text-tech-blue-400 mb-2">门槛要求</div>
                  <p className="text-gray-200 text-sm">技术/经验要求＞学历要求，注重实际操作能力</p>
                </div>

                <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[color:var(--gold-cinema)]/20 to-[color:var(--gold-warm)]/20 border border-tech-blue-500/30">
                  <div className="text-2xl font-bold text-tech-blue-400 mb-2">平均薪资</div>
                  <p className="text-gray-200 text-sm">行业平均薪资8K+，经验积累后轻松突破20K</p>
                </div>

                <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[color:var(--gold-cinema)]/20 to-[color:var(--gold-warm)]/20 border border-tech-blue-500/30">
                  <div className="text-2xl font-bold text-tech-blue-400 mb-2">职业前景</div>
                  <p className="text-gray-200 text-sm">晋升空间大，成为高薪岗位的核心人才</p>
                </div>

                <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-[color:var(--gold-cinema)]/20 to-[color:var(--gold-warm)]/20 border border-tech-blue-500/30">
                  <div className="text-2xl font-bold text-tech-blue-400 mb-2">工作特点</div>
                  <p className="text-gray-200 text-sm">工作环境灵活，可办公可居家，提供稳定发展</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 数字人播放器3 - 关于岗位你该知道的是 */}
          <DigitalAvatarPlayer
            videoUrl="https://ddcz-1315997005.cos.ap-nanjing.myqcloud.com/static/video/web_teach/recuYzc19WdI1h.mov"
            position={{ top: 200, right: '-12rem' }}
          />
        </motion.section>

        {/* 第四部分：通过学习，你能学到什么 */}
        <motion.section
          className="mb-20 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {/* 章节标题 */}
          <motion.div
            className="flex items-center mb-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 rounded-2xl mr-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold bg-gradient-to-r text-white bg-clip-text text-transparent">通过学习，你能学到什么？</h2>
              <p className="text-tech-purple-400 mt-2">学会前端AI工具，轻松提升开发效率，快速完成项目</p>
            </div>
          </motion.div>

          {/* 主内容区 - 课程大纲和技能 */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* 课程核心内容卡片 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[color:var(--gold-cinema)]/10 to-cyan-600/10 p-8 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/标题三_浓缩十余年的核心经验_背景图.jpeg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-3 h-12 bg-tech-blue-500 rounded-full mr-4"></div>
                  <h3 className="text-2xl font-bold text-tech-blue-400">单元课程目录</h3>
                </div>

                <div className="space-y-4">
                  {/* 前端AI基础 */}
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <span className="text-tech-blue-400 font-semibold text-base">前端AI基础</span>
                    <div className="text-gray-200 text-sm mt-2 space-y-1">
                      <p>• 从传统开发到AI驱动的前端开发范式（1节）</p>
                      <p>• 快速上手TensorFlow.js（1节）</p>
                      <p>• 浏览器内图像/文本清洗技巧（1节）</p>
                      <p>• MobileNet提升前端应用智能化（2节）</p>
                      <p>• BERT.js解锁AI文本处理新能力（2节）</p>
                    </div>
                  </div>

                  {/* AI开发实战 */}
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <span className="text-tech-blue-400 font-semibold text-base">AI开发实战</span>
                    <div className="text-gray-200 text-sm mt-2 space-y-1">
                      <p>• PoseNet快速集成前端视频流中的人体姿态识别（1节）</p>
                      <p>• Web Speech API开发智能语音表单（1节）</p>
                      <p>• 从零到一，构建智能前端游戏交互（2节）</p>
                      <p>• 面向接口编程：实现前端系统解耦与灵活性（3节）</p>
                    </div>
                  </div>

                  {/* 前端AI安全与隐私 */}
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <span className="text-tech-blue-400 font-semibold text-base">前端AI安全与隐私</span>
                    <div className="text-gray-200 text-sm mt-2 space-y-1">
                      <p>• 隐私保护方案（1节）</p>
                      <p>• LIME可视化模型决策逻辑透视（1节）</p>
                      <p>• 前端AI安全：保护你的前端应用不被攻破（1节）</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 实战技能卡片 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[color:var(--gold-warm)]/10 to-[color:var(--gold-cinema)]/10 p-8 border border-[color:var(--gold-warm)]/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/标题三_更加精准，清晰的职业方向_背景图.jpeg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[color:var(--gold-warm)]/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-3 h-12 bg-[color:var(--gold-warm)] rounded-full mr-4"></div>
                  <h3 className="text-2xl font-bold text-tech-purple-400">本节课课程内容</h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <TrendingUp className="w-5 h-5 text-tech-purple-400" />
                      <span className="text-tech-purple-400 font-semibold text-base">前端与AI融合技术</span>
                    </div>
                    <p className="text-gray-200 text-sm">如何结合前端开发技术与人工智能，提升应用智能化</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Building2 className="w-5 h-5 text-tech-purple-400" />
                      <span className="text-tech-purple-400 font-semibold text-base">AI工具优化开发</span>
                    </div>
                    <p className="text-gray-200 text-sm">掌握如何通过TensorFlow.js、BERT.js、PoseNet等工具优化前端开发</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Award className="w-5 h-5 text-tech-purple-400" />
                      <span className="text-tech-purple-400 font-semibold text-base">智能交互体验</span>
                    </div>
                    <p className="text-gray-200 text-sm">了解如何使用AI技术进行图像分类、情感分析、语音识别，提升交互体验</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Sparkles className="w-5 h-5 text-tech-purple-400" />
                      <span className="text-tech-purple-400 font-semibold text-base">自动化组件生成</span>
                    </div>
                    <p className="text-gray-200 text-sm">如何利用AI辅助工具生成自动化组件、代码优化和界面设计</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Users className="w-5 h-5 text-tech-purple-400" />
                      <span className="text-tech-purple-400 font-semibold text-base">AI应用安全性</span>
                    </div>
                    <p className="text-gray-200 text-sm">理解如何防范对抗样本，确保前端AI应用的安全性</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 案例分析和工具应用 */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* 涉及到的大型案例 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-tech-blue-500/10 to-tech-purple-500/10 p-8 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/通过学习，你能学到什么_大型案例分析.jpg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-3 h-12 bg-tech-blue-500 rounded-full mr-4"></div>
                  <h3 className="text-2xl font-bold text-tech-blue-400">涉及到的大型案例</h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Trophy className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">美图DreamAvatar 数字人生成 Web 工具应用</span>
                    </div>
                    <p className="text-gray-200 text-sm">AI驱动的数字人生成技术在Web端的实际应用</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Trophy className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">快影智能配音 AI 视频助手应用</span>
                    </div>
                    <p className="text-gray-200 text-sm">智能语音合成与视频处理的前端集成方案</p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-2">
                      <Trophy className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">小红书AI 绘图「此刻」图生图功能</span>
                    </div>
                    <p className="text-gray-200 text-sm">AI图像生成技术在社交平台的创新应用</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 涉及到 AI 工具教学 */}
            <motion.div
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-tech-blue-500/10 to-tech-purple-500/10 p-8 border border-tech-blue-500/30"
              style={{
                backgroundImage: `linear-gradient(rgba(10, 14, 26, 0.8), rgba(15, 23, 41, 0.8)), url('${process.env.PUBLIC_URL}/images/为什么要学习这门课/标题三_前沿的AI工具_背景图.jpeg')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-tech-blue-500/20 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-3 h-12 bg-tech-blue-500 rounded-full mr-4"></div>
                  <h3 className="text-2xl font-bold text-tech-blue-400">涉及到AI工具教学</h3>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                      <Claude className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">Claude</span>
                    </div>
                    <p className="text-gray-200 text-sm mt-1">一款AI编程开发工具，可以自动化代码补全和建议，帮助开发者提高代码编写效率</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                      <Coze className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">Coze</span>
                    </div>
                    <p className="text-gray-200 text-sm mt-1">用于情感分析与自然语言处理（NLP），帮助开发者快速集成文本情感分析功能</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                      <Copilot className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">Copilot</span>
                    </div>
                    <p className="text-gray-200 text-sm mt-1">智能代码助手，通过上下文理解与自动生成代码片段，提升开发效率</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                      <N8N className="w-5 h-5 text-tech-blue-400" />
                      <span className="text-tech-blue-400 font-semibold text-base">N8N</span>
                    </div>
                    <p className="text-gray-200 text-sm mt-1">通过自动化工作流工具，帮助学生理解如何在前端开发中自动生成报告、流程优化和任务管理</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 数字人播放器4 - 通过学习，你能学到什么（课程相关） */}
          <DigitalAvatarPlayer
            videoUrl="https://ddcz-1315997005.cos.ap-nanjing.myqcloud.com/static/video/web_teach/recuYzc19W8AqB.mov"
            position={{ top: 200, right: '-12rem' }}
          />
        </motion.section>

        {/* 职业发展方向 - 从CareersPage复制 */}
        <div className="mb-20 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-purple-500 to-tech-cyan-500 rounded-2xl mb-6 shadow-2xl shadow-tech-purple-500/30 hover-lift animate-in">
              <Users className="w-12 h-12 text-white" />
            </div>

            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-tech-purple-400 via-tech-blue-400 to-tech-cyan-400 bg-clip-text text-transparent animate-in-up delay-100">
              职业发展方向
            </h1>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-in-up delay-200">
              AI大前端时代的职业机遇与发展路径，掌握未来核心技能，开启高薪职业生涯。
              从传统前端到AI驱动开发，全面了解三大热门职业方向的技能要求与成长路径。
            </p>
          </div>

          {/* 职业路径标签 */}
          <div className="flex justify-center mb-12">
            <div className="bg-tech-dark-800/60 backdrop-blur-xl rounded-xl p-1 inline-flex animate-in-up delay-600">
              <button 
                onClick={() => setActiveCareerTab('frontend')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-500 ease-out-quint flex items-center gap-2 hover-lift btn-ripple ${
                  activeCareerTab === 'frontend' 
                    ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}>
                <div><Code className="w-6 h-6" /></div>
                <span className="hidden md:inline">前端开发工程师</span>
              </button>
              <button 
                onClick={() => setActiveCareerTab('fullstack')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-500 ease-out-quint flex items-center gap-2 hover-lift btn-ripple ${
                  activeCareerTab === 'fullstack' 
                    ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-white'
                }`}>
                <div><Bot className="w-6 h-6" /></div>
                <span className="hidden md:inline">全栈AI工程师</span>
              </button>
              <button
                onClick={() => setActiveCareerTab('tester')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-500 ease-out-quint flex items-center gap-2 hover-lift btn-ripple ${
                  activeCareerTab === 'tester'
                    ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}>
                <div><Cpu className="w-6 h-6" /></div>
                <span className="hidden md:inline">AI应用前端开发助理</span>
              </button>
            </div>
          </div>

          {/* 职业详情内容 */}
          <div className="mb-16">
            {/* 前端开发工程师 */}
            <div className={`${activeCareerTab === 'frontend' ? 'block' : 'hidden'}`}>
              <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 transition-all duration-500 ease-out-quint animate-in-up delay-700">
                <div className="mb-8">
                  <div className="flex items-start mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 flex items-center justify-center text-white mr-4">
                      <Code className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-white mb-2">前端开发工程师</h2>
                      <p className="text-gray-300 leading-relaxed">专注于前端AI技术应用，负责将AI能力集成到Web应用中，实现智能化的用户交互体验</p>
                    </div>
                  </div>
                </div>

                {/* 技能要求 */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2 text-tech-purple-400" />
                    核心技能要求
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group border border-tech-purple-500/50">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-purple-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-tech-purple-300">前端AI技术应用</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">了解前端AI技术的基本概念，为前端开发提供AI集成的视角</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">前端语音交互开发</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">利用Web Speech API开发语音识别与语音交互功能，提升前端交互的智能化</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">图像与文本数据处理</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">掌握在前端进行图像与文本的清洗和预处理技术，为AI模型提供高质量的数据输入</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">视频流与AI集成</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">将PoseNet与视频流进行集成，实现实时的图像识别与处理</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">响应式前端开发</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">优化前端页面的响应速度和交互流畅度，确保前端AI应用的高效运行</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">AI安全性实现</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">学习如何在前端应用中实现AI安全，防止对抗样本对系统的影响</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 全栈AI工程师 */}
            <div className={`${activeCareerTab === 'fullstack' ? 'block' : 'hidden'}`}>
              <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 transition-all duration-500 ease-out-quint">
                <div className="mb-8">
                  <div className="flex items-start mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 flex items-center justify-center text-white mr-4">
                      <Bot className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-white mb-2">全栈AI工程师</h2>
                      <p className="text-gray-300 leading-relaxed">掌握前后端AI技术栈，能够独立完成AI应用的全流程开发，从模型集成到用户界面实现</p>
                    </div>
                  </div>
                </div>

                {/* 技能要求 */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2 text-tech-purple-400" />
                    核心技能要求
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group border border-tech-purple-500/50">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-purple-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-tech-purple-300">前后端AI模型集成</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">设计并实现前后端协同工作的AI模型部署架构</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">API接口设计与实现</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">开发灵活的API接口，支持AI模型与前端应用的数据交互</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">模型训练与优化</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">在后端进行AI模型的训练、调优与部署，提升系统性能</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">数据安全与合规性</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">确保AI系统的数据处理符合隐私保护法规与标准</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">系统架构设计</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">构建高可用、高扩展性的AI系统架构，支持大规模应用</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">自动化测试与持续集成</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">实现AI系统的自动化测试与持续集成，提升开发效率</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI应用前端开发助理 - 第三个职位 */}
            <div className={`${activeCareerTab === 'tester' ? 'block' : 'hidden'}`}>
              <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 transition-all duration-500 ease-out-quint">
                <div className="mb-8">
                  <div className="flex items-start mb-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 flex items-center justify-center text-white mr-4">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-white mb-2">AI应用前端开发助理</h2>
                      <p className="text-gray-300 leading-relaxed">专注于AI测试和质量保证，设计测试用例评估AI模型性能，确保系统的稳定性和安全性</p>
                    </div>
                  </div>
                </div>

                {/* 技能要求 */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2 text-tech-purple-400" />
                    核心技能要求
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group border border-tech-purple-500/50">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-purple-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-tech-purple-300">AI模型性能评估</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">设计测试用例评估AI模型的准确性、稳定性与响应速度</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">安全性与对抗样本测试</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">识别并防范AI模型可能受到的对抗样本攻击，确保系统安全</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">数据质量与一致性验证</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">验证AI模型输入数据的质量与一致性，确保测试结果的可靠性</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">自动化测试脚本开发</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">编写自动化测试脚本，提高测试效率与覆盖率</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">模型可解释性验证</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">评估AI模型的可解释性，确保其决策过程透明可追溯</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-300 group">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-tech-green-400 mt-0.5 mr-3 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-2 text-white">性能瓶颈分析与优化</h4>
                          <p className="text-gray-400 text-sm leading-relaxed">识别AI系统的性能瓶颈，并提出优化建议，提升系统响应速度</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* 数字人播放器5 - 职业发展方向 */}
          <DigitalAvatarPlayer
            videoUrl="https://ddcz-1315997005.cos.ap-nanjing.myqcloud.com/static/video/web_teach/recuYzc19WLXAo.mov"
            position={{ top: 16, right: '-12re m' }}
          />
        </div>

        {/* 开始学习课程卡片 */}
        <div className="mb-20">
          <Link
            to="/course/development-evolution"
            className="group block bg-gradient-to-br from-tech-dark-800/80 to-tech-dark-700/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 hover:border-tech-blue-500/50 hover-lift transition-all duration-300 animate-in delay-700"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-tech-blue-500/20 to-tech-purple-500/20 rounded-xl mb-4 group-hover:scale-110 transition-all duration-300">
                <BookOpen className="w-10 h-10 text-tech-cyan-400 group-hover:text-tech-blue-300 transition-colors duration-300" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-tech-cyan-300 transition-colors duration-300">
                开始学习课程
              </h3>

              <p className="text-gray-200 mb-4 max-w-2xl mx-auto group-hover:text-gray-200 transition-colors duration-300">
                进入第一章：前端开发效率演进。探索从传统开发到AI驱动开发的演进历程，
                了解AI如何革新前端开发流程，提升开发效率10倍以上
              </p>

              <div className="inline-flex items-center text-tech-blue-300 group-hover:text-tech-cyan-400 transition-colors duration-300">
                <span className="font-semibold">立即开始学习</span>
                <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
              </div>
            </div>
          </Link>
        </div>

        

      </div>
    </div>
  );
};
export default HomePage;