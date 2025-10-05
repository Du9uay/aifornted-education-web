import React, { useState, useEffect, useRef } from 'react';
import { Activity, Clock, Code, CheckCircle, TrendingUp, Zap, BookOpen, Cpu, Shield, AlertCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ParadigmComparisonPage: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState('efficiency');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isSticky, setIsSticky] = useState(false);
  const hasAnimated = useRef(false);

  // 监听滚动以触发sticky效果
  useEffect(() => {
    const handleScroll = () => {
      // 当滚动超过420px时，让导航栏变为sticky
      setIsSticky(window.scrollY > 420);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 初始检查
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 处理标签点击 - 平滑滚动到内容区域
  const handleMetricClick = (metric: string) => {
    setSelectedMetric(metric);
    // 如果是sticky状态，滚动到内容顶部
    if (isSticky) {
      window.scrollTo({
        top: 440, // 调整到内容区域的起始位置
        behavior: 'smooth'
      });
    }
  };


  const comparisonData = {
    efficiency: {
      title: '开发效率对比',
      icon: <Zap className="w-6 h-6" />,
      metrics: [
        {
          aspect: '组件开发',
          traditional: { 
            description: '以创建按钮为例，需手动新建HTML文件，写入<button>基础结构，编写CSS样式设置外观（背景颜色、边框、圆角等），还要编写JavaScript代码实现点击交互功能', 
            time: '平均2小时',
            example: '创建一个简单按钮需要编写HTML结构、CSS样式、JS交互三部分代码'
          },
          ai: { 
            description: '打开AI代码生成工具，输入"创建一个红色带阴影的按钮组件"，AI瞬间生成包含红色背景、阴影效果的CSS样式和基本点击事件处理的完整代码', 
            time: '平均30分钟',
            example: '仅需优化生成的代码，如调整字体大小、添加悬停效果'
          },
          improvement: '效率提升 60-80%',
          color: 'from-green-500/20 to-teal-500/20',
          detail: '学员仅需对生成的代码进行优化，极大提升了开发效率'
        },
        {
          aspect: '页面构建',
          traditional: { 
            description: '搭建新闻列表页需从0开始，先用HTML搭建容器<div class="news-container">，添加标题、内容、时间等元素，再用CSS进行布局排版和响应式设计，最后编写JavaScript获取和渲染数据', 
            time: '平均4小时',
            example: '需要考虑响应式设计，确保在不同设备上正常显示'
          },
          ai: { 
            description: '向AI描述"搭建包含新闻标题、内容、发布时间的响应式新闻列表页"，AI快速生成包含HTML结构、CSS响应式布局和JS数据渲染逻辑的完整代码', 
            time: '平均1小时',
            example: '再用AI优化代码，如调整图片大小、优化时间显示格式'
          },
          improvement: '效率提升 75%',
          color: 'from-blue-500/20 to-cyan-500/20',
          detail: 'AI辅助下页面构建效率大幅提高，开发者专注于优化而非基础编码'
        },
        {
          aspect: '调试时间',
          traditional: { 
            description: '遇到CSS样式不生效需逐步排查：检查选择器是否正确、是否存在优先级冲突、类名引用是否正确等', 
            time: '每个问题平均50分钟',
            example: '标题颜色未显示需从CSS代码开头排查，查看是否被其他样式覆盖'
          },
          ai: { 
            description: 'AI代码分析工具能快速定位问题，立即指出是选择器错误或样式覆盖问题，并给出解决方案', 
            time: '平均15分钟',
            example: 'AI直接指出具体问题位置和修复建议，大大缩小调试范围'
          },
          improvement: '调试效率提升 70%',
          color: 'from-purple-500/20 to-pink-500/20',
          detail: 'AI大大缩小了调试范围，提高了调试效率'
        }
      ]
    },
    quality: {
      title: '代码质量对比',
      icon: <Code className="w-6 h-6" />,
      metrics: [
        {
          aspect: '一致性',
          traditional: { 
            description: '人工编写代码易出现样式不一致，如两个开发者分别将按钮圆角设为3px和5px，导致页面按钮样式不统一', 
            impact: '样式不一致风险高',
            example: '新闻标题字体大小不同开发者设置不同，页面文字显示不一致'
          },
          ai: { 
            description: 'AI严格遵循预设设计规范，项目开始前设置好统一样式规范（按钮圆角、颜色、字体等），AI生成代码严格按规范编写', 
            impact: '高度一致性',
            example: '所有按钮都按预设的3px圆角、红色背景等样式呈现'
          },
          improvement: '一致性提升 80%',
          color: 'from-green-500/20 to-teal-500/20',
          detail: '确保所有相关组件样式高度一致，不会出现样式不统一情况'
        },
        {
          aspect: '最佳实践',
          traditional: { 
            description: '代码最佳实践依赖开发者经验，经验不足的开发者可能不会使用最新性能优化方法', 
            impact: '质量参差不齐',
            example: '新手开发者可能不了解懒加载、虚拟滚动等优化技术'
          },
          ai: { 
            description: 'AI自动应用行业最佳实践，按当前行业流行最佳实践编写代码，确保代码具有良好可维护性和性能表现', 
            impact: '始终遵循最佳实践',
            example: '自动应用代码分割、懒加载、缓存策略等优化技术'
          },
          improvement: '最佳实践应用提升 70%',
          color: 'from-orange-500/20 to-red-500/20',
          detail: '在代码结构组织上，AI确保代码质量始终保持高水准'
        },
        {
          aspect: '可维护性',
          traditional: { 
            description: '文档不完善会增加维护成本，处理新闻数据的JS代码没有注释，后续维护工程师难以理解代码逻辑，形成"屎山代码"', 
            impact: '维护成本高',
            example: '复杂的新闻筛选代码无注释，维护人员需花费大量时间解读'
          },
          ai: { 
            description: 'AI自动生成代码注释和文档，在代码中添加详细注释解释每段功能，生成说明页面或组件结构和使用方法的文档', 
            impact: '维护成本低',
            example: 'HTML部分有作用说明，JS代码有数据处理逻辑注释，还生成使用文档'
          },
          improvement: '维护成本降低 60%',
          color: 'from-blue-500/20 to-cyan-500/20',
          detail: '后续维护者可轻松理解代码，大大降低维护成本'
        }
      ]
    },
    learning: {
      title: '学习曲线对比',
      icon: <BookOpen className="w-6 h-6" />,
      metrics: [
        {
          aspect: '传统开发学习路径',
          traditional: { 
            description: '需系统学习HTML、CSS和JavaScript三门语言。HTML构建页面结构（新闻列表容器和元素），CSS设置页面样式（标题颜色、列表布局），JavaScript实现页面交互（新闻点击展开等）', 
            time: '基础学习3-6个月',
            focus: '语言语法和基本用法',
            example: '掌握基础后还需学习Vue、React等框架，了解组件化思想、数据绑定、路由管理等'
          },
          ai: { 
            description: 'AI降低基础功能开发门槛，无需完全精通所有细节就能开发。只需清晰描述需求，如"创建一个自动轮播的新闻展示组件"，AI生成相应基础代码', 
            time: '快速上手1-2个月',
            focus: '需求描述能力',
            example: '关键技能转变为清晰准确描述功能，但仍需理解代码逻辑来优化'
          },
          improvement: '入门时间缩短 70%',
          color: 'from-green-500/20 to-teal-500/20',
          detail: '要精通传统前端开发，需多年项目经验积累'
        },
        {
          aspect: '核心技能转变',
          traditional: { 
            description: '深入掌握HTML语义化标签、CSS布局技巧、JavaScript编程技巧，需要理解浏览器渲染原理、性能优化方法', 
            focus: '技术深度',
            example: '需要熟练掌握闭包、原型链、事件循环等JavaScript核心概念'
          },
          ai: { 
            description: '关键技能从编码转向需求描述能力，需用清晰准确语言描述功能细节，包括界面布局、交互逻辑、数据处理等', 
            focus: '需求分析与设计',
            example: '能准确描述"在线购物车需要商品列表、数量选择、删除按钮、总金额实时计算"等需求'
          },
          improvement: '技能重心转移',
          color: 'from-purple-500/20 to-pink-500/20',
          detail: '从技术实现转向业务理解和架构设计'
        },
        {
          aspect: '学习成本对比',
          traditional: { 
            description: '需要大量时间投入学习语言细节、框架API、工具链配置等，持续跟进技术更新，学习曲线陡峭', 
            focus: '全面技术栈',
            example: 'Webpack配置、Babel转译、ESLint规则等都需要深入学习'
          },
          ai: { 
            description: '重点学习如何与AI协作，理解生成代码的基本逻辑即可优化，如调整轮播速度只需理解相关参数', 
            focus: 'AI工具使用',
            example: 'AI生成轮播代码后，理解定时器参数即可调整速度，无需从零编写'
          },
          improvement: '学习效率提升 60%',
          color: 'from-indigo-500/20 to-purple-500/20',
          detail: '仍需对前端基本逻辑有一定了解，才能更好利用AI开发'
        }
      ]
    }
  };

  const scenarios = {
    traditional: [
      {
        name: '高性能核心模块',
        reason: '需要精细的性能优化，传统开发可以更好地控制每个细节',
        suitable: true,
        description: '比如新闻网站的核心新闻渲染模块，对性能要求极高，需精细优化代码保证流畅运行，传统开发可让开发者根据性能需求深度优化，AI辅助开发在这种极致性能要求下难达传统开发精细程度。',
        icon: <Cpu className="w-6 h-6" />
      },
      {
        name: '高度定制化的交互逻辑',
        reason: '复杂的业务逻辑需要开发者深度参与设计和实现',
        suitable: true,
        description: '如电商网站的复杂促销规则计算，涉及多重优惠叠加、用户等级折扣等复杂业务逻辑，需要开发者深入理解业务规则并精确实现。',
        icon: <Code className="w-6 h-6" />
      },
      {
        name: '安全敏感模块',
        reason: '需要严格的代码审查和安全控制，传统开发可控性更强',
        suitable: true,
        description: '支付系统、用户认证等安全敏感模块，需要开发者完全理解每行代码的作用，确保没有安全漏洞。',
        icon: <Shield className="w-6 h-6" />
      },
      {
        name: '标准化业务功能',
        reason: 'AI在标准化功能开发上有显著优势，传统开发效率较低',
        suitable: false,
        description: '如用户注册、登录、新闻列表等标准化功能，AI可以快速生成符合最佳实践的代码。',
        icon: <AlertCircle className="w-6 h-6" />
      }
    ],
    ai: [
      {
        name: '原型快速验证',
        reason: 'AI可以快速生成功能原型，加速产品验证过程',
        suitable: true,
        description: '在产品早期阶段，通过AI快速构建功能原型，验证用户需求和市场反馈。',
        icon: <Zap className="w-6 h-6" />
      },
      {
        name: '标准化组件库',
        reason: 'AI在生成标准化、可复用组件方面表现优异',
        suitable: true,
        description: '按钮、表单、卡片等通用组件，AI可以生成符合设计规范的高质量代码。',
        icon: <CheckCircle className="w-6 h-6" />
      },
      {
        name: '多端适配开发',
        reason: 'AI可以自动处理响应式设计和多端兼容性问题',
        suitable: true,
        description: '移动端、平板、桌面端的适配工作，AI可以根据设计稿自动生成适配代码。',
        icon: <Activity className="w-6 h-6" />
      },
      {
        name: '复杂算法实现',
        reason: '需要深度定制的算法逻辑，AI生成的代码可能不够精确',
        suitable: false,
        description: '如图像处理算法、数据挖掘算法等复杂逻辑，需要开发者深入理解算法原理。',
        icon: <AlertCircle className="w-6 h-6" />
      }
    ]
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 - 增强动画效果 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl mb-6 shadow-2xl shadow-tech-blue-500/30 hover-lift animate-in">
            <TrendingUp className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent animate-in-up delay-100">
            范式对比分析
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-in-up delay-200">
            该模块聚焦传统前端与AI辅助开发的范式对比。学生将了解到传统前端开发方式与AI辅助开发的不同之处，
            能学到借助AI快速编写代码、智能调试代码等技能，明白AI如何提升前端开发效率，
            掌握利用AI辅助解决前端常见问题的方法，提升自身在大前端时代的开发能力。
          </p>
        </div>

        {/* 对比维度选择 - Sticky容器 */}
        <div 
          className={`${
            isSticky 
              ? 'fixed top-16 left-0 right-0 z-40 px-4 py-4 bg-gradient-to-b from-tech-dark-900/98 via-tech-dark-900/95 to-tech-dark-900/90 backdrop-blur-xl border-b border-tech-dark-600/40 shadow-2xl' 
              : `relative mb-12 ${!hasAnimated.current ? 'animate-in-up delay-300' : ''}`
          } transition-all duration-500 ease-out`}
          ref={(el) => {
            if (el && !hasAnimated.current && !isSticky) {
              hasAnimated.current = true;
            }
          }}
        >
          {/* Sticky状态下的装饰光效 */}
          {isSticky && (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-tech-blue-500/5 via-tech-purple-500/5 to-tech-cyan-500/5 pointer-events-none"></div>
              {/* 添加章节标题提示 */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-tech-purple-400" />
                <span className="text-sm text-gray-400 font-medium">第四章：范式对比</span>
              </div>
            </>
          )}
          
          <div className={`${isSticky ? 'max-w-7xl mx-auto' : ''} flex justify-center relative`}>
            <div className={`bg-tech-dark-800/60 backdrop-blur-xl rounded-xl p-1 inline-flex space-x-1 ${isSticky ? 'shadow-2xl shadow-tech-blue-500/10 ring-1 ring-tech-blue-500/20' : ''}`}>
              {Object.entries(comparisonData).map(([metric, data]) => (
                <button
                  key={metric}
                  onClick={() => handleMetricClick(metric)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                    selectedMetric === metric
                      ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-tech-dark-700/50'
                  }`}
                >
                  {data.icon}
                  <span className={`${isSticky ? 'hidden md:inline' : ''}`}>{data.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        
        {/* Sticky占位符 - 防止内容跳动 */}
        {isSticky && <div className="h-20"></div>}

        {/* 对比内容 - 增强数据可视化 */}
        <div className="mb-20">
          <div className="space-y-8">
            {comparisonData[selectedMetric as keyof typeof comparisonData].metrics.map((item, index) => {
              
              return (
                <div 
                  key={index} 
                  className="animate-in-up"
                  style={{
                    animationDelay: `${0.4 + index * 0.1}s`
                  }}
                >
                  <div 
                    className="bg-tech-dark-800/80 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 hover:border-tech-purple-500/50 transition-all duration-300"
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{
                      transform: hoveredCard === index ? 'translateY(-4px)' : '',
                      boxShadow: hoveredCard === index ? '0 20px 40px rgba(139, 92, 246, 0.2)' : ''
                    }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-white flex items-center">
                        <span className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mr-4`}>
                          {index + 1}
                        </span>
                        {item.aspect}
                      </h3>
                      {item.improvement && (
                        <div className="flex items-center bg-tech-green-500/20 px-4 py-2 rounded-lg">
                          <TrendingUp className="w-5 h-5 text-tech-green-400 mr-2" />
                          <span className="text-tech-green-400 font-semibold">{item.improvement}</span>
                        </div>
                      )}
                    </div>
                
                <div className="grid md:grid-cols-2 gap-6 mb-4">
                  <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20 rounded-xl p-4">
                    <h4 className="text-lg font-semibold text-orange-300 mb-2">传统开发</h4>
                    <p className="text-gray-300 mb-3">{item.traditional.description}</p>
                    {(item.traditional as any).example && (
                      <div className="bg-red-900/20 rounded-lg p-3 mb-3">
                        <p className="text-gray-400 text-sm italic">💡 {(item.traditional as any).example}</p>
                      </div>
                    )}
                    <div className="bg-red-500/10 rounded-lg p-3">
                      <p className="text-red-300 font-semibold">
                        ⏱️ {(item.traditional as any).time || (item.traditional as any).impact || (item.traditional as any).focus}
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-500/20 rounded-xl p-4">
                    <h4 className="text-lg font-semibold text-green-300 mb-2">AI辅助</h4>
                    <p className="text-gray-300 mb-3">{item.ai.description}</p>
                    {(item.ai as any).example && (
                      <div className="bg-green-900/20 rounded-lg p-3 mb-3">
                        <p className="text-gray-400 text-sm italic">💡 {(item.ai as any).example}</p>
                      </div>
                    )}
                    <div className="bg-green-500/10 rounded-lg p-3">
                      <p className="text-green-300 font-semibold">
                        ⚡ {(item.ai as any).time || (item.ai as any).impact || (item.ai as any).focus}
                      </p>
                    </div>
                  </div>
                </div>
                
                {(item as any).detail && (
                  <div className="mb-4 bg-tech-dark-900/50 rounded-xl p-4">
                    <p className="text-gray-400 text-center">
                      <span className="text-tech-cyan-300">💭 关键洞察：</span> {(item as any).detail}
                    </p>
                  </div>
                )}
                
                <div className={`bg-gradient-to-r ${item.color} p-0.5 rounded-xl`}>
                  <div className="bg-tech-dark-900 rounded-xl p-4 text-center">
                    <p className="text-white font-bold text-lg">{item.improvement}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
          </div>
        </div>

        {/* 适用场景对比 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-white flex items-center">
            <Activity className="w-8 h-8 mr-3 text-tech-purple-400" />
            适用场景对比
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-orange-300 mb-6">传统开发更适合</h3>
              <div className="space-y-4">
                {scenarios.traditional.map((scenario, index) => (
                  <div key={index} className={`flex items-start ${scenario.suitable ? '' : 'opacity-50'}`}>
                    <div className={`w-6 h-6 rounded-full ${scenario.suitable ? 'bg-green-500' : 'bg-red-500'} flex items-center justify-center text-white text-xs mr-3 mt-0.5`}>
                      {scenario.suitable ? '✓' : '✗'}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{scenario.name}</h4>
                      <p className="text-gray-400 text-sm">{scenario.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-500/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-300 mb-6">AI辅助更适合</h3>
              <div className="space-y-4">
                {scenarios.ai.map((scenario, index) => (
                  <div key={index} className={`flex items-start ${scenario.suitable ? '' : 'opacity-50'}`}>
                    <div className={`w-6 h-6 rounded-full ${scenario.suitable ? 'bg-green-500' : 'bg-red-500'} flex items-center justify-center text-white text-xs mr-3 mt-0.5`}>
                      {scenario.suitable ? '✓' : '✗'}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{scenario.name}</h4>
                      <p className="text-gray-400 text-sm">{scenario.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 总结建议 */}
        <div className="bg-gradient-to-r from-tech-purple-500/10 to-tech-blue-500/10 border border-tech-purple-500/30 rounded-2xl p-8 text-center mb-16">
          <h3 className="text-2xl font-bold text-white mb-4">开发方式选择建议</h3>
          <p className="text-gray-300 mb-6">
            在实际开发中，应根据项目特点、团队能力、时间要求等因素，
            灵活选择传统开发或AI辅助开发，甚至结合两种方式发挥各自优势。
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-tech-dark-800/50 rounded-xl p-4">
              <Clock className="w-8 h-8 mx-auto mb-3 text-tech-cyan-400" />
              <h4 className="text-white font-semibold mb-2">时间紧迫项目</h4>
              <p className="text-gray-400 text-sm">优先使用AI辅助开发</p>
            </div>
            
            <div className="bg-tech-dark-800/50 rounded-xl p-4">
              <Shield className="w-8 h-8 mx-auto mb-3 text-tech-purple-400" />
              <h4 className="text-white font-semibold mb-2">安全敏感模块</h4>
              <p className="text-gray-400 text-sm">建议传统开发方式</p>
            </div>
            
            <div className="bg-tech-dark-800/50 rounded-xl p-4">
              <Zap className="w-8 h-8 mx-auto mb-3 text-tech-green-400" />
              <h4 className="text-white font-semibold mb-2">标准化功能</h4>
              <p className="text-gray-400 text-sm">AI辅助开发更高效</p>
            </div>
          </div>
        </div>

        {/* 课程导航 */}
        <div className="text-center">
          <div className="inline-block bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-1">
            <Link
              to="/course/future-trends"
              className="group flex items-center px-8 py-4 bg-gradient-to-r from-tech-cyan-500 to-tech-blue-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-tech-cyan-500/30 transition-all duration-300"
            >
              <TrendingUp className="w-6 h-6 mr-3" />
              <div className="text-left">
                <div className="text-lg font-bold">下一章节</div>
                <div className="text-sm opacity-90">未来发展趋势</div>
              </div>
              <ArrowRight className="w-6 h-6 ml-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParadigmComparisonPage;