import { useState, useMemo } from 'react'
import './App.css'
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Calendar,
  Clock,
  Filter,
  Download,
  RefreshCw,
  UserPlus,
  Activity,
  Eye,
  Star,
  MessageSquare,
  LogOut,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

// ─── Data ──────────────────────────────────────────────────────────

const revenueData = [
  { month: 'Jan', revenue: 4200, expenses: 2800, profit: 1400 },
  { month: 'Feb', revenue: 5100, expenses: 3200, profit: 1900 },
  { month: 'Mar', revenue: 4800, expenses: 2900, profit: 1900 },
  { month: 'Apr', revenue: 6300, expenses: 3500, profit: 2800 },
  { month: 'May', revenue: 5900, expenses: 3100, profit: 2800 },
  { month: 'Jun', revenue: 7200, expenses: 3800, profit: 3400 },
  { month: 'Jul', revenue: 6800, expenses: 3600, profit: 3200 },
  { month: 'Aug', revenue: 8100, expenses: 4200, profit: 3900 },
  { month: 'Sep', revenue: 7500, expenses: 3900, profit: 3600 },
  { month: 'Oct', revenue: 9200, expenses: 4800, profit: 4400 },
  { month: 'Nov', revenue: 8700, expenses: 4500, profit: 4200 },
  { month: 'Dec', revenue: 10500, expenses: 5200, profit: 5300 },
]

const trafficData = [
  { day: 'Mon', visitors: 1200, pageViews: 3400 },
  { day: 'Tue', visitors: 1900, pageViews: 4800 },
  { day: 'Wed', visitors: 1500, pageViews: 3900 },
  { day: 'Thu', visitors: 2200, pageViews: 5600 },
  { day: 'Fri', visitors: 2800, pageViews: 7100 },
  { day: 'Sat', visitors: 2100, pageViews: 5200 },
  { day: 'Sun', visitors: 1600, pageViews: 4100 },
]

const categoryData = [
  { name: 'Electronics', value: 35, color: '#6366f1' },
  { name: 'Clothing', value: 25, color: '#8b5cf6' },
  { name: 'Home & Garden', value: 20, color: '#a78bfa' },
  { name: 'Sports', value: 12, color: '#c4b5fd' },
  { name: 'Books', value: 8, color: '#ddd6fe' },
]

const orders = [
  { id: '#ORD-7291', customer: 'Sarah Johnson', product: 'MacBook Pro 16"', amount: 2499, status: 'Completed', date: '2026-04-07', avatar: 'SJ' },
  { id: '#ORD-7290', customer: 'Michael Chen', product: 'iPhone 15 Pro', amount: 1199, status: 'Processing', date: '2026-04-07', avatar: 'MC' },
  { id: '#ORD-7289', customer: 'Emily Davis', product: 'AirPods Max', amount: 549, status: 'Shipped', date: '2026-04-06', avatar: 'ED' },
  { id: '#ORD-7288', customer: 'James Wilson', product: 'iPad Air', amount: 799, status: 'Completed', date: '2026-04-06', avatar: 'JW' },
  { id: '#ORD-7287', customer: 'Olivia Brown', product: 'Apple Watch Ultra', amount: 899, status: 'Pending', date: '2026-04-05', avatar: 'OB' },
  { id: '#ORD-7286', customer: 'Daniel Lee', product: 'Samsung Galaxy S24', amount: 999, status: 'Completed', date: '2026-04-05', avatar: 'DL' },
  { id: '#ORD-7285', customer: 'Sophia Martinez', product: 'Sony WH-1000XM5', amount: 349, status: 'Shipped', date: '2026-04-04', avatar: 'SM' },
  { id: '#ORD-7284', customer: 'Liam Taylor', product: 'Dell XPS 15', amount: 1899, status: 'Processing', date: '2026-04-04', avatar: 'LT' },
]

const activities = [
  { id: 1, user: 'Sarah Johnson', action: 'placed a new order', time: '2 min ago', icon: ShoppingCart, color: 'bg-indigo-100 text-indigo-600' },
  { id: 2, user: 'Michael Chen', action: 'left a 5-star review', time: '15 min ago', icon: Star, color: 'bg-amber-100 text-amber-600' },
  { id: 3, user: 'Emily Davis', action: 'signed up as a new member', time: '32 min ago', icon: UserPlus, color: 'bg-emerald-100 text-emerald-600' },
  { id: 4, user: 'James Wilson', action: 'sent a support message', time: '1 hr ago', icon: MessageSquare, color: 'bg-sky-100 text-sky-600' },
  { id: 5, user: 'Olivia Brown', action: 'updated billing info', time: '2 hr ago', icon: DollarSign, color: 'bg-rose-100 text-rose-600' },
  { id: 6, user: 'Daniel Lee', action: 'viewed product catalog', time: '3 hr ago', icon: Eye, color: 'bg-violet-100 text-violet-600' },
]

const topProducts = [
  { name: 'MacBook Pro 16"', sales: 1284, revenue: 3207516, growth: 12.5 },
  { name: 'iPhone 15 Pro', sales: 2541, revenue: 3046659, growth: 8.3 },
  { name: 'AirPods Pro 2', sales: 4102, revenue: 1024398, growth: 15.2 },
  { name: 'iPad Air M2', sales: 1893, revenue: 1510707, growth: -3.1 },
  { name: 'Apple Watch Ultra 2', sales: 987, revenue: 886413, growth: 22.7 },
]

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: ShoppingCart, label: 'Orders', active: false },
  { icon: Package, label: 'Products', active: false },
  { icon: Users, label: 'Customers', active: false },
  { icon: MessageSquare, label: 'Messages', active: false },
  { icon: Settings, label: 'Settings', active: false },
]

// ─── Utility Components ────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Completed: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    Processing: 'bg-amber-50 text-amber-700 border border-amber-200',
    Shipped: 'bg-sky-50 text-sky-700 border border-sky-200',
    Pending: 'bg-slate-50 text-slate-600 border border-slate-200',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || styles.Pending}`}>
      {status}
    </span>
  )
}

function StatCard({
  value,
  change,
  changeLabel,
  icon: Icon,
  iconBg,
}: {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: React.ElementType
  iconBg: string
}) {
  const isPositive = change >= 0
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${iconBg}`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {Math.abs(change)}%
        </div>
      </div>
      <div className="text-2xl font-bold text-slate-900 mb-1">{value}</div>
      <div className="text-sm text-slate-500">{changeLabel}</div>
    </div>
  )
}

function SectionHeader({
  title,
  subtitle,
  actions,
}: {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

function IconButton({
  icon: Icon,
  label,
  onClick,
  className = '',
}: {
  icon: React.ElementType
  label: string
  onClick?: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors ${className}`}
    >
      <Icon className="w-4 h-4" />
    </button>
  )
}

// ─── Main App ──────────────────────────────────────────────────────

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [darkMode, setDarkMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState('This Month')
  const [showNotifications, setShowNotifications] = useState(false)
  const [orderFilter, setOrderFilter] = useState('All')

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'All') return orders
    return orders.filter((o) => o.status === orderFilter)
  }, [orderFilter])

  const totalRevenue = useMemo(
    () => revenueData.reduce((sum, d) => sum + d.revenue, 0),
    []
  )
  const totalProfit = useMemo(
    () => revenueData.reduce((sum, d) => sum + d.profit, 0),
    []
  )

  const notifications = [
    { id: 1, title: 'New order received', desc: 'Order #ORD-7291 from Sarah Johnson', time: '2m ago', unread: true },
    { id: 2, title: 'Payment confirmed', desc: 'Payment of $1,199 received', time: '15m ago', unread: true },
    { id: 3, title: 'New user registered', desc: 'Emily Davis created an account', time: '32m ago', unread: false },
    { id: 4, title: 'Stock alert', desc: 'AirPods Pro 2 stock is low (12 units)', time: '1h ago', unread: false },
  ]

  return (
    <div className={`min-h-screen flex ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* ──── Mobile Overlay ──── */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* ──── Sidebar ──── */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-50 h-screen
          ${sidebarOpen ? 'w-64' : 'w-20'}
          ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          bg-white border-r border-slate-200 flex flex-col
          transition-all duration-300 ease-in-out
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            {sidebarOpen && (
              <span className="text-lg font-bold text-slate-900 whitespace-nowrap">
                Pulse<span className="text-indigo-600">Board</span>
              </span>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
          >
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeNav === item.label
            return (
              <button
                key={item.label}
                onClick={() => {
                  setActiveNav(item.label)
                  setMobileSidebarOpen(false)
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-200
                  ${isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-indigo-600' : ''}`} />
                {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-200">
          {sidebarOpen ? (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
              <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                UR
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-900 truncate">Usama Rabi</div>
                <div className="text-xs text-slate-500 truncate">Admin</div>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold">
                UR
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ──── Main Content ──── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-500"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 lg:w-80 pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400
                  placeholder-slate-400 bg-slate-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Period Selector */}
            <div className="hidden md:flex items-center gap-2 mr-2">
              <Calendar className="w-4 h-4 text-slate-400" />
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="text-sm text-slate-600 bg-transparent border-none focus:outline-none cursor-pointer"
              >
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
                <option>This Quarter</option>
                <option>This Year</option>
              </select>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 relative transition-colors"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-50">
                  <div className="p-4 border-b border-slate-100">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-slate-900">Notifications</h3>
                      <span className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">
                        Mark all read
                      </span>
                    </div>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors ${
                          n.unread ? 'bg-indigo-50/30' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {n.unread && (
                            <span className="w-2 h-2 bg-indigo-600 rounded-full mt-1.5 flex-shrink-0" />
                          )}
                          <div className={n.unread ? '' : 'ml-5'}>
                            <p className="text-sm font-medium text-slate-900">{n.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
                            <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center">
                    <span className="text-sm text-indigo-600 font-medium cursor-pointer hover:underline">
                      View all notifications
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-semibold ml-2 cursor-pointer">
              UR
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {/* Page Title */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  Good morning, Usama
                </h1>
                <p className="text-slate-500 mt-1">
                  Here's what's happening with your store today.
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors">
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
            <StatCard
              title="Total Revenue"
              value={`$${(totalRevenue / 1000).toFixed(1)}K`}
              change={12.5}
              changeLabel="vs last month"
              icon={DollarSign}
              iconBg="bg-emerald-100 text-emerald-600"
            />
            <StatCard
              title="Total Orders"
              value="3,642"
              change={8.2}
              changeLabel="vs last month"
              icon={ShoppingCart}
              iconBg="bg-indigo-100 text-indigo-600"
            />
            <StatCard
              title="Total Customers"
              value="12,891"
              change={-2.4}
              changeLabel="vs last month"
              icon={Users}
              iconBg="bg-amber-100 text-amber-600"
            />
            <StatCard
              title="Net Profit"
              value={`$${(totalProfit / 1000).toFixed(1)}K`}
              change={18.7}
              changeLabel="vs last month"
              icon={TrendingUp}
              iconBg="bg-rose-100 text-rose-600"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
            {/* Revenue Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
              <SectionHeader
                title="Revenue Overview"
                subtitle="Monthly revenue, expenses & profit"
                actions={
                  <div className="flex items-center gap-4 text-xs">
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-indigo-500" /> Revenue
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-400" /> Expenses
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-emerald-400" /> Profit
                    </span>
                  </div>
                }
              />
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#gradRevenue)" />
                    <Area type="monotone" dataKey="profit" stroke="#34d399" strokeWidth={2} fill="url(#gradProfit)" />
                    <Line type="monotone" dataKey="expenses" stroke="#fb7185" strokeWidth={2} dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Breakdown */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <SectionHeader title="Sales by Category" subtitle="Product distribution" />
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                      formatter={(value: number) => [`${value}%`, undefined]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5">
                {categoryData.map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-sm text-slate-600">{cat.name}</span>
                    </div>
                    <span className="text-sm font-medium text-slate-900">{cat.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Traffic & Activity Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
            {/* Traffic Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
              <SectionHeader
                title="Website Traffic"
                subtitle="Daily visitors & page views"
                actions={
                  <IconButton icon={MoreHorizontal} label="More options" />
                }
              />
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trafficData} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }}
                      cursor={{ fill: 'rgba(99, 102, 241, 0.04)' }}
                    />
                    <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                    <Bar dataKey="visitors" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="pageViews" fill="#a78bfa" radius={[6, 6, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <SectionHeader
                title="Recent Activity"
                subtitle="Latest events"
                actions={<span className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">View all</span>}
              />
              <div className="space-y-4">
                {activities.map((act) => {
                  const ActIcon = act.icon
                  return (
                    <div key={act.id} className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${act.color} flex-shrink-0`}>
                        <ActIcon className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-900">
                          <span className="font-medium">{act.user}</span>{' '}
                          <span className="text-slate-500">{act.action}</span>
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {act.time}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
            <SectionHeader
              title="Recent Orders"
              subtitle={`${filteredOrders.length} orders found`}
              actions={
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                    {['All', 'Completed', 'Processing', 'Shipped', 'Pending'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setOrderFilter(f)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                          orderFilter === f
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  <IconButton icon={Filter} label="Filter" />
                  <IconButton icon={Download} label="Download" />
                </div>
              }
            />
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-4">Order</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-4">Customer</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-4 hidden md:table-cell">Product</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-4">Amount</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-4">Status</th>
                    <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider py-3 px-4 hidden sm:table-cell">Date</th>
                    <th className="py-3 px-4" />
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="text-sm font-medium text-indigo-600">{order.id}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xs font-semibold">
                            {order.avatar}
                          </div>
                          <span className="text-sm text-slate-900 font-medium">{order.customer}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 hidden md:table-cell">
                        <span className="text-sm text-slate-600">{order.product}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="text-sm font-semibold text-slate-900">
                          ${order.amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="py-3.5 px-4 hidden sm:table-cell">
                        <span className="text-sm text-slate-500">{order.date}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <IconButton icon={MoreHorizontal} label="Actions" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
              <p className="text-sm text-slate-500">
                Showing <span className="font-medium text-slate-700">1-{filteredOrders.length}</span> of{' '}
                <span className="font-medium text-slate-700">{filteredOrders.length}</span> results
              </p>
              <div className="flex items-center gap-1">
                <button className="px-3 py-1.5 rounded-lg text-sm text-slate-500 hover:bg-slate-100 disabled:opacity-50" disabled>
                  Previous
                </button>
                <button className="px-3 py-1.5 rounded-lg text-sm bg-indigo-600 text-white font-medium">1</button>
                <button className="px-3 py-1.5 rounded-lg text-sm text-slate-500 hover:bg-slate-100">2</button>
                <button className="px-3 py-1.5 rounded-lg text-sm text-slate-500 hover:bg-slate-100">3</button>
                <button className="px-3 py-1.5 rounded-lg text-sm text-slate-500 hover:bg-slate-100">
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Top Products & Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-8">
            {/* Top Products */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <SectionHeader
                title="Top Products"
                subtitle="Best selling this month"
                actions={<IconButton icon={MoreHorizontal} label="More" />}
              />
              <div className="space-y-4">
                {topProducts.map((product, idx) => (
                  <div key={product.name} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-sm font-bold text-slate-500">
                      {idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-900 truncate">{product.name}</span>
                        <div className={`flex items-center gap-0.5 text-xs font-medium ${product.growth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {product.growth >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {Math.abs(product.growth)}%
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">{product.sales.toLocaleString()} sales</span>
                        <span className="text-xs font-medium text-slate-700">${(product.revenue / 1000).toFixed(0)}K</span>
                      </div>
                      <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full"
                          style={{ width: `${(product.sales / 4102) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <SectionHeader title="Performance Metrics" subtitle="Key indicators" />
              <div className="space-y-5">
                {[
                  { label: 'Conversion Rate', value: '3.24%', target: '4.00%', progress: 81, color: 'bg-indigo-500' },
                  { label: 'Avg. Order Value', value: '$128.50', target: '$150.00', progress: 85.7, color: 'bg-emerald-500' },
                  { label: 'Customer Satisfaction', value: '4.6 / 5.0', target: '4.8 / 5.0', progress: 92, color: 'bg-amber-500' },
                  { label: 'Return Rate', value: '2.1%', target: '< 3.0%', progress: 70, color: 'bg-rose-500' },
                  { label: 'Cart Abandonment', value: '68.4%', target: '< 60%', progress: 60, color: 'bg-violet-500' },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-slate-700">{metric.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900">{metric.value}</span>
                        <span className="text-xs text-slate-400">/ {metric.target}</span>
                      </div>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${metric.color} transition-all duration-500`}
                        style={{ width: `${metric.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Revenue Trend Line Chart */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 mb-8">
            <SectionHeader
              title="Revenue Trend"
              subtitle="Monthly revenue growth trajectory"
              actions={
                <div className="flex items-center gap-2 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-indigo-500" /> Revenue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" /> Profit
                  </span>
                </div>
              }
            />
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, undefined]}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, strokeWidth: 2 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Stats Footer */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Sessions Today', value: '14,239', icon: Activity, trend: '+5.2%' },
              { label: 'Bounce Rate', value: '32.1%', icon: TrendingDown, trend: '-1.8%' },
              { label: 'Avg Session', value: '4m 32s', icon: Clock, trend: '+12s' },
              { label: 'Pages / Session', value: '3.7', icon: Eye, trend: '+0.4' },
            ].map((stat) => {
              const StatIcon = stat.icon
              return (
                <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-2 mb-2">
                    <StatIcon className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500">{stat.label}</span>
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-xl font-bold text-slate-900">{stat.value}</span>
                    <span className="text-xs font-medium text-emerald-600">{stat.trend}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Footer */}
          <footer className="text-center py-6 border-t border-slate-200">
            <p className="text-sm text-slate-400">
              PulseBoard Dashboard &copy; 2026. Built with React, Tailwind CSS & Recharts.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
