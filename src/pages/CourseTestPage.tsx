import React, { useState, useEffect } from 'react';
import { Brain, CheckCircle, XCircle, Clock, Award, RefreshCw, ChevronRight, AlertCircle } from 'lucide-react';

interface Question {
  id: number;
  type: 'single' | 'multiple' | 'judge' | 'fill';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options?: string[];
  answer: string | string[];
  explanation: string;
  category: string;
}

const CourseTestPage: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string | string[] }>({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1200); // 20分钟
  const [isStarted, setIsStarted] = useState(false);
  const [showExplanation, setShowExplanation] = useState<number | null>(null);

  const questions: Question[] = [
    // 选择题（难度：低）
    {
      id: 1,
      type: 'single',
      difficulty: 'easy',
      category: '前端演进',
      question: '前端开发经历的三个阶段依次是？',
      options: [
        'A. 组件化、AI辅助、手工编码',
        'B. 手工编码、组件化、AI辅助',
        'C. 手工编码、AI辅助、组件化',
        'D. 组件化、手工编码、AI辅助'
      ],
      answer: 'B',
      explanation: '前端开发按时间顺序经历了：1995年手工编码时代、2013年组件化框架兴起、2022年AI辅助时代'
    },
    {
      id: 2,
      type: 'single',
      difficulty: 'easy',
      category: '基础技术',
      question: '传统前端技术架构由哪三部分构成？',
      options: [
        'A. HTML、CSS、Python',
        'B. HTML、CSS、JavaScript',
        'C. CSS、JavaScript、Java',
        'D. HTML、Python、JavaScript'
      ],
      answer: 'B',
      explanation: 'HTML负责页面结构、CSS控制样式、JavaScript实现交互功能'
    },
    {
      id: 3,
      type: 'single',
      difficulty: 'easy',
      category: 'AI工具',
      question: 'GitHub Copilot通常运行在以下哪种编辑器中？',
      options: [
        'A. WebStorm',
        'B. Visual Studio Code',
        'C. PyCharm',
        'D. Sublime Text'
      ],
      answer: 'B',
      explanation: 'GitHub Copilot主要支持Visual Studio Code编辑器，这是其官方推荐的运行环境'
    },
    {
      id: 4,
      type: 'single',
      difficulty: 'easy',
      category: '开发痛点',
      question: '关于前端开发效率演进阶段的核心痛点，下列哪项描述不正确？',
      options: [
        'A. 手工编码阶段需为不同浏览器编写多套兼容代码',
        'B. 组件化阶段面临组件间通信复杂度提升的问题',
        'C. AI辅助阶段仍需开发者优化关键业务逻辑',
        'D. 传统开发中重复编写相似商品卡片代码是典型问题'
      ],
      answer: 'B',
      explanation: '组件化阶段的主要价值是提升代码复用率，而非增加组件间通信复杂度'
    },
    {
      id: 5,
      type: 'single',
      difficulty: 'medium',
      category: '设计转代码',
      question: '使用AI辅助开发实现"设计稿转代码"时，最关键的步骤是？',
      options: [
        'A. 手动编写测试用例验证生成代码',
        'B. 确保设计稿图层和样式信息完整',
        'C. 使用自然语言描述交互逻辑',
        'D. 部署到云服务器进行压力测试'
      ],
      answer: 'B',
      explanation: '设计稿转代码需要AI精准识别设计稿中的图层、样式等信息，因此设计稿信息的完整性是关键'
    },
    {
      id: 6,
      type: 'single',
      difficulty: 'hard',
      category: '应用场景',
      question: '在传统前端与AI辅助开发的范式对比中，AI最显著的优势场景是？',
      options: [
        'A. 超高性能核心模块开发',
        'B. 安全敏感的支付功能实现',
        'C. 标准化新闻列表页快速构建',
        'D. 高度定制化的游戏交互逻辑'
      ],
      answer: 'C',
      explanation: 'AI在标准化、常见的功能实现上有显著优势，能快速生成标准化的页面结构和样式'
    },
    
    // 填空题（难度：中）
    {
      id: 7,
      type: 'fill',
      difficulty: 'medium',
      category: 'AI开发',
      question: '前端开发AI辅助阶段借助__________驱动基础代码生成，简化开发流程。',
      answer: '精准的自然语言描述',
      explanation: 'AI辅助开发依赖自然语言描述来理解需求并生成相应代码'
    },
    {
      id: 8,
      type: 'fill',
      difficulty: 'medium',
      category: '传统前端',
      question: '传统前端中，__________负责页面结构和内容。',
      answer: 'HTML',
      explanation: 'HTML（超文本标记语言）是构建网页结构和定义内容的基础语言'
    },
    {
      id: 9,
      type: 'fill',
      difficulty: 'medium',
      category: '设计工具',
      question: 'Figma2Code工具可将__________设计稿转换为前端代码。',
      answer: 'Figma',
      explanation: 'Figma2Code专门用于将Figma设计稿自动转换为HTML、CSS等前端代码'
    },

    // 连线题（难度：高） - 转换为选择题形式
    {
      id: 10,
      type: 'single',
      difficulty: 'hard',
      category: '理论概念',
      question: '前端开发效率演进理论对应的描述是？',
      options: [
        'A. 由HTML、CSS、JavaScript构成',
        'B. 包括需求描述、AI生成代码等步骤',
        'C. 经历手工编码、组件化、AI辅助阶段',
        'D. 通过自然语言描述生成代码'
      ],
      answer: 'C',
      explanation: '前端开发效率演进理论描述了前端开发从手工编码到组件化再到AI辅助的三个发展阶段'
    },
    {
      id: 11,
      type: 'single',
      difficulty: 'hard',
      category: '技术架构',
      question: '传统前端技术架构理论对应的描述是？',
      options: [
        'A. 由HTML、CSS、JavaScript构成',
        'B. 包括需求描述、AI生成代码等步骤',
        'C. 经历手工编码、组件化、AI辅助阶段',
        'D. 通过自然语言描述生成代码'
      ],
      answer: 'A',
      explanation: '传统前端技术架构由HTML（结构）、CSS（样式）、JavaScript（交互）三部分构成'
    },
    {
      id: 12,
      type: 'single',
      difficulty: 'hard',
      category: '开发流程',
      question: 'AI辅助开发流程理论对应的描述是？',
      options: [
        'A. 由HTML、CSS、JavaScript构成',
        'B. 包括需求描述、AI生成代码等步骤',
        'C. 经历手工编码、组件化、AI辅助阶段',
        'D. 通过自然语言描述生成代码'
      ],
      answer: 'B',
      explanation: 'AI辅助开发流程包括需求描述、AI生成基础代码、开发者优化、AI自动化测试、部署上线等步骤'
    },

    // 词义配对题（难度：中） - 转换为选择题形式
    {
      id: 13,
      type: 'single',
      difficulty: 'medium',
      category: 'AI技能',
      question: 'AI智能代码生成对应的描述是？',
      options: [
        'A. 根据自然语言描述生成代码',
        'B. 识别设计稿生成前端代码',
        'C. 分析代码问题提供修复建议',
        'D. 自动执行测试用例'
      ],
      answer: 'A',
      explanation: 'AI智能代码生成是指根据自然语言描述自动生成相应的代码'
    },
    {
      id: 14,
      type: 'single',
      difficulty: 'medium',
      category: 'AI技能',
      question: '设计稿转代码对应的描述是？',
      options: [
        'A. 根据自然语言描述生成代码',
        'B. 识别设计稿生成前端代码',
        'C. 分析代码问题提供修复建议',
        'D. 自动执行测试用例'
      ],
      answer: 'B',
      explanation: '设计稿转代码是指AI识别设计稿中的视觉元素和布局，并生成对应的前端代码'
    },
    {
      id: 15,
      type: 'single',
      difficulty: 'medium',
      category: 'AI技能',
      question: 'AI智能错误修复对应的描述是？',
      options: [
        'A. 根据自然语言描述生成代码',
        'B. 识别设计稿生成前端代码',
        'C. 分析代码问题提供修复建议',
        'D. 自动执行测试用例'
      ],
      answer: 'C',
      explanation: 'AI智能错误修复是指AI分析代码中的问题，并提供相应的修复建议'
    }
  ];

  useEffect(() => {
    if (isStarted && timeLeft > 0 && !showResults) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleSubmit();
    }
  }, [timeLeft, isStarted, showResults]);

  const handleStart = () => {
    setIsStarted(true);
  };

  const handleAnswerSelect = (questionId: number, answer: string | string[]) => {
    setSelectedAnswers({ ...selectedAnswers, [questionId]: answer });
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      const userAnswer = selectedAnswers[q.id];
      if (Array.isArray(q.answer)) {
        if (Array.isArray(userAnswer) && 
            userAnswer.length === q.answer.length && 
            userAnswer.every(a => q.answer.includes(a))) {
          correct++;
        }
      } else {
        if (userAnswer === q.answer) {
          correct++;
        }
      }
    });
    return (correct / questions.length) * 100;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  if (!isStarted) {
    return (
      <div className="min-h-screen py-20 px-4 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-12 text-center animate-in">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-tech-blue-500 to-tech-purple-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-tech-blue-500/30 hover-lift">
              <Brain className="w-14 h-14 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4 animate-in-up delay-100">课堂测试</h1>
            <p className="text-gray-300 mb-8 animate-in-up delay-200">
              测试你对前端AI导论课程的掌握程度
            </p>
            
            <div className="grid md:grid-cols-3 gap-4 mb-8 animate-in-up delay-300">
              <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-500 ease-out-quint">
                <p className="text-gray-400 text-sm">题目数量</p>
                <p className="text-2xl font-bold text-tech-cyan-300">{questions.length}</p>
              </div>
              <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-500 ease-out-quint">
                <p className="text-gray-400 text-sm">测试时间</p>
                <p className="text-2xl font-bold text-tech-cyan-300">20分钟</p>
              </div>
              <div className="bg-tech-dark-900/50 rounded-xl p-4 hover-lift transition-all duration-500 ease-out-quint">
                <p className="text-gray-400 text-sm">及格分数</p>
                <p className="text-2xl font-bold text-tech-cyan-300">60分</p>
              </div>
            </div>
            
            <button
              onClick={handleStart}
              className="px-8 py-4 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-tech-blue-500/30 hover-lift transition-all duration-500 ease-out-quint animate-in-up delay-400"
            >
              开始测试
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResults) {
    const score = calculateScore();
    const passed = score >= 60;
    
    return (
      <div className="min-h-screen py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className={`w-24 h-24 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-2xl ${
              passed 
                ? 'bg-gradient-to-br from-green-500 to-teal-500 shadow-green-500/30' 
                : 'bg-gradient-to-br from-red-500 to-orange-500 shadow-red-500/30'
            }`}>
              {passed ? <Award className="w-14 h-14 text-white" /> : <AlertCircle className="w-14 h-14 text-white" />}
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4">测试完成！</h1>
            <p className="text-2xl text-gray-300 mb-2">你的得分是</p>
            <p className={`text-6xl font-bold mb-4 ${passed ? 'text-green-400' : 'text-red-400'}`}>
              {score.toFixed(0)}分
            </p>
            <p className="text-xl text-gray-300">
              {passed ? '🎉 恭喜通过测试！' : '💪 继续努力，再接再厉！'}
            </p>
          </div>

          <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">答题详情</h2>
            
            <div className="space-y-4">
              {questions.map((q, index) => {
                const userAnswer = selectedAnswers[q.id];
                const isCorrect = Array.isArray(q.answer) 
                  ? Array.isArray(userAnswer) && userAnswer.length === q.answer.length && userAnswer.every(a => q.answer.includes(a))
                  : userAnswer === q.answer;
                
                return (
                  <div key={q.id} className="bg-tech-dark-900/50 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start flex-1">
                        <span className="text-gray-400 mr-3">Q{index + 1}.</span>
                        <div className="flex-1">
                          <p className="text-white mb-2">{q.question}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className={getDifficultyColor(q.difficulty)}>
                              {q.difficulty === 'easy' ? '简单' : q.difficulty === 'medium' ? '中等' : '困难'}
                            </span>
                            <span className="text-gray-500">{q.category}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-400" />
                        )}
                      </div>
                    </div>
                    
                    {showExplanation === q.id && (
                      <div className="mt-4 p-3 bg-tech-dark-800/50 rounded-lg">
                        <p className="text-sm text-gray-300 mb-2">
                          <span className="text-green-400">正确答案：</span> {Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}
                        </p>
                        <p className="text-sm text-gray-400">{q.explanation}</p>
                      </div>
                    )}
                    
                    <button
                      onClick={() => setShowExplanation(showExplanation === q.id ? null : q.id)}
                      className="mt-2 text-sm text-tech-cyan-300 hover:text-tech-cyan-400 transition-colors"
                    >
                      {showExplanation === q.id ? '隐藏解析' : '查看解析'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                setCurrentQuestion(0);
                setSelectedAnswers({});
                setShowResults(false);
                setTimeLeft(1200);
                setIsStarted(false);
                setShowExplanation(null);
              }}
              className="px-6 py-3 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-tech-blue-500/30 transition-all duration-300 inline-flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              重新测试
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 顶部信息栏 */}
        <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-6 mb-8 animate-in-up delay-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-gray-400 text-sm">进度</p>
                <p className="text-white font-semibold">{currentQuestion + 1}/{questions.length}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">难度</p>
                <p className={`font-semibold ${getDifficultyColor(question.difficulty)}`}>
                  {question.difficulty === 'easy' ? '简单' : question.difficulty === 'medium' ? '中等' : '困难'}
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-sm">分类</p>
                <p className="text-white font-semibold">{question.category}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 text-2xl font-bold">
              <Clock className="w-6 h-6 text-tech-cyan-400" />
              <span className={`${timeLeft < 60 ? 'text-red-400' : 'text-white'}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          
          <div className="mt-4 h-2 bg-tech-dark-900/60 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 题目内容 */}
        <div className="bg-tech-dark-800/60 backdrop-blur-xl border border-tech-dark-600/30 rounded-2xl p-8 mb-8 animate-in-up delay-200">
          <h2 className="text-2xl font-bold text-white mb-6">
            问题 {currentQuestion + 1}
          </h2>
          
          <p className="text-xl text-gray-300 mb-8">{question.question}</p>
          
          {/* 选择题选项 */}
          {question.type === 'single' && question.options && (
            <div className="space-y-3">
              {question.options.map(option => {
                const optionKey = option.charAt(0);
                const isSelected = selectedAnswers[question.id] === optionKey;
                
                return (
                  <button
                    key={option}
                    onClick={() => handleAnswerSelect(question.id, optionKey)}
                    className={`w-full text-left p-4 rounded-xl border hover-lift btn-ripple transition-all duration-500 ease-out-quint ${
                      isSelected
                        ? 'bg-tech-blue-500/20 border-tech-blue-500 text-white'
                        : 'bg-tech-dark-900/50 border-tech-dark-600/30 text-gray-300 hover:bg-tech-dark-900/70 hover:border-tech-dark-500'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}
          
          {/* 多选题选项 */}
          {question.type === 'multiple' && question.options && (
            <div className="space-y-3">
              <p className="text-sm text-tech-cyan-300 mb-2">（多选题，请选择所有正确答案）</p>
              {question.options.map(option => {
                const optionKey = option.charAt(0);
                const currentAnswers = (selectedAnswers[question.id] as string[]) || [];
                const isSelected = currentAnswers.includes(optionKey);
                
                return (
                  <button
                    key={option}
                    onClick={() => {
                      const newAnswers = isSelected
                        ? currentAnswers.filter(a => a !== optionKey)
                        : [...currentAnswers, optionKey];
                      handleAnswerSelect(question.id, newAnswers);
                    }}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                      isSelected
                        ? 'bg-tech-purple-500/20 border-tech-purple-500 text-white'
                        : 'bg-tech-dark-900/50 border-tech-dark-600/30 text-gray-300 hover:bg-tech-dark-900/70 hover:border-tech-dark-500'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}
          
          {/* 判断题选项 */}
          {question.type === 'judge' && (
            <div className="flex gap-4">
              <button
                onClick={() => handleAnswerSelect(question.id, '正确')}
                className={`flex-1 p-4 rounded-xl border transition-all duration-300 ${
                  selectedAnswers[question.id] === '正确'
                    ? 'bg-green-500/20 border-green-500 text-white'
                    : 'bg-tech-dark-900/50 border-tech-dark-600/30 text-gray-300 hover:bg-tech-dark-900/70 hover:border-tech-dark-500'
                }`}
              >
                ✓ 正确
              </button>
              <button
                onClick={() => handleAnswerSelect(question.id, '错误')}
                className={`flex-1 p-4 rounded-xl border transition-all duration-300 ${
                  selectedAnswers[question.id] === '错误'
                    ? 'bg-red-500/20 border-red-500 text-white'
                    : 'bg-tech-dark-900/50 border-tech-dark-600/30 text-gray-300 hover:bg-tech-dark-900/70 hover:border-tech-dark-500'
                }`}
              >
                ✗ 错误
              </button>
            </div>
          )}
          
          {/* 填空题输入 */}
          {question.type === 'fill' && (
            <div>
              <p className="text-sm text-tech-cyan-300 mb-2">（请用逗号分隔多个答案）</p>
              <input
                type="text"
                value={(selectedAnswers[question.id] as string) || ''}
                onChange={(e) => handleAnswerSelect(question.id, e.target.value)}
                className="w-full p-4 bg-tech-dark-900/50 border border-tech-dark-600/30 rounded-xl text-white placeholder-gray-500 focus:border-tech-blue-500 focus:outline-none transition-colors"
                placeholder="请输入答案..."
              />
            </div>
          )}
        </div>

        {/* 底部导航 */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-xl font-medium hover-lift btn-ripple transition-all duration-500 ease-out-quint whitespace-nowrap ${
              currentQuestion === 0
                ? 'bg-tech-dark-800/50 text-gray-500 cursor-not-allowed'
                : 'bg-tech-dark-800/60 text-white hover:bg-tech-dark-700/60'
            }`}
          >
            上一题
          </button>
          
          <div className="flex gap-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-10 h-10 rounded-lg hover-lift btn-ripple transition-all duration-500 ease-out-quint ${
                  index === currentQuestion
                    ? 'bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white'
                    : selectedAnswers[questions[index].id]
                    ? 'bg-tech-green-500/20 text-tech-green-400 border border-tech-green-500/30'
                    : 'bg-tech-dark-800/50 text-gray-500 hover:bg-tech-dark-700/50'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          
          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-6 py-3 bg-gradient-to-r from-tech-green-500 to-tech-teal-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-tech-green-500/30 hover-lift transition-all duration-500 ease-out-quint whitespace-nowrap"
            >
              提交测试
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(Math.min(questions.length - 1, currentQuestion + 1))}
              className="px-6 py-3 bg-gradient-to-r from-tech-blue-500 to-tech-purple-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-tech-blue-500/30 hover-lift transition-all duration-500 ease-out-quint inline-flex items-center gap-2 whitespace-nowrap"
            >
              下一题
              <ChevronRight className="w-5 h-5 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseTestPage;