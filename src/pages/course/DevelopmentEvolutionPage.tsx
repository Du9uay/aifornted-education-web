import React, { useState, useEffect } from 'react';
import { Calendar, Code, Cpu, Zap, GitBranch, Bot, ArrowRight, Clock, TrendingUp, Package, CheckCircle, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const DevelopmentEvolutionPage: React.FC = () => {
  const [activeTimeline, setActiveTimeline] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTimeline((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  const milestones = [
    {
      year: '1995年',
      title: '手工编码时代',
      subtitle: '开发者手动编写HTML/CSS/JS',
      description: '1995年，前端开发处于完全依赖手动编写代码的原始阶段。彼时，开发者使用简单的文本编辑器，如Windows自带的记事本来编写HTML、CSS和JavaScript代码。',
      example: '以早期雅虎首页开发为例，由于不同浏览器（如IE和Netscape）对HTML、CSS的解析规则存在显著差异，开发者需为不同浏览器编写多套代码以确保页面兼容。例如，在CSS样式编写上，IE和Netscape对盒模型的解析方式不同，开发者必须针对两者分别编写样式代码。这导致开发工作量极大，且页面布局调整时需在多套代码中逐一修改，效率极低。',
      icon: <Code className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500'
    },
    {
      year: '2013年',
      title: '框架驱动革命',
      subtitle: 'React/Vue等组件化框架兴起',
      description: '2013年，React、Vue等组件化框架的出现开启了前端开发的新篇章。组件化框架将页面拆分为独立可复用的组件，每个组件包含自身的HTML、CSS和JavaScript代码。',
      example: '以Airbnb采用React统一技术栈为例，Airbnb此前存在多种技术栈开发不同页面部分的情况，引入React后，各页面模块被封装成可复用组件。例如，网站的导航栏组件可在多个页面重复使用，使得组件复用率提升40%。这种组件化开发方式使代码结构清晰，维护便捷，大幅提高了前端开发效率。',
      icon: <GitBranch className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      year: '2022年',
      title: 'AI辅助时代',
      subtitle: 'GitHub Copilot结束技术预览正式发布，自然语言转代码',
      description: '2022年，GitHub Copilot的正式发布标志着前端开发进入AI辅助时代。它能依据自然语言描述生成代码。',
      example: '例如，设计师在Figma中输入"创建Material风格登录表单"，GitHub Copilot可据此生成React代码。具体而言，GitHub Copilot基于大量代码库训练，能理解自然语言表达的功能需求并生成对应代码。在实际开发中，开发者仅需用自然语言描述功能，AI便可快速生成代码片段甚至完整代码结构。',
      icon: <Bot className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const efficiencyLeaps = [
    {
      stage: '手工编码阶段',
      painPoints: {
        title: '核心痛点',
        items: [
          '重复劳动：对于页面中重复出现的元素，如多个页面的相同按钮样式、导航栏等，开发者需一遍遍编写代码',
          '兼容性调试：不同浏览器对HTML、CSS和JavaScript的解析存在差异，开发者需为不同浏览器编写适配代码'
        ]
      },
      example: '例如，一个电商网站有10个页面，每个页面的头部导航和底部版权信息均需手动编写，若每个页面相关代码有50行，仅头部导航和底部版权就需编写10×50×2 = 1000行重复代码。',
      efficiency: '基准效率',
      color: 'bg-gradient-to-r from-red-500/20 to-orange-500/20'
    },
    {
      stage: '组件化阶段',
      painPoints: {
        title: '效率突破',
        items: [
          '可复用组件库的形成：以Element UI为例，它提供了丰富的UI组件，工程师可通过引入该组件库快速搭建页面',
          '团队协作效率提升：通过引入组件库，开发者无需从头编写复杂代码，大幅减少重复开发工作量'
        ]
      },
      example: '通过引入组件库，开发者无需从头编写复杂代码，大幅减少重复开发工作量，提高开发效率，且便于团队协作。',
      efficiency: '效率提升 3-5倍',
      color: 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20'
    },
    {
      stage: 'AI辅助大前端开发阶段',
      painPoints: {
        title: '范式变革',
        items: [
          '自然语言描述生成代码：开发者可通过自然语言描述功能，AI依据描述生成代码',
          '简化开发流程：即使初学者也能通过自然语言描述让AI生成代码，快速实现功能'
        ]
      },
      example: '例如，想要实现图片轮播功能，用自然语言描述"创建一个图片轮播组件，每隔3秒切换一张图片，包含左右切换按钮"，AI会生成相应代码。首先生成HTML结构，接着生成CSS样式，最后生成JavaScript代码实现轮播功能。',
      efficiency: '效率提升 10倍+',
      color: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl mb-6 shadow-2xl shadow-tech-blue-500/30 animate-float hover-glow hover-lift">
            <TrendingUp className="w-12 h-12 text-white animate-pulse" />
          </div>
          
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent animate-textGlow animate-fadeInDown">
            前端开发效率演进简史
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-fadeInUp animation-delay-200">
            本模块梳理前端开发效率演进历程，从早期人力手动开发，到工具助力提效，再到AI驱动的大前端时代。
            学生将了解前端发展各阶段特点，学会分析不同时期开发方式，掌握借助工具及未来AI优化前端开发效率的技能。
          </p>
        </div>

        {/* 一、开发工具进化里程碑 - 左右交错时间轴布局 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-fadeInLeft">
            <Calendar className="w-8 h-8 mr-3 text-tech-purple-400 animate-pulse" />
            一、开发工具进化里程碑
          </h2>
          
          <div className="relative">
            {/* 中央时间轴线 */}
            <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-tech-purple-400/40 via-tech-blue-400/40 to-tech-cyan-400/40" />
            
            <div className="space-y-16">
              {milestones.map((milestone, index) => (
                <div 
                  key={index} 
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  } animate-in-up`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* 时间节点 */}
                  <div className={`absolute left-1/2 transform -translate-x-1/2 z-20 ${
                    activeTimeline === index ? 'scale-150' : 'scale-100'
                  } transition-transform duration-500`}>
                    <div className="relative">
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-br ${milestone.color} ring-4 ring-tech-dark-900 shadow-lg`}>
                        {activeTimeline === index && (
                          <div className="absolute inset-0 rounded-full bg-tech-purple-400 opacity-30" />
                        )}
                      </div>
                      {/* 年份标签 */}
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <span className="text-tech-cyan-300 font-bold text-sm">{milestone.year}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* 内容卡片 */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                    <div className={`bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-6 hover:border-tech-blue-500/50 transition-all duration-300 group ${
                      activeTimeline === index ? 'ring-2 ring-tech-purple-400/50' : ''
                    }`}>
                      {/* 装饰角标 */}
                      <div className={`absolute ${
                        index % 2 === 0 ? '-right-2' : '-left-2'
                      } top-8 w-4 h-4 bg-tech-dark-800/60 transform rotate-45 border-t border-l border-tech-dark-600/30`} />
                      
                      <div className="flex items-start mb-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${milestone.color} flex items-center justify-center text-white mr-4 group-hover:scale-110 transition-transform`}>
                          {milestone.icon}
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-bold text-white">{milestone.title}</h3>
                          <p className="text-tech-purple-300 text-sm">{milestone.subtitle}</p>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 mb-4 leading-relaxed text-sm">
                        {milestone.description}
                      </p>
                      
                      <div className="bg-tech-dark-900/50 rounded-xl p-3 border border-tech-dark-600/30">
                        <p className="text-gray-400 text-xs leading-relaxed">
                          <span className="text-tech-blue-300 font-semibold">案例：</span>
                          {milestone.example}
                        </p>
                      </div>
                      
                      {/* 悬浮光效 */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-transparent rounded-2xl" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 二、开发效率的三次跃迁 - 阶梯式流程布局 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-fadeInLeft animation-delay-300">
            <Zap className="w-8 h-8 mr-3 text-tech-cyan-400 animate-pulse" />
            二、开发效率的三次跃迁
          </h2>
          
          <div className="relative">
            {/* 连接线 */}
            <div className="absolute left-16 top-0 bottom-0 w-0.5 bg-gradient-to-b from-tech-orange-400/40 via-tech-blue-400/40 to-tech-purple-400/40" />
            
            <div className="space-y-12">
              {efficiencyLeaps.map((leap, index) => (
                <div 
                  key={index} 
                  className="relative group animate-in-up"
                  style={{
                    marginLeft: `${index * 80}px`,
                    animationDelay: `${index * 0.3}s`
                  }}
                >
                  {/* 步骤编号 */}
                  <div className="absolute -left-16 top-8">
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                        index === 0 ? 'from-orange-500 to-red-500' :
                        index === 1 ? 'from-blue-500 to-cyan-500' :
                        'from-purple-500 to-pink-500'
                      } flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                        {index + 1}
                      </div>
                      <div className="absolute inset-0 rounded-xl bg-white/20 opacity-30" />
                    </div>
                  </div>
                  
                  <div className={`${leap.color} backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 hover:translate-x-2 transition-all duration-300`}>
                    {/* 顶部装饰条 */}
                    <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r ${
                      index === 0 ? 'from-orange-500/50 via-orange-500 to-orange-500/50' :
                      index === 1 ? 'from-blue-500/50 via-blue-500 to-blue-500/50' :
                      'from-purple-500/50 via-purple-500 to-purple-500/50'
                    }`} />
                    
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-white">
                        {leap.stage}
                      </h3>
                      <div className="relative">
                        <div className="px-6 py-3 bg-tech-dark-900/60 rounded-xl border border-tech-dark-600/30">
                          <span className="text-tech-purple-300 font-bold text-lg">{leap.efficiency}</span>
                        </div>
                        {/* 效率指示器 */}
                        <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-tech-cyan-400 to-transparent" />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-semibold text-tech-blue-300 mb-3 flex items-center">
                          <Layers className="w-5 h-5 mr-2" />
                          {leap.painPoints.title}
                        </h4>
                        <div className="space-y-3">
                          {leap.painPoints.items.map((item, idx) => (
                            <div key={idx} className="flex items-start group/item">
                              <div className="relative mt-1">
                                <CheckCircle className="w-5 h-5 text-tech-green-400 flex-shrink-0" />
                                <div className="absolute inset-0 bg-tech-green-400/20 rounded-full blur-md opacity-0 group-hover/item:opacity-100 transition-opacity" />
                              </div>
                              <p className="text-gray-300 ml-3 text-sm">{item}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {leap.example && (
                        <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                          <div className="flex items-center mb-2">
                            <Sparkles className="w-5 h-5 text-tech-purple-300 mr-2" />
                            <span className="text-tech-purple-300 font-semibold">示例</span>
                          </div>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            {leap.example}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* 悬浮装饰 */}
                    <div className="absolute -top-3 -right-3 w-20 h-20 bg-gradient-to-br from-tech-purple-500/10 to-tech-blue-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 效率对比图表 - 动态数据可视化 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 text-center animate-fadeInDown animation-delay-500">开发效率演进对比</h2>
          
          <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 hover-glow card-shimmer animate-zoomIn animation-delay-600">
            <div className="space-y-8">
              {[
                { name: '手工编码', value: 10, multiplier: '1x', color: 'from-red-500 to-orange-500', icon: <Code className="w-5 h-5" /> },
                { name: '组件化开发', value: 40, multiplier: '3-5x', color: 'from-blue-500 to-cyan-500', icon: <Package className="w-5 h-5" /> },
                { name: 'AI辅助开发', value: 100, multiplier: '10x+', color: 'from-purple-500 to-pink-500', icon: <Bot className="w-5 h-5" /> }
              ].map((item, index) => (
                <div key={index} className="relative group">
                  <div className="flex items-center mb-2">
                    <div className="w-36 flex items-center">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-white mr-3`}>
                        {item.icon}
                      </div>
                      <span className="text-gray-300 font-medium">{item.name}</span>
                    </div>
                    <div className="flex-1 ml-4 relative">
                      <div className="h-12 bg-tech-dark-900/50 rounded-xl overflow-hidden">
                        {/* 背景网格 */}
                        <div className="absolute inset-0 opacity-10">
                          <div className="h-full w-full" style={{
                            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 9%, #fff 9%, #fff 10%)',
                          }} />
                        </div>
                        
                        {/* 进度条 */}
                        <div 
                          className={`h-full bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-end px-4 relative overflow-hidden`}
                          style={{
                            width: `${item.value}%`,
                            transition: `width 2s ease-out ${index * 0.3}s`
                          }}
                        >
                          {/* 流光效果 */}
                          <div className="absolute inset-0 opacity-30">
                            <div className="h-full w-32 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"
                              style={{
                                animation: 'slide 3s infinite',
                              }}
                            />
                          </div>
                          
                          <span className="text-white font-bold text-lg relative z-10">{item.multiplier}</span>
                        </div>
                      </div>
                      
                      {/* 数值标签 */}
                      <div className={`absolute -right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r ${item.color} px-3 py-1 rounded-lg`}>
                        <span className="text-white text-sm font-bold">{item.value}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 底部说明 */}
            <div className="mt-8 pt-6 border-t border-tech-dark-600/30">
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-tech-orange-400">1995-2013</div>
                  <div className="text-sm text-gray-400">手工时代</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-tech-blue-400">2013-2022</div>
                  <div className="text-sm text-gray-400">框架时代</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-tech-purple-400">2022-未来</div>
                  <div className="text-sm text-gray-400">AI时代</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 关键技术特征 - 3D卡片效果 */}
        <div className="grid md:grid-cols-3 gap-6 perspective-1000 mb-16">
          {[
            { 
              icon: <Clock className="w-12 h-12" />, 
              title: '手工时代', 
              desc: '重复劳动多、兼容性调试难',
              color: 'text-tech-orange-400',
              bgColor: 'from-orange-500/10 to-red-500/10',
              delay: '0s'
            },
            { 
              icon: <Package className="w-12 h-12" />, 
              title: '组件化时代', 
              desc: '代码复用率提升40%、团队协作便利',
              color: 'text-tech-blue-400',
              bgColor: 'from-blue-500/10 to-cyan-500/10',
              delay: '0.1s'
            },
            { 
              icon: <Bot className="w-12 h-12" />, 
              title: 'AI辅助时代', 
              desc: '自然语言编程、智能代码生成',
              color: 'text-tech-purple-400',
              bgColor: 'from-purple-500/10 to-pink-500/10',
              delay: '0.2s'
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className="relative group animate-in-up"
              style={{
                animationDelay: feature.delay,
                transformStyle: 'preserve-3d'
              }}
            >
              <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-6 text-center hover:transform hover:rotateY(5deg) hover:scale-105 transition-all duration-300">
                {/* 背景渐变 */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                {/* 顶部光效 */}
                <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  {/* 图标容器 */}
                  <div className="relative mx-auto mb-4 w-16 h-16">
                    <div className={`absolute inset-0 ${feature.color} flex items-center justify-center`}>
                      {feature.icon}
                    </div>
                    {/* 图标光晕 */}
                    <div className={`absolute inset-0 ${feature.color} blur-xl opacity-30 group-hover:opacity-50 transition-opacity`} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-tech-cyan-300 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                    {feature.desc}
                  </p>
                </div>
                
                {/* 底部光效 */}
                <div className="absolute -bottom-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* 课程导航 */}
        <div className="text-center">
          <div className="inline-block bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-1 hover-glow animate-bounceIn">
            <Link
              to="/course/traditional-frontend"
              className="group flex items-center px-8 py-4 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-tech-blue-500/30 hover-lift btn-ripple transition-all duration-500 ease-out-quint animate-glow"
            >
              <Code className="w-6 h-6 mr-3 group-hover:animate-pulse group-hover:scale-110 transition-all duration-300" />
              <div className="text-left">
                <div className="text-lg font-bold group-hover:text-tech-cyan-100 transition-colors duration-300">下一章节</div>
                <div className="text-sm opacity-90 group-hover:opacity-100 transition-opacity duration-300">传统前端技术架构</div>
              </div>
              <ArrowRight className="w-6 h-6 ml-4 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevelopmentEvolutionPage;