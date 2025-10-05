import React, { useState, useEffect, useRef } from 'react';
import { Rocket, Brain, GitMerge, Users, TrendingUp, Lightbulb, Target, ChevronRight, BookOpen, Code, Clock, Sparkles, Activity, BarChart3, Layers, ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FutureTrendsPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('fusion');
  const [scrollY, setScrollY] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isSticky, setIsSticky] = useState(false);
  const hasAnimated = useRef(false);

  // 视差滚动效果和sticky检测
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      // 当滚动超过420px时，让导航栏变为sticky（调整到标题区域结束的位置）
      setIsSticky(window.scrollY > 420);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 初始检查
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 处理标签点击 - 平滑滚动到内容区域
  const handleTabClick = (sectionId: string) => {
    setActiveSection(sectionId);
    // 如果是sticky状态，滚动到内容顶部
    if (isSticky) {
      window.scrollTo({
        top: 320, // 调整到内容区域的起始位置
        behavior: 'smooth'
      });
    }
  };

  const techFusionDirections = [
    {
      title: 'AI与传统框架深度集成',
      description: 'AI与传统前端框架的深度集成是前端开发未来的重要趋势之一。以React框架为例，目前已经有一些AI工具能够与React进行整合。传统的React开发中，开发者需要手动编写大量的组件代码、状态管理逻辑等。',
      example: '当学员想要开发一个简单的用户登录组件时，以往需要手动编写JSX结构、处理表单提交的事件等代码。但在AI与React深度集成的环境下，学员只需要用自然语言描述"我需要一个用户登录组件，包含用户名输入框、密码输入框和登录按钮，点击登录按钮后能进行简单的验证"，AI就可以自动生成对应的React组件代码框架。',
      process: '具体来说，首先AI会分析需求，确定组件的基本结构，包括导入必要的React库，定义组件的函数式或类式结构，创建用户名和密码的输入框元素，以及登录按钮的元素，并为按钮绑定点击事件处理函数的基本框架。这大大简化了开发者的编码工作，提高了开发效率。',
      icon: <GitMerge className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: '设计 - 开发 - 测试全链路智能化',
      description: '在设计阶段，AI可以辅助进行原型设计。比如使用一些AI设计工具，学员可以通过简单描述想要的界面风格、功能布局等，AI就能快速生成初步的设计原型。',
      designExample: '以一个电商网站的首页设计为例，学员描述"我想要一个电商网站的首页，有轮播图展示主推商品，下方有分类导航栏，还有热门商品推荐区域"，AI设计工具可以根据这个描述生成相应的设计草图，包括轮播图的位置、大小，分类导航栏的样式和布局等。',
      developmentExample: '在开发阶段，AI能够实现代码的智能补全。以VS Code编辑器为例，当学员在编写Vue代码时，VS Code集成的AI代码补全插件可以根据上下文自动提示代码。比如学员正在编写Vue组件的方法部分，当输入"fu"时，AI可能会提示"fetchData"等常用的获取数据的方法名，学员可以直接选择使用，减少了手动编写代码的时间。',
      testExample: '在测试阶段，AI可以自动生成测试用例。对于一个简单的前端表单验证功能，AI可以根据表单的不同输入情况，自动生成各种测试用例，包括正常输入、错误输入（如用户名格式错误、密码长度不符合要求等）的情况，然后自动运行这些测试用例来检查表单验证功能是否正常。',
      icon: <Rocket className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '自然语言作为辅助编程接口',
      description: '自然语言作为新的编程接口正在逐渐成为现实。例如，学员可以使用自然语言来描述前端页面的功能实现。',
      example: '假设学员想要实现一个天气查询的前端页面，学员可以用自然语言描述"我需要一个前端页面，能够通过调用天气API来获取某个城市的天气信息，页面上要有输入框让用户输入城市名称，点击查询按钮后显示该城市的天气情况，包括温度、天气状况等"。',
      process: '然后，AI会根据这个自然语言描述来生成相应的前端代码。具体步骤是，首先AI解析自然语言描述，确定需要调用的API接口（如某个公开的天气API），然后生成HTML结构来创建输入框和查询按钮，编写JavaScript代码来处理用户的输入事件，调用天气API获取数据，并将获取到的天气信息展示在页面上。这样，学员不需要再通过传统的代码编写方式来实现功能，只需要用自然语言描述需求即可，大大降低了前端开发的门槛。',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-green-500 to-teal-500'
    }
  ];

  const developerEvolution = [
    {
      title: '核心能力从编码转向需求精准描述',
      description: '在前端开发未来的发展中，开发者的核心能力逐渐从编码转向需求精准描述。因为当AI成为前端开发的重要助力时，准确清晰地向AI描述需求是获取高效开发成果的关键。',
      example: '例如，学员在使用AI辅助开发一个在线购物车功能时，如果需求描述不精准，比如只说"要一个购物车"，那么AI生成的代码可能不符合实际需求。而如果学员能够精准描述"在线购物车需要包含商品列表展示区域，每个商品项要有商品名称、价格、数量选择框和删除按钮，还要有总金额计算区域，能够实时计算所选商品的总金额"，这样AI就能根据精准的需求描述生成更符合实际的购物车代码。',
      requirement: '所以，学员需要学会如何用简洁、准确的语言来描述前端功能的各个细节，包括界面布局、交互逻辑、数据处理等方面的需求。',
      icon: <Target className="w-6 h-6" />
    },
    {
      title: '需要更强的代码审查和优化能力',
      description: '随着AI在前端开发中的广泛应用，虽然AI能辅助生成代码，但代码的审查和优化仍然需要开发者具备更强的能力。一方面，学员需要能够识别AI生成代码中的潜在问题，比如代码的性能问题、安全性问题等。例如，AI生成的代码可能存在内存泄漏的风险，学员需要通过代码审查来发现这种问题。',
      optimization: '另一方面，学员需要具备优化代码的能力，即使AI已经生成了代码，学员还需要根据项目的实际情况对代码进行优化，比如优化代码的结构，使其更易于维护；优化代码的性能，提高页面的加载速度等。',
      example: '比如，AI生成的代码中可能有重复的代码片段，学员需要通过代码审查发现这些重复代码，并进行重构优化，将重复代码提取成公共函数或组件，提高代码的复用性和可维护性。',
      icon: <Lightbulb className="w-6 h-6" />
    },
    {
      title: '架构设计能力价值进一步提升',
      description: '在前端开发的未来趋势中，架构设计能力的价值进一步提升。因为在大前端范式下，项目的规模可能会越来越大，涉及到的技术栈也会越来越复杂，良好的架构设计能够保证项目的可扩展性、可维护性和可测试性。',
      example: '例如，在一个大型的前端应用中，合理的架构设计可以将不同的功能模块进行清晰的划分，比如将用户界面层、业务逻辑层和数据访问层进行分离。学员需要培养自己的架构设计能力，能够根据项目的需求和技术特点设计出合理的前端架构。',
      practice: '比如，在设计一个多页面的前端应用架构时，学员需要考虑如何进行路由管理、状态管理等。可以采用像Vuex（对于Vue项目）或Redux（对于React项目）这样的状态管理工具来进行状态的集中管理，同时合理规划路由，使不同页面之间的跳转和数据传递更加顺畅。通过良好的架构设计，能够让整个前端项目在后续的开发、维护和扩展中更加高效。',
      icon: <Users className="w-6 h-6" />
    }
  ];

  const enterpriseProspects = [
    {
      title: '开发周期缩短40%以上',
      description: '对于企业级前端项目来说，采用AI辅助的前端开发方式可以大大缩短开发周期。以一个企业内部的管理系统开发为例，传统的开发方式下，从需求分析到最终上线可能需要较长时间。',
      example: '假设原本一个企业管理系统的开发周期需要6个月，引入AI辅助后，通过AI快速生成代码、自动处理一些基础功能的实现等，开发周期可以缩短到3.6个月，也就是缩短了40%以上。',
      process: '具体来说，在需求分析阶段，AI可以根据企业提供的需求文档快速进行分析和整理，生成对应的前端架构建议和功能模块划分；在开发阶段，AI能够根据需求自动生成各个功能模块的基本代码框架，比如用户登录模块、数据展示模块等的代码，开发者只需要在这些基础代码上进行个性化的定制和完善，从而大大加快了开发进度。',
      metric: '6个月 → 3.6个月',
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: '人力成本降低30%',
      description: '企业级应用中引入前端AI技术可以显著降低人力成本。传统的前端开发需要大量的开发人员来编写代码、进行测试等工作。而通过AI辅助开发，很多基础的编码工作可以由AI完成，从而减少了对初级开发人员的需求。',
      example: '例如，在一个企业的前端项目中，原本需要10名开发人员来完成开发工作，引入AI辅助后，可能只需要7名开发人员即可。因为AI可以承担大部分基础代码的编写和一些简单的测试工作。',
      details: '具体来说，AI可以自动生成重复的代码片段、进行简单的单元测试等，这些工作原本需要大量的人力来完成。通过AI的参与，企业可以减少人力投入，从而降低人力成本，预计可以降低30%左右。',
      metric: '10人团队 → 7人团队',
      icon: <Users className="w-6 h-6" />
    },
    {
      title: '产品迭代速度提升2倍',
      description: '在企业级应用中，产品迭代速度的提升对于企业的市场竞争力至关重要。借助前端AI技术，产品迭代速度可以大幅提升。',
      example: '例如，企业有一个在线商城的前端应用，以往进行一次功能迭代可能需要1个月的时间，包括需求讨论、开发、测试等环节。而引入AI辅助后，需求分析阶段AI可以快速理解新的功能需求并生成迭代方案，开发阶段AI能够快速修改和完善代码，测试阶段AI可以自动生成测试用例并进行测试。这样，产品迭代速度可以缩短到半个月，也就是提升了2倍。',
      case: '具体来说，当企业需要对商城的购物车功能进行迭代，增加新的优惠计算功能时，AI可以快速根据新的需求生成相关的代码修改方案，并自动进行测试，确保新功能的稳定运行，从而使产品迭代的速度大大加快。',
      metric: '1个月/次 → 0.5个月/次',
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

  const learningPath = [
    {
      phase: '先掌握传统前端基础',
      description: '学员首先需要扎实掌握传统前端的基础内容。包括HTML、CSS和JavaScript的基本语法和应用。',
      details: '例如，学员要熟练掌握HTML的标签使用，能够创建各种网页元素，如文本、图片、列表等；掌握CSS的样式设置，包括选择器的使用、盒模型的理解、布局方式（如浮动布局、flex布局、grid布局等）的应用；熟练掌握JavaScript的基本语法，如变量声明、函数定义、条件语句、循环语句等，以及DOM操作，能够通过JavaScript来动态操作网页的元素。',
      practice: '可以通过学习相关的前端基础教程、做一些基础的前端小项目来巩固传统前端基础。比如，学员可以自己搭建一个简单的个人博客网页，使用HTML来构建页面结构，用CSS来美化页面样式，用JavaScript来实现一些简单的交互功能，如点击按钮显示隐藏内容等。',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500'
    },
    {
      phase: '逐步学习AI工具使用',
      description: '在掌握传统前端基础之后，学员需要逐步学习AI工具在前端开发中的使用。首先，学员可以了解一些常见的前端AI开发工具，如一些支持AI代码生成的IDE插件。',
      example: '以VS Code为例，学员可以学习如何安装和配置支持AI代码生成的插件。然后，学员可以通过一些简单的案例来练习使用这些AI工具。比如，学员想要用AI工具生成一个简单的Vue组件，首先在VS Code中打开一个Vue项目，然后在对应的组件文件中，使用AI工具提供的功能，通过自然语言描述来让AI生成Vue组件的代码。',
      process: '具体步骤是，在VS Code中找到AI代码生成的相关功能入口，输入对Vue组件的需求描述，如"生成一个简单的用户信息展示组件，包含用户名和用户年龄的显示"，然后AI工具就会根据描述生成对应的Vue组件代码，学员可以在此基础上进行修改和完善。',
      icon: <Code className="w-6 h-6" />,
      color: 'from-blue-500 to-purple-500'
    },
    {
      phase: '培养需求分析和架构能力',
      description: '学员需要注重培养自己的需求分析和架构能力。在需求分析方面，学员可以通过参与实际的项目需求讨论来锻炼自己。在项目中，认真听取产品经理的需求描述，然后尝试用自己的语言进行总结和梳理，确保自己准确理解需求。',
      analysis: '同时，学员可以学习一些需求分析的方法和技巧，如使用用户故事地图等工具来梳理需求。在架构能力培养方面，学员可以学习前端架构的相关知识，了解不同类型前端项目的架构设计方式。比如，对于小型项目和大型项目的架构设计是不同的。',
      practice: '学员可以通过分析一些优秀的前端项目架构来学习，然后尝试自己设计简单项目的架构。例如，设计一个小型的前端任务管理应用的架构，考虑如何进行模块划分、状态管理等。',
      icon: <Target className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      phase: '持续关注AI技术演进',
      description: '由于AI技术处于快速发展的阶段，学员需要持续关注AI技术的演进。可以通过关注前端技术相关的博客、论坛、社交媒体账号等途径来获取最新的AI在前端领域的应用动态。',
      channels: '例如，关注一些知名的前端技术博客，如掘金、SegmentFault等，上面会有关于前端AI最新进展的文章分享。同时，学员还可以参加一些前端技术相关的线上研讨会或线下技术沙龙，与其他开发者交流关于AI在前端开发中的应用经验和最新技术动态，以便及时更新自己的知识体系，跟上前端开发未来趋势的步伐。',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-green-500 to-teal-500'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4 overflow-x-hidden">
      {/* 视差背景元素 */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-gradient-to-br from-tech-purple-500/10 to-tech-blue-500/10 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            top: '10%',
            left: '10%'
          }}
        />
        <div 
          className="absolute w-72 h-72 bg-gradient-to-br from-tech-cyan-500/10 to-tech-green-500/10 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
            top: '50%',
            right: '20%'
          }}
        />
        <div 
          className="absolute w-64 h-64 bg-gradient-to-br from-tech-orange-500/10 to-tech-red-500/10 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * 0.4}px)`,
            bottom: '20%',
            left: '30%'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 页面标题 - 增强视差效果 */}
        <div className="text-center mb-16">
          <div 
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl mb-6 shadow-2xl shadow-tech-blue-500/30 hover-lift animate-in"
            style={{
              transform: `translateY(${scrollY * -0.1}px) scale(${1 + scrollY * 0.0002})`,
              transition: 'transform 0.3s ease-out'
            }}
          >
            <Rocket className="w-12 h-12 text-white" />
          </div>
          
          <h1 
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent animate-in-up delay-100"
            style={{
              transform: `translateY(${scrollY * -0.05}px)`,
              opacity: Math.max(0.3, 1 - scrollY * 0.001)
            }}
          >
            前端开发的未来趋势
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-in-up delay-200">
            本模块聚焦前端开发未来趋势，会讲解AI如何深度融入前端。学生能学到借助AI实现代码智能生成，像快速生成基础页面结构；
            还能掌握利用AI优化界面交互，让前端开发更高效，明白未来前端与AI结合的应用方向，提升自身在前沿前端领域的能力。
          </p>
        </div>

        {/* 导航标签 - Sticky容器 */}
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
                <Rocket className="w-5 h-5 text-tech-purple-400" />
                <span className="text-sm text-gray-400 font-medium">第五章：未来趋势</span>
              </div>
            </>
          )}
          
          <div className={`${isSticky ? 'max-w-7xl mx-auto' : ''} flex justify-center relative`}>
            <div className={`bg-tech-dark-800/60 backdrop-blur-xl rounded-xl p-1 inline-flex space-x-1 ${isSticky ? 'shadow-2xl shadow-tech-blue-500/10 ring-1 ring-tech-blue-500/20' : ''}`}>
            {[
              { id: 'fusion', label: '技术融合方向', icon: <GitMerge className="w-4 h-4" /> },
              { id: 'evolution', label: '开发者能力进化', icon: <Brain className="w-4 h-4" /> },
              { id: 'enterprise', label: '企业级应用前景', icon: <TrendingUp className="w-4 h-4" /> },
              { id: 'learning', label: '学习路径建议', icon: <Target className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                  activeSection === tab.id
                    ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-tech-dark-700/50'
                }`}
              >
                {tab.icon}
                <span className={`${isSticky ? 'hidden md:inline' : ''}`}>{tab.label}</span>
              </button>
            ))}
            </div>
          </div>
        </div>
        
        {/* Sticky占位符 - 防止内容跳动 */}
        {isSticky && <div className="h-20"></div>}

        {/* 1、技术融合方向 */}
        {activeSection === 'fusion' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-in-up delay-400">
              <GitMerge className="w-8 h-8 mr-3 text-tech-purple-400" />
              1、技术融合方向
            </h2>
            
            {techFusionDirections.map((direction, index) => (
              <div key={index} className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 animate-in-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                <div className="flex items-start mb-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${direction.color} flex items-center justify-center text-white mr-4`}>
                    {direction.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      （{index + 1}）{direction.title}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{direction.description}</p>
                  </div>
                </div>

                {direction.example && (
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-blue-300 font-semibold">示例：</span>
                      {direction.example}
                    </p>
                  </div>
                )}

                {direction.process && (
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-purple-300 font-semibold">实现过程：</span>
                      {direction.process}
                    </p>
                  </div>
                )}

                {direction.designExample && (
                  <div className="space-y-4">
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                      <h4 className="text-tech-cyan-300 font-semibold mb-2">设计阶段：</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{direction.designExample}</p>
                    </div>
                    
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                      <h4 className="text-tech-green-300 font-semibold mb-2">开发阶段：</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{direction.developmentExample}</p>
                    </div>
                    
                    <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                      <h4 className="text-tech-orange-300 font-semibold mb-2">测试阶段：</h4>
                      <p className="text-gray-400 text-sm leading-relaxed">{direction.testExample}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 2、开发者能力进化 */}
        {activeSection === 'evolution' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-in-up delay-400">
              <Brain className="w-8 h-8 mr-3 text-tech-cyan-400" />
              2、开发者能力进化
            </h2>
            
            {developerEvolution.map((evolution, index) => (
              <div key={index} className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 animate-in-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                <div className="flex items-start mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-tech-purple-500 to-tech-pink-500 flex items-center justify-center text-white mr-4">
                    {evolution.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      （{index + 1}）{evolution.title}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{evolution.description}</p>
                  </div>
                </div>

                {evolution.example && (
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-blue-300 font-semibold">案例：</span>
                      {evolution.example}
                    </p>
                  </div>
                )}

                {evolution.optimization && (
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-green-300 font-semibold">优化能力：</span>
                      {evolution.optimization}
                    </p>
                  </div>
                )}

                {evolution.practice && (
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-purple-300 font-semibold">实践应用：</span>
                      {evolution.practice}
                    </p>
                  </div>
                )}

                {evolution.requirement && (
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-cyan-300 font-semibold">能力要求：</span>
                      {evolution.requirement}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 3、企业级应用前景 */}
        {activeSection === 'enterprise' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-in-up delay-400">
              <TrendingUp className="w-8 h-8 mr-3 text-tech-green-400" />
              3、企业级应用前景
            </h2>
            
            {enterpriseProspects.map((prospect, index) => (
              <div key={index} className="bg-gradient-to-br from-tech-dark-800/80 to-tech-dark-700/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 animate-in-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                <div className="flex items-start mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-tech-green-500 to-tech-teal-500 flex items-center justify-center text-white mr-4">
                    {prospect.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      （{index + 1}）{prospect.title}
                    </h3>
                    <p className="text-gray-300 mb-4 leading-relaxed">{prospect.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-blue-300 font-semibold">实例：</span>
                      {prospect.example}
                    </p>
                  </div>
                  
                  <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                    <p className="text-gray-400 leading-relaxed">
                      <span className="text-tech-purple-300 font-semibold">详细说明：</span>
                      {prospect.process || prospect.details || prospect.case}
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-tech-green-500/20 to-tech-teal-500/20 rounded-xl p-4 border border-tech-green-500/30 text-center">
                  <p className="text-tech-green-300 font-bold text-lg">{prospect.metric}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4、学习路径建议 */}
        {activeSection === 'learning' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-in-up delay-400">
              <Target className="w-8 h-8 mr-3 text-tech-orange-400" />
              4、学习路径建议
            </h2>
            
            <div className="grid gap-8">
              {learningPath.map((path, index) => (
                <div key={index} className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 animate-in-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                  <div className="flex items-start mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${path.color} flex items-center justify-center text-white mr-4 font-bold text-lg`}>
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-3">
                        （{index + 1}）{path.phase}
                      </h3>
                      <p className="text-gray-300 mb-4 leading-relaxed">{path.description}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {path.details && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400 leading-relaxed">
                          <span className="text-tech-blue-300 font-semibold">具体内容：</span>
                          {path.details}
                        </p>
                      </div>
                    )}

                    {path.practice && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400 leading-relaxed">
                          <span className="text-tech-green-300 font-semibold">实践建议：</span>
                          {path.practice}
                        </p>
                      </div>
                    )}

                    {path.example && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400 leading-relaxed">
                          <span className="text-tech-purple-300 font-semibold">学习示例：</span>
                          {path.example}
                        </p>
                      </div>
                    )}

                    {path.process && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400 leading-relaxed">
                          <span className="text-tech-cyan-300 font-semibold">操作步骤：</span>
                          {path.process}
                        </p>
                      </div>
                    )}

                    {path.analysis && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400 leading-relaxed">
                          <span className="text-tech-orange-300 font-semibold">分析能力：</span>
                          {path.analysis}
                        </p>
                      </div>
                    )}

                    {path.channels && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400 leading-relaxed">
                          <span className="text-tech-pink-300 font-semibold">学习渠道：</span>
                          {path.channels}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 课程导航 */}
        <div className="text-center mt-16">
          <div className="inline-block bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-1">
            <Link
              to="/course-summary"
              className="group flex items-center px-8 py-4 bg-gradient-to-r from-tech-orange-500 to-tech-red-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-tech-orange-500/30 transition-all duration-300"
            >
              <BookOpen className="w-6 h-6 mr-3 group-hover:animate-pulse" />
              <div className="text-left">
                <div className="text-lg font-bold">下一章节</div>
                <div className="text-sm opacity-90">课程内容总结</div>
              </div>
              <ArrowRight className="w-6 h-6 ml-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutureTrendsPage;