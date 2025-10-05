import React, { useState, useEffect } from 'react';
import { Code, Layout, Layers, Package, FileText, Settings, TestTube, Rocket, AlertCircle, Copy, RefreshCw, Bug, Shield, ChevronRight, Sparkles, Zap, Database, Bot, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TraditionalFrontendPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('html');
  const [activeFramework, setActiveFramework] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [expandedLimitation, setExpandedLimitation] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const techArchitecture = [
    {
      id: 'html',
      title: 'HTML',
      icon: <FileText className="w-6 h-6" />,
      description: 'HTML（超文本标记语言）是网页的根基，它像一份标注了承重墙、门窗位置的房屋基础框架图，使用诸如`<h1>`、`<p>`、`<img>`这样的标签来定义网页中的标题、段落、图片等核心内容及其层级结构，告诉浏览器"这里有什么"以及"它们大致如何组织"，从而搭建起页面的基本骨架。',
      example: `<div class="product-card">
  <img src="product-img.jpg" alt="商品">
  <h3 class="product-name">商品名称</h3>
  <p class="product-price">价格：¥99</p>
  <button class="detail-btn">查看详情</button>
</div>`,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'css',
      title: 'CSS',
      icon: <Layout className="w-6 h-6" />,
      description: 'CSS是为网页添加视觉表现和布局规则的语言，它如同房屋的装修方案，基于HTML搭建的结构骨架（墙、门窗位置），精确指定每个元素的颜色、字体、大小、间距以及在页面上的精确位置，从而将基础框架转化为具有特定风格和美观布局的最终视觉界面。',
      example: `.button {
  width: 120px;
  height: 40px;
  background-color: blue;
  box-shadow: 6px 3px 3px rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: darkblue;
}`,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'javascript',
      title: 'JavaScript',
      icon: <Code className="w-6 h-6" />,
      description: 'JavaScript 是一种在浏览器中运行的脚本语言，它赋予静态网页交互性和动态功能，主要通过操作页面中的 DOM 元素（如按钮、文本框、图片等）来实现各种实时响应效果，如同在房屋的智能控制系统中编写指令，让门窗能自动开关、灯光可调明暗，使整个空间能根据用户行为做出动态改变。',
      example: `// 表单验证示例
function validateForm() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  if (username === '') {
    alert('用户名不能为空');
    return false;
  }
  
  if (password.length < 8) {
    alert('密码长度至少为8位');
    return false;
  }
  
  return true;
}`,
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const frameworks = [
    {
      name: 'React框架',
      description: 'React 是一个用于高效构建用户界面的 JavaScript 库（框架），它采用组件化思想，将 UI 拆分成独立、可复用的"积木块"（组件），并通过虚拟 DOM 技术智能计算出需要更新的最小部分，如同一个专业的施工团队，将复杂的建筑（网页）分解为标准化模块（如预制墙体、门窗单元），在蓝图（虚拟 DOM）上预先规划好改动方案，再精准高效地更新实际建筑（真实 DOM），从而大幅提升复杂动态界面的开发效率和渲染性能。',
      features: ['组件化开发', '虚拟DOM', '单向数据流', '生态系统丰富'],
      icon: <Package className="w-8 h-8" />,
      color: 'from-blue-400 to-blue-600'
    },
    {
      name: 'Vue框架',
      description: 'Vue 是一款更易上手的渐进式 JavaScript 框架，其核心是响应式数据绑定——当数据改变时，视图会自动更新，如同一个智能房屋系统能根据环境参数（数据）自动调节灯光和温度（页面显示）。这种设计让初学者能通过简单学习快速搭建项目，尤其适合中小型项目；同时，其渐进式特点意味着你可以像按需升级房屋功能一样，根据项目需求灵活引入 Vue 的能力，从简单的视图渲染逐步扩展到构建复杂的单页应用。',
      features: ['渐进式框架', '响应式数据', '模板语法简单', '学习曲线平缓'],
      icon: <Layers className="w-8 h-8" />,
      color: 'from-green-400 to-green-600'
    },
    {
      name: 'Angular框架',
      description: 'Angular 是一个功能完备的 MVC 框架（清晰分离模型、视图、控制器逻辑），专为构建大型企业级应用设计，它如同一个大型现代化建筑的集成化工程系统，不仅提供坚固的钢筋混凝土结构（框架本身），还通过依赖注入机制（像预设的标准化管线接口）清晰管理组件间依赖，使复杂业务逻辑和大规模代码结构井然有序；这套系统虽然需要理解更多设计原理（如使用 Angular CLI 命令行工具创建组件、在 TypeScript 中编写逻辑、独立的 HTML 模板和 CSS 样式文件），学习门槛相对较高，但其强大功能特别适合企业级应用。',
      features: ['完整MVC架构', '依赖注入', 'TypeScript支持', '企业级特性'],
      icon: <Shield className="w-8 h-8" />,
      color: 'from-red-400 to-red-600'
    }
  ];

  const workflowSteps = [
    {
      step: 1,
      title: '需求分析',
      description: '这一步需要前端工程师与产品经理、设计师等进行沟通，明确用户的需求。例如开发用户注册页面时，要明确用户注册需要填写用户名、密码、邮箱等字段，以及这些字段需要满足的格式要求等。',
      icon: <Settings className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20'
    },
    {
      step: 2,
      title: 'UI设计',
      description: '设计师依据需求设计出页面的原型和视觉效果。比如用户注册页面的整体布局是怎样的，颜色搭配采用什么风格，各个元素的大小和位置如何安排等。',
      icon: <Layout className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20'
    },
    {
      step: 3,
      title: '手动编码',
      description: '前端工程师根据UI设计进行代码编写，包含HTML结构的搭建、CSS样式的设置和JavaScript交互逻辑的实现。然后用CSS设置表单的样式，让输入框有合适的宽度、边框等，再用JavaScript编写表单验证代码，像判断用户名是否为空、密码是否符合格式等。',
      icon: <Code className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-green-500/20 to-teal-500/20'
    },
    {
      step: 4,
      title: '测试调试',
      description: '对编写好的代码进行测试，检查是否存在错误。比如测试表单验证是否有效，页面在不同浏览器上的显示是否正常等。若发现问题，需要进行调试，定位问题并解决。',
      icon: <TestTube className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-orange-500/20 to-red-500/20'
    },
    {
      step: 5,
      title: '部署上线',
      description: '将开发好的前端代码部署到服务器上，使用户能够访问到。',
      icon: <Rocket className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20'
    }
  ];

  const limitations = [
    {
      title: '重复编码问题',
      description: '在传统前端开发中，常常会碰到重复编码的问题。例如在电商网站中，多个商品卡片组件看起来相似，但需要重复开发。',
      example: '每个商品卡片都要编写HTML结构来展示商品的图片、名称、价格等信息，还要编写CSS样式让卡片美观，以及可能的JavaScript代码来实现点击商品查看详情等功能。假如有10个不同的商品，而它们的卡片结构相似，那就需要重复编写10次类似的代码，这不仅耗费时间，还增加了代码维护的难度。',
      code: `<div class="product-card">
  <img src="product-img.jpg" alt="商品">
  <h3 class="product-name">商品名称</h3>
  <p class="product-price">价格：¥99</p>
  <button class="detail-btn">查看详情</button>
</div>`,
      icon: <Copy className="w-6 h-6" />,
      impact: '每次有新商品加入都需复制粘贴并修改内容'
    },
    {
      title: '多端适配挑战',
      description: '随着移动设备的普及，前端开发面临多端适配的挑战。同一网站需要在手机、平板和电脑上都有良好的显示效果。',
      example: '不同设备的屏幕尺寸、分辨率等各不相同，这就要求前端工程师为不同设备编写适配代码。例如在手机上，页面可能需要响应式布局，让元素能根据屏幕大小自动调整位置和大小；在平板上又需要另一种适配方式。',
      details: '以电商网站为例，在电脑上商品展示可能是多列排列，而在手机上可能要变成单列排列，这就需要使用媒体查询等CSS技术来实现不同设备下的适配，同时还要考虑不同设备上JavaScript的兼容性等问题，增加了开发的复杂度。',
      icon: <RefreshCw className="w-6 h-6" />,
      impact: '需要为不同设备编写多套适配代码'
    },
    {
      title: '调试效率低下',
      description: '传统前端开发中，调试效率往往比较低。比如定位元素错位问题，可能要花费30分钟以上的时间。',
      example: '当页面出现元素错位时，需要通过查看CSS样式来找出问题所在。可能是某个元素的margin、padding设置不正确，或者是定位属性使用不当等。',
      details: '调试者需要一步步检查CSS代码，查看各个元素的样式，然后进行调整和测试，反复多次才能找到正确的设置，导致调试效率低下。例如，页面中某个按钮位置不对，调试者要打开浏览器的开发者工具，找到对应的元素，查看其CSS样式，然后修改样式并刷新页面查看效果，如此反复才能解决问题。',
      icon: <Bug className="w-6 h-6" />,
      impact: '每个问题平均需要50分钟调试时间'
    },
    {
      title: '创新瓶颈',
      description: '传统前端开发中开发时间大多消耗在基础功能实现上，基础功能开发（如表单验证、响应式布局）累计占用项目40%+时间，从而导致创新瓶颈。',
      example: '前端工程师大部分时间都在编写登录表单的HTML结构、样式和验证逻辑等基础功能，而没有太多时间去进行创新的功能开发或者用户体验的优化。',
      details: '例如，一个普通的登录表单，要实现用户名和密码的输入、提交验证等基本功能，这些功能的实现可能就花费了大量时间，使得开发人员没有足够精力去思考如何让登录界面更具个性化、如何引入新的交互方式等创新点，限制了前端项目的创新性和独特性。',
      icon: <AlertCircle className="w-6 h-6" />,
      impact: '基础功能占用40%+开发时间'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl mb-6 shadow-2xl shadow-tech-blue-500/30 hover-lift animate-in">
            <Code className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent animate-in-up delay-100">
            传统前端开发范式解析
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-in-up delay-200">
            本模块聚焦传统前端开发范式，讲解HTML构建网页结构、CSS设计页面样式、JavaScript实现交互功能等基础内容。
            学生将学会用HTML搭建页面框架，用CSS美化页面外观，用JavaScript实现简单动态交互，
            掌握传统前端开发的基本技能，为深入学习AI大前端筑牢根基。
          </p>
        </div>

        {/* 1、基础技术架构 - 增强标签页设计 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-in-up delay-300">
            <Layers className="w-8 h-8 mr-3 text-tech-purple-400" />
            1、基础技术架构
          </h2>

          {/* 3D Tab Navigation */}
          <div className="flex space-x-4 mb-8 animate-in-up delay-400">
            {techArchitecture.map((tech, index) => (
              <button
                key={tech.id}
                onClick={() => setActiveTab(tech.id)}
                className={`relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform-gpu ${
                  activeTab === tech.id
                    ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white shadow-lg scale-105 -translate-y-1'
                    : 'bg-tech-dark-800/60 text-gray-400 hover:text-white border border-tech-dark-600/30 hover:scale-105'
                }`}
                style={{
                  transform: activeTab === tech.id ? 'rotateX(-5deg) translateZ(10px)' : '',
                  transformStyle: 'preserve-3d',
                  animation: isVisible ? `fadeIn 0.5s ease-out ${index * 0.1}s both` : ''
                }}
              >
                <span className="relative z-10 flex items-center">
                  {tech.icon}
                  <span className="ml-2">{tech.title}</span>
                </span>
                {activeTab === tech.id && (
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 opacity-20 blur-xl" />
                )}
              </button>
            ))}
          </div>

          {/* Enhanced Tab Content */}
          <div className="relative">
            {techArchitecture.map((tech, index) => (
              <div
                key={tech.id}
                className={`${activeTab === tech.id ? 'block' : 'hidden'} transition-all duration-500`}
                style={{
                  animation: activeTab === tech.id ? 'slideInUp 0.5s ease-out' : ''
                }}
              >
                <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 relative overflow-hidden">
                  {/* 背景装饰 */}
                  <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${tech.color} opacity-5 rounded-full blur-3xl`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start mb-6">
                      <div className="relative">
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-white shadow-lg`}>
                          {tech.icon}
                        </div>
                        <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${tech.color} blur-xl opacity-50`} />
                      </div>
                      <div className="ml-6">
                        <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                          <span className="text-tech-cyan-300 mr-2">（{index + 1}）</span>
                          {tech.title}
                        </h3>
                        <p className="text-gray-300 leading-relaxed">{tech.description}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-tech-dark-900/60 rounded-xl p-6 border border-tech-dark-600/30 group hover:border-tech-blue-500/50 transition-all">
                        <h4 className="text-lg font-semibold text-tech-cyan-300 mb-4 flex items-center">
                          <Code className="w-5 h-5 mr-2" />
                          代码示例
                        </h4>
                        <pre className="text-gray-400 text-sm overflow-x-auto">
                          <code>{tech.example}</code>
                        </pre>
                      </div>
                      
                      <div className="bg-tech-dark-900/60 rounded-xl p-6 border border-tech-dark-600/30">
                        <h4 className="text-lg font-semibold text-tech-purple-300 mb-4 flex items-center">
                          <Sparkles className="w-5 h-5 mr-2" />
                          核心特性
                        </h4>
                        <ul className="space-y-2">
                          {tech.id === 'html' && ['结构化标记', '语义化元素', '表单控件', '多媒体支持'].map((item, i) => (
                            <li key={i} className="flex items-center text-gray-400">
                              <ChevronRight className="w-4 h-4 mr-2 text-tech-blue-400" />
                              {item}
                            </li>
                          ))}
                          {tech.id === 'css' && ['样式控制', '响应式布局', '动画效果', '视觉设计'].map((item, i) => (
                            <li key={i} className="flex items-center text-gray-400">
                              <ChevronRight className="w-4 h-4 mr-2 text-tech-blue-400" />
                              {item}
                            </li>
                          ))}
                          {tech.id === 'javascript' && ['DOM操作', '事件处理', '异步编程', 'API交互'].map((item, i) => (
                            <li key={i} className="flex items-center text-gray-400">
                              <ChevronRight className="w-4 h-4 mr-2 text-tech-blue-400" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2、主流框架模式 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <Package className="w-8 h-8 mr-3 text-tech-cyan-400" />
            2、主流框架模式
          </h2>

          <div className="grid gap-8">
            {frameworks.map((framework, index) => (
              <div key={index} className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 hover:border-tech-blue-500/50 transition-all duration-300">
                <div className="flex items-start">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${framework.color} flex items-center justify-center text-white mr-6`}>
                    {framework.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      （{index + 1}）{framework.name}
                    </h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">{framework.description}</p>
                    
                    <div className="grid md:grid-cols-2 gap-3">
                      {framework.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className="w-2 h-2 bg-tech-green-400 rounded-full mr-3" />
                          <span className="text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3、传统开发工作流程 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <Settings className="w-8 h-8 mr-3 text-tech-purple-400" />
            3、传统开发工作流程
          </h2>

          <div className="space-y-6">
            {workflowSteps.map((step) => (
              <div key={step.step} className={`${step.color} backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-6 hover:border-tech-blue-500/50 transition-all duration-300`}>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-tech-dark-900/60 rounded-xl flex items-center justify-center text-tech-cyan-300 mr-4 flex-shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      （{step.step}）{step.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4、核心局限性 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <AlertCircle className="w-8 h-8 mr-3 text-tech-orange-400" />
            4、核心局限性
          </h2>

          <div className="grid gap-8">
            {limitations.map((limitation, index) => (
              <div key={index} className="bg-gradient-to-r from-tech-dark-800/80 to-tech-dark-700/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-tech-orange-500/20 to-tech-red-500/20 rounded-xl flex items-center justify-center text-tech-orange-400 mr-4">
                    {limitation.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3">
                      （{index + 1}）{limitation.title}
                    </h3>
                    <p className="text-gray-300 mb-4">{limitation.description}</p>
                  </div>
                </div>

                <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                  <p className="text-gray-400 mb-3">
                    <span className="text-tech-blue-300 font-semibold">案例：</span>
                    {limitation.example}
                  </p>
                  {limitation.details && (
                    <p className="text-gray-400 text-sm">{limitation.details}</p>
                  )}
                </div>

                {limitation.code && (
                  <div className="bg-tech-dark-900/60 rounded-xl p-4 mb-4 border border-tech-dark-600/30">
                    <pre className="text-gray-500 text-sm overflow-x-auto">
                      <code>{limitation.code}</code>
                    </pre>
                  </div>
                )}

                <div className="flex items-center text-tech-red-300">
                  <AlertCircle className="w-5 h-5 mr-2" />
                  <span className="text-sm font-semibold">{limitation.impact}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 课程导航 */}
        <div className="text-center">
          <div className="inline-block bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-1">
            <Link
              to="/course/ai-assisted"
              className="group flex items-center px-8 py-4 bg-gradient-to-r from-tech-purple-500 to-tech-pink-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-tech-purple-500/30 transition-all duration-300"
            >
              <Bot className="w-6 h-6 mr-3" />
              <div className="text-left">
                <div className="text-lg font-bold">下一章节</div>
                <div className="text-sm opacity-90">AI辅助开发范式</div>
              </div>
              <ArrowRight className="w-6 h-6 ml-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraditionalFrontendPage;