import React, { useState, useEffect } from 'react';
import { Bot, Sparkles, Code, FileCode, Bug, TestTube, Globe, Brain, Zap, Package, Settings, ArrowRight, CheckCircle, GitBranch, Cloud, ChevronDown, Activity, Workflow, Layout, Monitor, Cpu, Shield, ChevronRight, Layers, TrendingUp, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

const AIAssistedPage: React.FC = () => {
  const [expandedCapability, setExpandedCapability] = useState<number | null>(0);
  const [activeFlow, setActiveFlow] = useState(0);
  const [selectedTool, setSelectedTool] = useState(0);
  const [hoveredScenario, setHoveredScenario] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFlow((prev) => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const coreCapabilities = [
    {
      title: '智能代码生成',
      description: '智能代码生成是利用人工智能技术将自然语言描述转化为实际代码的能力。',
      example: '以输入"创建带阴影的蓝色按钮"为例，技术层面上，AI需要解析自然语言中的颜色（蓝色）、尺寸（虽未明确具体尺寸，但可根据常规按钮设定合理尺寸）、效果（阴影）等关键信息。',
      operation: '操作时，学员可使用如CodeWhisperer这类支持自然语言转代码的工具，在工具的输入框中输入"创建一个宽度为120px，高度为40px，背景颜色为蓝色，且有3px模糊半径、6px偏移量阴影的按钮"这样的自然语言描述',
      code: `.button {
  width: 120px;
  height: 40px;
  background-color: blue;
  box-shadow: 6px 3px 3px rgba(0, 0, 0, 0.2);
}`,
      practice: '在实践中，当学员开发自定义UI组件时，可借助此功能快速搭建基础样式，节省手动编写CSS的时间。',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: '设计稿转代码',
      description: '设计稿转代码是指AI能够将设计文件精准转换为前端代码。',
      example: '以Figma设计稿生成React组件为例，首先学员需确保Figma设计稿中元素的图层、样式等信息完整。技术要点在于AI要精准识别Figma设计稿里的图标、文字、形状等元素的样式与布局信息。',
      operation: '操作步骤为：学员将Figma设计稿导出为可识别的格式，然后使用像Zeplin + AI插件这类工具，工具会分析Figma文件中的各项信息，进而生成对应的React组件代码。',
      code: `import React from 'react';
import styles from './FigmaButton.module.css';

const FigmaButton = () => {
  return (
    <button className={styles.button}>
      点击交互
    </button>
  );
};

export default FigmaButton;`,
      cssCode: `/* FigmaButton.module.css */
.button {
  border-radius: 8px;
  font-size: 16px;
  color: #ffffff;
  background-color: #009688;
  padding: 8px 16px;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: #00796b;
}`,
      practice: '学员可快速依据设计稿得到可使用的React组件，提升开发效率。',
      icon: <FileCode className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: '智能错误修复',
      description: '智能错误修复能自动识别代码中的问题并提供修复建议。',
      example: '例如定位布局错位原因并提供CSS修复建议，当页面出现布局错位时，智能工具会剖析代码中的CSS样式和HTML结构。',
      operation: '技术上，AI需精准分析布局相关的CSS属性，如定位属性（position）、盒模型属性（width、height、margin、padding等）。',
      practice: '操作时，学员可使用带有智能调试功能的WebStorm等IDE，当页面布局异常时，IDE会检测出问题，比如某个子元素因父元素的overflow: hidden属性导致内容被隐藏，智能工具会提示："检查父元素的overflow属性，将其改为visible可解决内容被隐藏的布局错位问题"',
      solution: '学员据此修改CSS代码，将父元素的overflow: hidden改为overflow: visible，就能解决布局错位问题。',
      icon: <Bug className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500'
    },
    {
      title: '自动化测试生成',
      description: '自动化测试生成是AI自动创建测试用例的能力。',
      example: '以给表单组件生成边界值测试为例，表单组件的输入框有不同的输入类型和边界值范围。',
      operation: '技术要点在于AI要分析表单组件的输入类型和可能的边界值范围。操作方法是学员使用支持自动化测试生成的工具。',
      testCase: '以一个密码输入框为例，该密码输入框要求长度在8 - 20个字符之间。AI会生成测试用例，测试当输入7个字符、20个字符、21个字符时的情况',
      code: `describe('Form Component Test', () => {
  it('should validate password length - less than minimum', () => {
    const password = 'abcdefg';
    expect(password.length).toBeLessThan(8);
  });
  
  it('should validate password length - within range', () => {
    const password = 'abcdefghij';
    expect(password.length).toBeGreaterThanOrEqual(8);
    expect(password.length).toBeLessThanOrEqual(20);
  });
  
  it('should validate password length - more than maximum', () => {
    const password = 'abcdefghijklmnopqrstu';
    expect(password.length).toBeGreaterThan(20);
  });
});`,
      practice: '通过这类自动化测试用例，学员可确保表单组件在边界值情况下的正确性，提升代码质量。',
      icon: <TestTube className="w-6 h-6" />,
      color: 'from-green-500 to-teal-500'
    }
  ];

  const aiTools = [
    {
      category: 'Agent智能开发工具',
      name: 'Cursor',
      description: '常见的Agent智能开发工具如Cursor，是一个AI驱动的智能开发工具。其Agent模式能够自动化完成复杂的开发任务，包括代码库探索、任务规划、多文件编辑和终端命令执行等。在开发过程中，它能主动与用户进行多轮对话，准确理解需求并将其分解为具体步骤，然后逐一执行。此外，它还能根据项目上下文自动优化代码、生成文件、建议安装包、管理依赖项等，大大提升了开发效率。在很多常见场景下，你只需给出一个简单的指令，它就能独立完成一系列复杂操作，就像一个智能的开发助手，让你可以更高效地开发复杂项目。',
      icon: <Brain className="w-8 h-8" />,
      features: ['代码库探索', '任务规划', '多文件编辑', '终端命令执行'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      category: '代码助手工具',
      name: 'GitHub Copilot',
      description: 'GitHub Copilot是广为人知的代码助手工具。GitHub Copilot能依据学员已有的代码上下文和自然语言注释生成代码。技术要点在于它基于大量的开源代码库进行训练，可理解代码的上下文和语义。',
      operation: '操作方式是学员在使用Visual Studio Code等支持GitHub Copilot的编辑器中，当编写代码时，只要输入相关的自然语言提示或者代码上下文，GitHub Copilot就会自动补全代码。',
      example: '例如学员想要编写一个发送POST请求提交数据的JavaScript代码，输入// 发送POST请求提交用户信息这样的注释',
      code: `fetch('https://example.com/api/user', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ 
    username: 'example', 
    password: '123456' 
  })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));`,
      icon: <Code className="w-8 h-8" />,
      features: ['代码补全', '上下文理解', '多语言支持', '自然语言转代码'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: '低代码平台',
      name: '飞书低代码平台',
      description: '飞书的低代码平台为非专业开发人员提供了一个无需复杂编程技能即可快速构建和部署应用的环境，具有极高的灵活性和扩展性。凭借可视化开发界面，用户通过简单的拖拽、配置操作，就能搭建出满足特定业务需求的应用程序。丰富的组件库和模板资源，涵盖了各种常见业务场景，进一步降低了开发门槛，使企业能够高效地定制个性化应用，满足多样化的业务需求。同时，该平台支持与飞书其他办公套件的深度集成，实现数据互通和流程协同，提升企业整体运营效率。',
      icon: <Layout className="w-8 h-8" />,
      features: ['可视化开发', '拖拽配置', '组件库丰富', '深度集成'],
      color: 'from-green-500 to-teal-500'
    },
    {
      category: '设计转代码工具',
      name: 'Figma2Code',
      description: 'Figma到代码的转换工具Figma2Code能够快速将Figma设计稿转换为前端代码。技术要点在于它能精确识别Figma设计稿中的各种图形、颜色、字体等信息，并转化为对应的HTML、CSS和JavaScript代码。',
      operation: '操作步骤为学员将Figma设计稿导出为支持的格式，然后上传到Figma2Code工具中，工具会自动分析设计稿并生成代码。例如学员在Figma中有一个包含复杂布局和多样式元素的页面设计，Figma2Code可快速生成对应的前端代码，学员可在此基础上进行进一步优化和功能添加。',
      icon: <FileCode className="w-8 h-8" />,
      features: ['精确识别', '布局转换', '样式还原', '代码优化'],
      color: 'from-orange-500 to-red-500'
    },
    {
      category: '智能调试工具',
      name: 'MCP Browser Tools',
      description: 'MCP Browser Tools 是一款功能强大的智能调试工具，它集成了多种实用功能，能助力开发者高效地排查和解决前端问题。它具备智能的元素检测与调试能力，可快速定位页面上的元素，查看其属性、样式以及关联的事件监听器等信息，为开发者提供详细的元素状态分析，方便精准调试。同时，它还能对网页的性能进行全面监测，包括页面加载时间、资源加载情况、渲染性能等关键指标，以直观的图表和数据呈现出来，帮助开发者迅速发现性能瓶颈并加以优化。此外，它还支持网络请求的监控与分析，能够实时捕获和展示所有的网络请求，包括请求方法、响应状态、请求头、响应体等详细信息，便于开发者排查网络相关的问题，如接口异常、数据加载失败等。',
      icon: <Bug className="w-8 h-8" />,
      features: ['元素检测', '性能监测', '网络分析', '实时调试'],
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  const developmentFlow = [
    {
      step: 1,
      title: '需求描述',
      description: '首先学员要清晰准确地描述前端开发的需求。这是整个AI辅助开发流程的起始点，开发者需明确所开发前端应用的功能、界面样式、交互需求等。',
      example: '例如学员想要开发一个在线教育的前端页面，需描述清楚课程列表的展示方式、课程详情页的布局、用户登录注册的流程等需求内容。只有需求描述足够清晰，后续AI生成的代码才能更贴合实际要求。',
      icon: <Settings className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-purple-500/20 to-pink-500/20'
    },
    {
      step: 2,
      title: 'AI生成基础代码',
      description: '学员完成需求描述后，AI工具会依据需求生成基础代码。',
      example: '比如根据学员描述的在线教育页面的课程列表需求，AI可能会生成包含基本课程展示结构的HTML代码和简单样式的CSS代码，以及初步的JavaScript代码来实现课程数据的基本展示逻辑。技术要点在于AI要精准理解学员的需求描述，并生成符合基本功能要求的代码。',
      icon: <Bot className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20'
    },
    {
      step: 3,
      title: '开发者优化关键逻辑',
      description: '尽管AI生成了基础代码，但学员作为开发者需对关键逻辑进行优化。',
      example: '例如在课程列表的代码中，AI生成的可能只是简单的列表展示，学员需优化课程数据的获取方式，使其能从真实的后端接口获取数据，而非静态数据。操作方法是学员需根据实际的后端接口情况，修改JavaScript代码中的数据获取部分，将静态数据替换为通过fetch API从后端获取的数据。',
      icon: <Code className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-green-500/20 to-teal-500/20'
    },
    {
      step: 4,
      title: 'AI自动化测试',
      description: '在开发者优化关键逻辑之后，AI会依据优化后的代码生成自动化测试用例。',
      example: '比如针对优化后的课程列表代码，AI会生成测试用例来测试课程数据的正确获取、课程展示的正确性等。学员可运行这些测试用例来验证代码的正确性，若发现测试不通过的情况，便可进一步排查和修复代码中的问题。',
      icon: <TestTube className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-orange-500/20 to-red-500/20'
    },
    {
      step: 5,
      title: '部署上线',
      description: '最后一步是将优化好并经过测试的前端应用部署上线。',
      example: '学员需将代码部署到合适的服务器或者 hosting 平台上，确保用户能够访问到前端应用。在部署过程中，可能还需进行一些配置，如域名的绑定、服务器环境的设置等，以保证前端应用能正常运行在生产环境中。',
      icon: <Cloud className="w-6 h-6" />,
      color: 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20'
    }
  ];

  const applicationScenarios = [
    {
      title: '快速原型开发',
      description: '快速原型开发是AI辅助前端开发常见的应用场景。',
      example: '例如想要快速搭建一个电商平台的原型。首先可以用自然语言描述电商平台的大致结构，如"一个电商平台，包含首页、商品分类页、商品详情页、购物车页，首页有轮播图、热门商品推荐等内容"。',
      process: '然后利用AI辅助开发工具，AI会快速生成这几个页面的基础代码框架。然后可在此基础上进行界面样式的调整和细节功能的添加，很快就能得到一个完整的电商平台原型，极大缩短了从需求到初步原型的时间。',
      icon: <Zap className="w-6 h-6" />,
      benefit: '缩短原型开发时间70%'
    },
    {
      title: '多端适配自动化',
      description: '多端适配自动化是AI辅助前端开发的重要应用场景。',
      example: '如今前端应用需适配手机、平板、电脑等多种设备，传统开发中需大量手动适配工作。而利用AI辅助开发，如一些低代码平台或者智能适配工具，能够自动分析不同设备的屏幕尺寸、分辨率等信息，并生成适配不同设备的代码。',
      process: '例如开发一个响应式的前端应用，想要适配手机和电脑端。AI工具可根据预先设定的适配规则，自动调整页面元素的布局、尺寸等，确保在不同设备上都能有良好的展示效果。比如在手机端将某些侧边栏隐藏，以适应较小的屏幕，而在电脑端显示完整的侧边栏，AI能根据设备的检测结果自动生成相应的CSS代码来实现这种多端适配。',
      icon: <Globe className="w-6 h-6" />,
      benefit: '减少适配工作量80%'
    },
    {
      title: '旧代码重构',
      description: '对于已有的前端代码进行重构时，AI能发挥重要作用。',
      example: '比如接手一个老旧的前端项目，代码结构混乱，可维护性差。AI可分析旧代码的结构和逻辑，生成重构建议。例如AI可能会指出某些重复的代码块，建议将其提取为公共函数，或者指出某些过时的技术使用情况，建议进行升级。',
      process: '然后可根据AI的建议逐步对旧代码进行重构，提升代码的质量和可维护性。比如旧代码中大量使用了jQuery的过时方法，AI会提示将其替换为现代的JavaScript API或者更合适的前端框架的方法，按照提示进行修改，就能使旧代码更符合现代前端开发的规范。',
      icon: <GitBranch className="w-6 h-6" />,
      benefit: '提升代码质量60%'
    },
    {
      title: '国际化支持',
      description: '在实现国际化支持方面，AI辅助开发有很大帮助。',
      example: '如果想要让前端应用支持多种语言，AI可根据需求生成国际化相关的代码结构。比如生成多语言的资源文件管理代码，能方便地切换不同语言的文本内容。',
      process: '技术要点在于AI要理解不同语言的文本替换逻辑。操作方法是描述需要支持的语言种类，AI会生成对应的代码，只需将不同语言的文本内容填充到相应的资源文件中即可。例如想要让应用支持中文和英文，AI会生成一个国际化的配置文件，其中包含中文和英文的文本对应关系，在开发过程中，只需根据用户选择的语言，从配置文件中获取对应的文本并展示在界面上，实现国际化的支持。',
      icon: <Globe className="w-6 h-6" />,
      benefit: '加速国际化开发90%'
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl mb-6 shadow-2xl shadow-tech-blue-500/30 hover-lift animate-in">
            <Bot className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-tech-blue-400 via-tech-purple-400 to-tech-cyan-400 bg-clip-text text-transparent animate-in-up delay-100">
            AI辅助前端开发范式
          </h1>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-in-up delay-200">
            本模块聚焦AI辅助前端开发，学生将学到借助AI快速生成前端代码，比如依据需求自动编写HTML结构与CSS样式，
            还能利用AI优化界面交互效果，掌握AI在前端布局、组件生成等方面的应用，提升前端开发效率，
            掌握AI生成代码及优化调试方法，实现人机协作的高效开发。
          </p>
        </div>

        {/* 1、AI辅助开发的核心能力 - 手风琴式展开布局 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center animate-in-up delay-300">
            <Sparkles className="w-8 h-8 mr-3 text-tech-purple-400" />
            1、AI辅助开发的核心能力
          </h2>

          <div className="space-y-4 animate-in-up delay-400">
            {coreCapabilities.map((capability, index) => (
              <div 
                key={index} 
                className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl overflow-hidden transition-all duration-300 animate-in-up"
                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
              >
                {/* 可点击的标题部分 */}
                <button
                  onClick={() => setExpandedCapability(expandedCapability === index ? null : index)}
                  className="w-full p-6 flex items-start hover:bg-tech-dark-700/30 transition-colors"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${capability.color} flex items-center justify-center text-white mr-4 flex-shrink-0`}>
                    {capability.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-xl font-bold text-white mb-2 flex items-center">
                      <span className="text-tech-cyan-300 mr-2">（{index + 1}）</span>
                      {capability.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">{capability.description}</p>
                  </div>
                  <ChevronDown 
                    className={`w-6 h-6 text-tech-purple-400 transition-transform duration-300 ${
                      expandedCapability === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* 展开的内容部分 */}
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    expandedCapability === index ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400">
                          <span className="text-tech-blue-300 font-semibold flex items-center mb-2">
                            <Activity className="w-4 h-4 mr-2" />
                            示例
                          </span>
                          {capability.example}
                        </p>
                      </div>

                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400">
                          <span className="text-tech-cyan-300 font-semibold flex items-center mb-2">
                            <Settings className="w-4 h-4 mr-2" />
                            操作方法
                          </span>
                          {capability.operation}
                        </p>
                      </div>
                    </div>

                    {capability.code && (
                      <div className="bg-tech-dark-900/60 rounded-xl p-4 border border-tech-dark-600/30">
                        <h4 className="text-tech-purple-300 font-semibold mb-3 flex items-center">
                          <Code className="w-4 h-4 mr-2" />
                          生成的代码
                        </h4>
                        <pre className="text-gray-400 text-sm overflow-x-auto bg-tech-dark-950/50 p-3 rounded-lg">
                          <code>{capability.code}</code>
                        </pre>
                      </div>
                    )}

                    {capability.cssCode && (
                      <div className="bg-tech-dark-900/60 rounded-xl p-4 border border-tech-dark-600/30">
                        <h4 className="text-tech-purple-300 font-semibold mb-3 flex items-center">
                          <FileCode className="w-4 h-4 mr-2" />
                          CSS模块文件
                        </h4>
                        <pre className="text-gray-400 text-sm overflow-x-auto bg-tech-dark-950/50 p-3 rounded-lg">
                          <code>{capability.cssCode}</code>
                        </pre>
                      </div>
                    )}

                    {capability.testCase && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400">
                          <span className="text-tech-green-300 font-semibold">测试场景：</span>
                          {capability.testCase}
                        </p>
                      </div>
                    )}

                    {capability.solution && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-4 border border-tech-dark-600/30">
                        <p className="text-gray-400">
                          <span className="text-tech-orange-300 font-semibold">解决方案：</span>
                          {capability.solution}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center text-tech-green-300 bg-tech-green-500/10 rounded-lg px-4 py-2">
                      <CheckCircle className="w-5 h-5 mr-2" />
                      <span className="text-sm font-semibold">{capability.practice}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2、常见AI开发工具 - 卡片轮播与3D展示 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <Package className="w-8 h-8 mr-3 text-tech-cyan-400" />
            2、常见AI开发工具
          </h2>

          {/* 工具选择器 - 横向滚动 */}
          <div className="mb-8 overflow-x-auto">
            <div className="flex gap-4 pb-2 min-w-max">
              {aiTools.map((tool, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTool(index)}
                  className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 animate-in-up ${
                    selectedTool === index
                      ? 'bg-gradient-to-r from-tech-purple-500 to-tech-blue-500 text-white shadow-lg scale-105'
                      : 'bg-tech-dark-800/60 text-gray-400 hover:text-white border border-tech-dark-600/30'
                  }`}
                  style={{
                    transform: selectedTool === index ? 'translateY(-4px)' : '',
                    animationDelay: `${0.6 + index * 0.1}s`
                  }}
                >
                  <span className="relative z-10 flex items-center">
                    <span className="mr-2">{tool.category}</span>
                    {selectedTool === index && (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </span>
                  {selectedTool === index && (
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-tech-purple-500 to-tech-blue-500 opacity-20 blur-xl" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* 工具详情展示 - 3D卡片效果 */}
          <div className="relative perspective-1000">
            {aiTools.map((tool, index) => (
              <div
                key={index}
                className={`${selectedTool === index ? 'block' : 'hidden'} transition-all duration-500`}
                style={{
                  animation: selectedTool === index ? 'slideInUp 0.5s ease-out' : '',
                  transformStyle: 'preserve-3d'
                }}
              >
                <div className="bg-gradient-to-br from-tech-dark-800/80 via-tech-dark-800/60 to-tech-dark-700/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 relative overflow-hidden hover:transform hover:rotateY(2deg) transition-transform duration-300">
                  {/* 背景装饰 */}
                  <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${tool.color} opacity-5 rounded-full blur-3xl`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start mb-6">
                      {/* 3D图标容器 */}
                      <div className="relative group">
                        <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-white mr-6 shadow-2xl transform transition-transform group-hover:rotateY(180deg) duration-700`}
                          style={{ transformStyle: 'preserve-3d' }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
                            {tool.icon}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                            <Monitor className="w-10 h-10" />
                          </div>
                        </div>
                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tool.color} blur-2xl opacity-30 group-hover:opacity-50 transition-opacity`} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className="text-tech-purple-300 text-sm font-semibold mr-3">{tool.category}</span>
                          <div className="h-px flex-1 bg-gradient-to-r from-tech-purple-300/20 to-transparent" />
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-4">
                          {tool.name}
                        </h3>
                        <p className="text-gray-300 text-lg leading-relaxed">{tool.description}</p>
                      </div>
                    </div>

                    {tool.operation && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-6 mb-6 border border-tech-dark-600/30 relative overflow-hidden group hover:border-tech-purple-500/30 transition-all">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-tech-purple-500 to-tech-blue-500" />
                        <h4 className="text-tech-cyan-300 font-semibold mb-3 flex items-center">
                          <Settings className="w-5 h-5 mr-2" />
                          操作方式
                        </h4>
                        <p className="text-gray-400 pl-7">{tool.operation}</p>
                      </div>
                    )}

                    {tool.example && (
                      <div className="bg-tech-dark-900/50 rounded-xl p-6 mb-6 border border-tech-dark-600/30 relative overflow-hidden group hover:border-tech-blue-500/30 transition-all">
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-tech-blue-500 to-tech-cyan-500" />
                        <h4 className="text-tech-blue-300 font-semibold mb-3 flex items-center">
                          <Activity className="w-5 h-5 mr-2" />
                          使用示例
                        </h4>
                        <p className="text-gray-400 pl-7">{tool.example}</p>
                      </div>
                    )}

                    {tool.code && (
                      <div className="bg-tech-dark-900/60 rounded-xl p-6 mb-6 border border-tech-dark-600/30">
                        <h4 className="text-tech-purple-300 font-semibold mb-3 flex items-center">
                          <Code className="w-5 h-5 mr-2" />
                          生成的代码示例
                        </h4>
                        <pre className="text-gray-400 text-sm overflow-x-auto bg-tech-dark-950/50 p-4 rounded-lg">
                          <code>{tool.code}</code>
                        </pre>
                      </div>
                    )}

                    {/* 功能特性网格 */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {tool.features.map((feature, idx) => (
                        <div 
                          key={idx} 
                          className="bg-tech-dark-900/40 rounded-lg p-4 border border-tech-dark-600/30 hover:border-tech-purple-500/30 transition-all group hover:transform hover:scale-105"
                          style={{
                            animation: selectedTool === index ? `fadeIn 0.5s ease-out ${idx * 0.1}s both` : ''
                          }}
                        >
                          <div className="flex items-center">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-tech-green-500/20 to-tech-green-500/10 flex items-center justify-center mr-3">
                              <CheckCircle className="w-4 h-4 text-tech-green-400" />
                            </div>
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3、AI辅助开发流程 - 水平流程图布局 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <Workflow className="w-8 h-8 mr-3 text-tech-purple-400" />
            3、AI辅助开发流程
          </h2>

          {/* 流程进度指示器 */}
          <div className="mb-8">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-1 bg-tech-dark-700/50 rounded-full" />
              <div 
                className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-gradient-to-r from-tech-purple-500 to-tech-blue-500 rounded-full transition-all duration-1000"
                style={{ width: `${(activeFlow + 1) * 20}%` }}
              />
              {developmentFlow.map((step, index) => (
                <div
                  key={step.step}
                  className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                    index <= activeFlow 
                      ? 'bg-gradient-to-br from-tech-purple-500 to-tech-blue-500 scale-110' 
                      : 'bg-tech-dark-700 scale-100'
                  }`}
                >
                  <span className="text-white font-bold">{step.step}</span>
                  {index === activeFlow && (
                    <div className="absolute inset-0 rounded-full bg-tech-purple-500 opacity-30" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 流程内容卡片 */}
          <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8">
            {developmentFlow.map((step, index) => (
              <div
                key={step.step}
                className={`transition-all duration-500 ${
                  index === activeFlow ? 'block' : 'hidden'
                }`}
              >
                <div className="flex items-start">
                  <div className={`w-16 h-16 ${step.color.replace('bg-gradient-to-r', 'bg-gradient-to-br')} rounded-xl flex items-center justify-center text-white mr-6 shadow-lg`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-4">
                      步骤 {step.step}：{step.title}
                    </h3>
                    <p className="text-gray-300 mb-6 text-lg">{step.description}</p>
                    
                    <div className="bg-tech-dark-900/50 rounded-xl p-6 border border-tech-dark-600/30">
                      <h4 className="text-tech-cyan-300 font-semibold mb-3 flex items-center">
                        <Activity className="w-5 h-5 mr-2" />
                        实际案例
                      </h4>
                      <p className="text-gray-400">{step.example}</p>
                    </div>

                    {/* 流程导航按钮 */}
                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={() => setActiveFlow(Math.max(0, activeFlow - 1))}
                        className="px-4 py-2 bg-tech-dark-700/50 rounded-lg text-gray-400 hover:text-white hover:bg-tech-dark-700 transition-all disabled:opacity-50"
                        disabled={activeFlow === 0}
                      >
                        上一步
                      </button>
                      <button
                        onClick={() => setActiveFlow(Math.min(developmentFlow.length - 1, activeFlow + 1))}
                        className="px-4 py-2 bg-gradient-to-r from-tech-purple-500 to-tech-blue-500 rounded-lg text-white hover:shadow-lg transition-all disabled:opacity-50"
                        disabled={activeFlow === developmentFlow.length - 1}
                      >
                        下一步
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4、实际应用场景 */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <Globe className="w-8 h-8 mr-3 text-tech-cyan-400" />
            4、实际应用场景
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {applicationScenarios.map((scenario, index) => (
              <div key={index} className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-6 hover:border-tech-blue-500/50 transition-all duration-300">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-tech-blue-500/20 to-tech-purple-500/20 rounded-xl flex items-center justify-center text-tech-cyan-400 mr-4">
                    {scenario.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    （{index + 1}）{scenario.title}
                  </h3>
                </div>
                
                <p className="text-gray-300 mb-3">{scenario.description}</p>
                
                <div className="bg-tech-dark-900/50 rounded-xl p-4 mb-3 border border-tech-dark-600/30">
                  <p className="text-gray-400 text-sm mb-2">
                    <span className="text-tech-blue-300 font-semibold">案例：</span>
                    {scenario.example}
                  </p>
                  <p className="text-gray-400 text-sm">
                    <span className="text-tech-purple-300 font-semibold">过程：</span>
                    {scenario.process}
                  </p>
                </div>
                
                {scenario.benefit && (
                  <div className="flex items-center text-tech-green-300">
                    <Zap className="w-5 h-5 mr-2" />
                    <span className="text-sm font-semibold">{scenario.benefit}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 课程导航 */}
        <div className="text-center">
          <div className="inline-block bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-1">
            <Link
              to="/course/paradigm-comparison"
              className="group flex items-center px-8 py-4 bg-gradient-to-r from-tech-green-500 to-tech-teal-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-tech-green-500/30 transition-all duration-300"
            >
              <Target className="w-6 h-6 mr-3" />
              <div className="text-left">
                <div className="text-lg font-bold">下一章节</div>
                <div className="text-sm opacity-90">范式对比分析</div>
              </div>
              <ArrowRight className="w-6 h-6 ml-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistedPage;