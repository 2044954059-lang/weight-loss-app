import { useState } from 'react'
import { Plus, Trash2, Activity, Scale, Target, ChevronRight, Calendar } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import useStore from './store.js'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const { records, addRecord, deleteRecord, clearRecords } = useStore()

  const [currentWeight, setCurrentWeight] = useState('')
  const [goalWeight, setGoalWeight] = useState('')
  const [notes, setNotes] = useState('')

  const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date))
  const latestWeight = sortedRecords.length > 0 ? sortedRecords[0].weight : null
  const firstWeight = records.length > 1 ? [...records].sort((a, b) => new Date(a.date) - new Date(b.date))[0].weight : null
  const weightDiff = firstWeight && latestWeight ? (firstWeight - latestWeight).toFixed(1) : 0

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!currentWeight) return
    addRecord({ weight: parseFloat(currentWeight), notes, goal: goalWeight ? parseFloat(goalWeight) : undefined })
    setCurrentWeight('')
    setNotes('')
    setGoalWeight('')
    setActiveTab('dashboard')
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  const chartData = [...records].sort((a, b) => new Date(a.date) - new Date(b.date)).map(r => ({
    name: formatDate(r.date),
    体重: r.weight,
    目标: r.goal || (sortedRecords[sortedRecords.length - 1]?.goal || null)
  }))

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
          <div className="bg-emerald-100 p-2 rounded-full">
            <Scale className="w-6 h-6 text-emerald-600" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500">
            减肥记录
          </h1>
        </div>
        {records.length > 0 && (
          <button 
            onClick={() => {
              if(confirm('确定要清空所有记录吗？')) clearRecords()
            }}
            className="text-xs text-red-500 hover:bg-red-50 px-2 py-1 rounded"
          >
            重置
          </button>
        )}
        </div>
      </header>

      <main className="max-w-md mx-auto pb-24">
        {activeTab === 'dashboard' && (
          <div className="p-4 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              <StatCard 
                title="当前体重" 
                value={latestWeight ? `${latestWeight} kg` : "--"} 
                icon={<Scale className="w-5 h-5 text-blue-500" />}
                color="blue"
              />
              <StatCard 
                title="累计变化" 
                value={weightDiff > 0 ? `-${weightDiff} kg` : (weightDiff < 0 ? `+${Math.abs(weightDiff)} kg` : "--")} 
                icon={<Activity className="w-5 h-5 text-emerald-500" />}
                color="emerald"
                positive={weightDiff > 0}
              />
              <StatCard 
                title="记录天数" 
                value={`${records.length} 天`} 
                icon={<Calendar className="w-5 h-5 text-purple-500" />}
                color="purple"
              />
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <h3 className="text-sm font-semibold text-slate-500 mb-4">趋势图</h3>
              <div className="h-64 w-full">
                {chartData.length > 1 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                      <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="体重" 
                        stroke="#10b981" 
                        strokeWidth={3} 
                        dot={{ r: 4, fill: '#10b981' }} 
                        activeDot={{ r: 6 }} 
                      />
                      {chartData.some(d => d.目标) && (
                        <Line type="monotone" dataKey="目标" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      )}
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                    添加至少两条记录查看趋势
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-semibold text-slate-500">历史记录</h3>
              </div>
              {sortedRecords.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
                  <p className="text-slate-400">还没有记录</p>
                  <p className="text-slate-300 text-sm mt-1">点击下方 + 添加第一条记录</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {sortedRecords.map((record) => (
                    <div key={record.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-slate-800">{record.weight} kg</span>
                          {record.goal && <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">目标: {record.goal}kg</span>}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">{new Date(record.date).toLocaleString('zh-CN')}</p>
                        {record.notes && <p className="text-sm text-slate-500 mt-1">{record.notes}</p>}
                      </div>
                      <button 
                        onClick={() => deleteRecord(record.id)} 
                        className="text-slate-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="p-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold mb-6">记录今日体重</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">当前体重 (kg)</label>
                  <input 
                    type="number"
                    step="0.1"
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(e.target.value)}
                    placeholder="例如: 75.5"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    autoFocus
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">目标体重 (kg) <span className="text-slate-400 font-normal">(可选)</span></label>
                  <input 
                    type="number"
                    step="0.1"
                    value={goalWeight}
                    onChange={(e) => setGoalWeight(e.target.value)}
                    placeholder="例如: 70.0"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">备注 <span className="text-slate-400 font-normal">(可选)</span></label>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="今天感觉如何？"
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 active:scale-[0.98] transition-all hover:opacity-90"
                >
                  保存记录
                </button>
              </form>
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 pb-safe">
        <div className="max-w-md mx-auto px-6 py-3 flex justify-around">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-all",
              activeTab === 'dashboard' ? "bg-emerald-50 text-emerald-600" : "text-slate-400 hover:text-slate-600"
            )}
          >
            <Activity className="w-6 h-6" />
            <span className="text-xs font-medium">主页</span>
          </button>
          
          <div className="relative -top-6">
            <button 
              onClick={() => setActiveTab('add')} 
              className="bg-emerald-500 text-white p-4 rounded-full shadow-lg shadow-emerald-200 hover:scale-105 active:scale-95 transition-transform"
            >
              <Plus className="w-7 h-7" />
            </button>
          </div>

          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={cn(
              "flex flex-col items-center gap-1 p-2 rounded-xl transition-all",
              activeTab === 'goals' ? "bg-emerald-50 text-emerald-600" : "text-slate-400 hover:text-slate-600"
            )}
          >
            <Target className="w-6 h-6" />
            <span className="text-xs font-medium">目标</span>
          </button>
        </div>
      </nav>
    </div>
  )
}

function StatCard({ title, value, icon, color, positive }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    purple: "bg-purple-50 text-purple-600",
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
      <div className={cn("p-2 rounded-full mb-2", colors[color])}>
        {icon}
      </div>
      <p className="text-xs text-slate-500 mb-1">{title}</p>
      <p className={cn("font-bold text-lg", positive ? "text-emerald-600" : "text-slate-800")}>{value}</p>
    </div>
  )
}
