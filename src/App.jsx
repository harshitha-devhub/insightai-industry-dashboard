
import { useState } from 'react'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts'

import {
  LayoutDashboard,
  BrainCircuit,
  TrendingUp,
  Globe,
  FileText,
  Settings,
  Search,
  Bell,
  ArrowUpRight,
  Building2,
  Lightbulb,
  Menu,
  Sparkles,
} from 'lucide-react'

import './App.css'

// INDUSTRY GROWTH DATA
const growthData = [
  { month: 'Jan', growth: 20 },
  { month: 'Feb', growth: 32 },
  { month: 'Mar', growth: 28 },
  { month: 'Apr', growth: 45 },
  { month: 'May', growth: 52 },
  { month: 'Jun', growth: 68 },
]

// AI ADOPTION DATA
const adoptionData = [
  { industry: 'Healthcare', adoption: 75 },
  { industry: 'Finance', adoption: 90 },
  { industry: 'Retail', adoption: 65 },
  { industry: 'Education', adoption: 55 },
  { industry: 'Technology', adoption: 95 },
]

// AI SOLUTIONS DATA
const aiSolutions = [
  {
    name: 'ChatGPT',
    category: 'Productivity',
    description:
      'AI assistant for writing, research, brainstorming and problem-solving.',
    useCase: 'Content creation and knowledge assistance',
    status: 'Popular',
  },
  {
    name: 'Google Gemini',
    category: 'Productivity',
    description:
      'AI assistant for research, content generation and multimodal tasks.',
    useCase: 'Research and productivity',
    status: 'Popular',
  },
  {
    name: 'Microsoft Copilot',
    category: 'Business',
    description:
      'AI assistant integrated with Microsoft workplace productivity tools.',
    useCase: 'Business workflow automation',
    status: 'Enterprise',
  },
  {
    name: 'IBM Watson',
    category: 'Healthcare',
    description:
      'AI technologies supporting enterprise data analysis and healthcare.',
    useCase: 'Healthcare and enterprise analytics',
    status: 'Enterprise',
  },
  {
    name: 'GitHub Copilot',
    category: 'Technology',
    description:
      'AI coding assistant that helps developers write and understand code.',
    useCase: 'Software development assistance',
    status: 'Popular',
  },
  {
    name: 'Salesforce Einstein',
    category: 'Business',
    description:
      'AI capabilities for customer relationship management and analytics.',
    useCase: 'Customer insights and sales productivity',
    status: 'Enterprise',
  },
]

const industryTrends = [
  {
    name: 'Healthcare AI',
    category: 'Healthcare',
    growth: '+18%',
    description: 'AI-powered diagnostics, medical imaging and patient care automation.',
    opportunity: 'Predictive healthcare analytics',
    status: 'High Growth',
  },
  {
    name: 'Financial Technology',
    category: 'Finance',
    growth: '+24%',
    description: 'AI applications in fraud detection, risk management and digital banking.',
    opportunity: 'Intelligent fraud detection',
    status: 'High Growth',
  },
  {
    name: 'Retail Innovation',
    category: 'Retail',
    growth: '+15%',
    description: 'Personalized shopping, demand forecasting and inventory optimization.',
    opportunity: 'AI-driven customer experience',
    status: 'Emerging',
  },
  {
    name: 'Generative AI',
    category: 'Technology',
    growth: '+29%',
    description: 'Enterprise adoption of generative AI for content and business workflows.',
    opportunity: 'Enterprise AI automation',
    status: 'High Growth',
  },
  {
    name: 'EdTech Innovation',
    category: 'Education',
    growth: '+12%',
    description: 'AI-powered learning platforms and personalized education.',
    opportunity: 'Adaptive learning systems',
    status: 'Emerging',
  },
  {
    name: 'Cloud Automation',
    category: 'Technology',
    growth: '+21%',
    description: 'Intelligent cloud operations and automated infrastructure management.',
    opportunity: 'AI-powered cloud operations',
    status: 'Growing',
  },
]


function MarketInsightsPage() {
  const insights = [
    { sector: 'Technology', growth: '+29%', level: 'Strong growth', detail: 'Generative AI and enterprise automation are creating new opportunities.' },
    { sector: 'Finance', growth: '+24%', level: 'Strong growth', detail: 'AI-powered fraud detection and digital banking are expanding.' },
    { sector: 'Healthcare', growth: '+18%', level: 'Growing', detail: 'Predictive analytics and medical AI are gaining adoption.' },
    { sector: 'Retail', growth: '+15%', level: 'Growing', detail: 'Personalization and demand forecasting are transforming retail.' },
  ]

  return (
    <section className="solutions-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">BUSINESS INTELLIGENCE</p>
          <h1>Market Insights</h1>
          <p className="page-description">
            Understand market movements, sector performance and business opportunities.
          </p>
        </div>
        <div className="solution-count">
          <Globe size={20} /> Market Overview
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Market Growth Index</span>
          <h2>24.5%</h2>
          <p className="positive">+4.2% <span>illustrative change</span></p>
        </div>
        <div className="stat-card">
          <span>Leading Sector</span>
          <h2>Technology</h2>
          <p className="positive">+29% <span>growth index</span></p>
        </div>
        <div className="stat-card">
          <span>Opportunities</span>
          <h2>18</h2>
          <p className="positive">Across 4 sectors</p>
        </div>
        <div className="stat-card">
          <span>Market Outlook</span>
          <h2>Positive</h2>
          <p className="positive">Illustrative outlook</p>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 24 }}>
        <div className="panel-heading">
          <div>
            <h3>Sector Performance</h3>
            <p>Illustrative market growth indicators</p>
          </div>
          <TrendingUp size={20} />
        </div>

        {insights.map((item) => (
          <div className="intelligence-item" key={item.sector}>
            <div className="intelligence-icon purple">
              <Building2 size={20} />
            </div>
            <div>
              <h4>{item.sector}</h4>
              <p>{item.detail}</p>
            </div>
            <strong style={{ color: '#219b72' }}>{item.growth}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

function ReportsPage() {
  const reports = [
    { title: 'AI Industry Overview', type: 'Industry Analysis', date: 'December 2026' },
    { title: 'Technology Growth Report', type: 'Market Research', date: 'December 2026' },
    { title: 'AI Adoption Report', type: 'Adoption Analysis', date: 'November 2026' },
    { title: 'Healthcare Innovation', type: 'Sector Report', date: 'November 2026' },
  ]

  return (
    <section className="solutions-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">REPORT CENTER</p>
          <h1>Reports</h1>
          <p className="page-description">
            Explore and print your industry intelligence reports.
          </p>
        </div>
        <div className="solution-count">
          <FileText size={20} /> {reports.length} Reports
        </div>
      </div>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <h3>Available Reports</h3>
            <p>Your collection of market and AI research reports</p>
          </div>
          <button className="view-all" onClick={() => window.print()}>
            Print reports
          </button>
        </div>

        {reports.map((report, index) => (
          <div className="intelligence-item" key={report.title}>
            <div className="intelligence-icon purple">
              <FileText size={20} />
            </div>
            <div>
              <h4>{report.title}</h4>
              <p>{report.type} · {report.date}</p>
            </div>
            <button
              className="view-all"
              onClick={() => window.print()}
            >
              Print
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

function SettingsPage() {
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [weeklyUpdates, setWeeklyUpdates] = useState(true)
  const [compactView, setCompactView] = useState(false)

  return (
    <section className="solutions-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PREFERENCES</p>
          <h1>Settings</h1>
          <p className="page-description">
            Manage your profile and dashboard preferences.
          </p>
        </div>
        <div className="solution-count">
          <Settings size={20} /> Preferences
        </div>
      </div>

      <div className="panel settings-panel">
        <div className="panel-heading">
          <div>
            <h3>Profile Information</h3>
            <p>Your workspace account details</p>
          </div>
        </div>

        <div className="settings-profile">
          <div className="avatar">H</div>
          <div>
            <h4>Harshitha</h4>
            <p>Analyst Workspace</p>
          </div>
        </div>

        <div className="settings-row">
          <div>
            <h4>Email notifications</h4>
            <p>Receive important platform updates.</p>
          </div>
          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={(e) => setEmailAlerts(e.target.checked)}
          />
        </div>

        <div className="settings-row">
          <div>
            <h4>Weekly industry updates</h4>
            <p>Stay informed about emerging industry trends.</p>
          </div>
          <input
            type="checkbox"
            checked={weeklyUpdates}
            onChange={(e) => setWeeklyUpdates(e.target.checked)}
          />
        </div>

        <div className="settings-row">
          <div>
            <h4>Compact dashboard view</h4>
            <p>Choose a more compact dashboard preference.</p>
          </div>
          <input
            type="checkbox"
            checked={compactView}
            onChange={(e) => setCompactView(e.target.checked)}
          />
        </div>

        <p className="settings-note">
          Your preferences are currently active for this session.
        </p>
      </div>
    </section>
  )
}

// MAIN APP

 // MAIN APP
function App() {
  const [active, setActive] = useState('Overview')
  const [globalSearch, setGlobalSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [trendSearch, setTrendSearch] = useState('')
  const [trendCategory, setTrendCategory] = useState('All')

  const menu = [
    { name: 'Overview', icon: LayoutDashboard },
    { name: 'AI Solutions', icon: BrainCircuit },
    { name: 'Industry Trends', icon: TrendingUp },
    { name: 'Market Insights', icon: Globe },
    { name: 'Reports', icon: FileText },
    { name: 'Settings', icon: Settings },
  ]

  const categories = [
    'All', 'Productivity', 'Business', 'Healthcare', 'Technology',
  ]

  const filteredSolutions = aiSolutions.filter((solution) => {
    const search = searchTerm.trim().toLowerCase()
    return (
      (solution.name.toLowerCase().includes(search) ||
        solution.description.toLowerCase().includes(search) ||
        solution.useCase.toLowerCase().includes(search)) &&
      (selectedCategory === 'All' || solution.category === selectedCategory)
    )
  })

  const filteredTrends = industryTrends.filter((trend) => {
    const search = trendSearch.trim().toLowerCase()
    return (
      (trend.name.toLowerCase().includes(search) ||
        trend.description.toLowerCase().includes(search)) &&
      (trendCategory === 'All' || trend.category === trendCategory)
    )
  })

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon"><BrainCircuit size={24} /></div>
          <span>InsightAI</span>
        </div>

        <div className="workspace">
          <span className="workspace-dot"></span>
          Industry Workspace
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="sidebar-menu">
          {menu.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`menu-item ${active === item.name ? 'active' : ''}`}
                onClick={() => setActive(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={20} />
            <h4>AI Insights</h4>
            <p>Explore emerging technologies and industry opportunities.</p>
          </div>
          <div className="profile">
            <div className="avatar">H</div>
            <div>
              <h4>Harshitha</h4>
              <p>Analyst Workspace</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="mobile-menu"><Menu size={22} /></div>
          <div className="breadcrumb">Workspace <span>/</span> {active}</div>
          <div className="topbar-right">
            <div className="global-search">
  <Search size={18} />
  <input
    type="text"
    placeholder="Search dashboard..."
    value={globalSearch}
    onChange={(e) => setGlobalSearch(e.target.value)}
  />
</div>
            <button className="icon-button" aria-label="Notifications">
              <Bell size={19} />
            </button>
            <div className="top-avatar">H</div>
          </div>
        </header>

        {active === 'AI Solutions' ? (
          <section className="solutions-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">AI DIRECTORY</p>
                <h1>AI Solutions</h1>
                <p className="page-description">
                  Explore AI tools and their potential business applications.
                </p>
              </div>
              <div className="solution-count">
                <BrainCircuit size={20} /> {filteredSolutions.length} Solutions
              </div>
            </div>

            <div className="solution-search">
              <Search size={19} />
              <input
                placeholder="Search AI solutions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`filter ${selectedCategory === category ? 'active-filter' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="solutions-grid">
              {filteredSolutions.length ? filteredSolutions.map((solution) => (
                <article className="solution-card" key={solution.name}>
                  <div className="solution-card-top">
                    <div className="solution-icon"><BrainCircuit size={23} /></div>
                    <span className="solution-status">{solution.status}</span>
                  </div>
                  <h3>{solution.name}</h3>
                  <span className="solution-category">{solution.category}</span>
                  <p>{solution.description}</p>
                  <div className="use-case">
                    <span>Potential use case</span>
                    <strong>{solution.useCase}</strong>
                  </div>
                  <div className="solution-footer">
                    <span>Explore solution</span>
                    <ArrowUpRight size={17} />
                  </div>
                </article>
              )) : (
                <div className="empty-state">
                  <Search size={28} />
                  <h3>No solutions found</h3>
                  <p>Try another search term or category.</p>
                </div>
              )}
            </div>
          </section>

        ) : active === 'Industry Trends' ? (
          <section className="solutions-page">
            <div className="page-heading">
              <div>
                <p className="eyebrow">MARKET RESEARCH</p>
                <h1>Industry Trends</h1>
                <p className="page-description">
                  Explore emerging technologies and industry opportunities.
                </p>
              </div>
              <div className="solution-count">
                <TrendingUp size={20} /> {filteredTrends.length} Trends
              </div>
            </div>

            <div className="solution-search">
              <Search size={19} />
              <input
                placeholder="Search industry trends..."
                value={trendSearch}
                onChange={(e) => setTrendSearch(e.target.value)}
              />
            </div>

            <div className="category-filters">
              {['All', 'Healthcare', 'Finance', 'Retail', 'Technology', 'Education'].map((category) => (
                <button
                  key={category}
                  className={`filter ${trendCategory === category ? 'active-filter' : ''}`}
                  onClick={() => setTrendCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="solutions-grid">
              {filteredTrends.length ? filteredTrends.map((trend) => (
                <article className="solution-card" key={trend.name}>
                  <div className="solution-card-top">
                    <div className="solution-icon"><TrendingUp size={23} /></div>
                    <span className="solution-status">{trend.status}</span>
                  </div>
                  <h3>{trend.name}</h3>
                  <span className="solution-category">{trend.category}</span>
                  <p>{trend.description}</p>
                  <div className="use-case">
                    <span>Business opportunity</span>
                    <strong>{trend.opportunity}</strong>
                  </div>
                  <div className="solution-footer">
                    <strong>{trend.growth} growth index</strong>
                    <ArrowUpRight size={17} />
                  </div>
                </article>
              )) : (
                <div className="empty-state">
                  <Search size={28} />
                  <h3>No trends found</h3>
                  <p>Try another search term or category.</p>
                </div>
              )}
            </div>
          </section>

        ) : active === 'Market Insights' ? (
          <MarketInsightsPage />

        ) : active === 'Reports' ? (
          <ReportsPage />

        ) : active === 'Settings' ? (
          <SettingsPage />

        ) : (
          <>
            <section className="welcome">
              <div>
                <p className="eyebrow">INDUSTRY INTELLIGENCE PLATFORM</p>
                <h1>Good morning, Harshitha <span>✦</span></h1>
                <p className="welcome-text">
                  Your overview of AI innovation, industry trends and market intelligence.
                </p>
              </div>
              <button className="date-button">December 2026</button>
            </section>

            <section className="stats">
              <div className="stat-card">
                <div className="stat-top">
                  <span>AI Solutions</span>
                  <div className="stat-icon purple"><BrainCircuit size={20} /></div>
                </div>
                <h2>128</h2>
                <p className="positive">+12% <span>from last month</span></p>
              </div>
              <div className="stat-card">
                <div className="stat-top">
                  <span>Industry Trends</span>
                  <div className="stat-icon blue"><TrendingUp size={20} /></div>
                </div>
                <h2>36</h2>
                <p className="positive">+8% <span>from last month</span></p>
              </div>
              <div className="stat-card">
                <div className="stat-top">
                  <span>Companies Tracked</span>
                  <div className="stat-icon orange"><Building2 size={20} /></div>
                </div>
                <h2>54</h2>
                <p className="positive">+5% <span>from last month</span></p>
              </div>
              <div className="stat-card">
                <div className="stat-top">
                  <span>Reports Generated</span>
                  <div className="stat-icon green"><FileText size={20} /></div>
                </div>
                <h2>24</h2>
                <p className="positive">+18% <span>from last month</span></p>
              </div>
            </section>

            <section className="charts-grid">
              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Industry Growth Analysis</h3>
                    <p>Illustrative monthly growth index</p>
                  </div>
                  <TrendingUp size={20} />
                </div>
                <div className="chart">
                  <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={growthData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="growth" stroke="#7665e8" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h3>AI Adoption by Industry</h3>
                    <p>Illustrative adoption index</p>
                  </div>
                  <Globe size={20} />
                </div>
                <div className="chart">
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={adoptionData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="industry" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="adoption" fill="#7665e8" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            <section className="content-grid">
              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Industry Intelligence</h3>
                    <p>Latest industry observations</p>
                  </div>
                  <button className="view-all" onClick={() => setActive('Industry Trends')}>
                    View all
                  </button>
                </div>
                <div className="intelligence-item">
                  <div className="intelligence-icon purple"><BrainCircuit size={20} /></div>
                  <div><h4>Generative AI Expansion</h4><p>Technology · AI Innovation</p></div>
                  <ArrowUpRight size={18} />
                </div>
                <div className="intelligence-item">
                  <div className="intelligence-icon blue"><Globe size={20} /></div>
                  <div><h4>Digital Transformation</h4><p>Business · Industry Trends</p></div>
                  <ArrowUpRight size={18} />
                </div>
                <div className="intelligence-item">
                  <div className="intelligence-icon green"><TrendingUp size={20} /></div>
                  <div><h4>AI in Healthcare</h4><p>Healthcare · Innovation</p></div>
                  <ArrowUpRight size={18} />
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div><h3>Innovation Highlights</h3><p>Areas to watch</p></div>
                  <Lightbulb size={20} />
                </div>
                <div className="highlight">
                  <span className="highlight-dot purple-dot"></span>
                  <div><h4>Generative AI</h4><p>New opportunities in enterprise productivity.</p></div>
                </div>
                <div className="highlight">
                  <span className="highlight-dot blue-dot"></span>
                  <div><h4>Automation</h4><p>Improving operational efficiency.</p></div>
                </div>
                <div className="highlight">
                  <span className="highlight-dot green-dot"></span>
                  <div><h4>Data Intelligence</h4><p>Supporting informed business decisions.</p></div>
                </div>
              </div>
            </section>

            <footer className="footer">
              <span>InsightAI · Industry Intelligence Dashboard</span>
              <span>Built for learning and demonstration</span>
            </footer>
          </>
        )}
      </main>
    </div>
  )
}

export default App
