'use client'

import { useState, useEffect } from 'react'
interface EmailRecord {
  id: string
  sender: string
  subject: string
  content: string
  category: string
  attachment: string | null
  timestamp: string
}
import RagChatbot from './components/RagChatbot'
import ServiceStatus from './components/ServiceStatus'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// CATEGORY → color
const categoryColors: Record<string, string> = {
  "Doctor / Patient Communication": "#3476E6",
  "Diagnostic Results": "#00B894",
  "Insurance Claims": "#F39C12",
  "Billing / Payment": "#D7263D"
};

const niceCategories = [
  "Doctor / Patient Communication",
  "Diagnostic Results",
  "Insurance Claims",
  "Billing / Payment"
];

function emailDateToISO(dateStr: string) {
  // '19/10/2025, 10:40:20 am' --> 2025-10-19T10:40:20
  const [d, t] = dateStr.split(',');
  const [day, month, year] = d.trim().split('/');
  const timeString = t.trim().split(' ')[0];
  const ampm = t.trim().split(' ')[1];
  let [hour, min, sec] = timeString.split(':').map(Number);
  if(ampm === "pm" && hour !== 12) hour += 12;
  if(ampm === "am" && hour === 12) hour = 0;
  return new Date(+year, +month - 1, +day, hour, min, sec);
}

function getCategory(email: EmailRecord) {
  return niceCategories.includes(email.category) ? email.category : "Doctor / Patient Communication";
}

export default function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [timeRange, setTimeRange] = useState('7d')

  const [emails, setEmails] = useState<EmailRecord[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch emails from API
  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const response = await fetch(`/api/emails?category=${selectedCategory}&timeRange=${timeRange}`)
        const data = await response.json()
        setEmails(data)
      } catch (error) {
        console.error('Error fetching emails:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchEmails()
  }, [selectedCategory, timeRange])

  const filtered = emails

  // KPIs
  const kpi = niceCategories.map(cat => ({
    category: cat,
    count: filtered.filter((e: EmailRecord) => getCategory(e) === cat).length,
    color: categoryColors[cat]
  }));

  // Time series
  const dateLabels = Array.from(new Set(emails
    .map((e: EmailRecord) => {
      const d = new Date(e.timestamp)
      return d.toISOString().slice(0,10)
    })
  ))
  dateLabels.sort()
  const timeSeriesData = dateLabels.map(date => {
    const obj: any = { day: date }
    niceCategories.forEach(cat => {
      obj[cat] = filtered.filter((e: EmailRecord) => new Date(e.timestamp).toISOString().slice(0,10) === date && getCategory(e) === cat).length
    });
    return obj
  });

  // Top senders
  const senderCount: Record<string, number> = {}
  filtered.forEach((e: EmailRecord) => { 
    senderCount[e.sender] = (senderCount[e.sender] || 0) + 1 
  })
  const topSenders = Object.entries(senderCount)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  // Attachment summary
  const attachmentTypes = [
    { name: "With Attachment", value: filtered.filter((e: EmailRecord) => e.attachment && e.attachment.trim() !== '').length, color: "#8345e6" },
    { name: "No Attachment", value: filtered.filter((e: EmailRecord) => !e.attachment || e.attachment.trim() === '').length, color: "#f9c846" }
  ]

  // Tooltip style object for reuse
  const chartTooltipStyles = {
    contentStyle: {
      background: '#fff',
      border: '1.5px solid #b0bed9',
      borderRadius: 12,
      color: '#1a2152',
      fontWeight: 600,
      fontSize: '1rem',
    },
    labelStyle: {
      color: '#1a2152',
      fontWeight: 700,
      fontSize: '1.1rem'
    },
    itemStyle: {
      color: '#22345c',
      fontWeight: 700,
      fontSize: '1.09rem'
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#f4f7fc 0,#eaf1f8 100%)',
      padding: '2rem'
    }}>
      <ServiceStatus />
      {/* Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: 28 }}>
        <select 
          value={timeRange} 
          onChange={e => setTimeRange(e.target.value)} 
          style={{
            padding: '0.7rem',
            borderRadius: 8,
            border: '1.5px solid #b0bed9',
            background: '#ffffff',
            color: '#22345c',
            fontWeight: 600,
            fontSize: '1.05rem',
            minWidth: 150,
            marginRight: 6,
            boxShadow: '0 1px 3px #b0bed955'
        }}>
          <option value="1d">Last 24 hours</option>
          <option value="3d">Last 3 days</option>
          <option value="7d">Last 7 days</option>
          <option value="15d">Last 15 days</option>
          <option value="30d">Last 30 days</option>
        </select>
        <select 
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          style={{
            padding: '0.7rem',
            borderRadius: 8,
            border: '1.5px solid #b0bed9',
            background: '#ffffff',
            color: '#22345c',
            fontWeight: 600,
            fontSize: '1.05rem',
            minWidth: 170,
            boxShadow: '0 1px 3px #b0bed955'
          }}>
          <option value="all">All Categories</option>
          {niceCategories.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* KPI section title */}
      <h2 style={{
        fontSize: 22,
        fontWeight: 800,
        margin: '12px 0 18px 0',
        color: '#22345c',
        letterSpacing: 1
      }}>Summary by Category</h2>

      {/* KPI Cards */}
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: 28 }}>
        {kpi.map(({category, count, color}) => (
          <div key={category}
            style={{
              flex: 1,
              padding: '2.1rem .7rem 1.2rem .7rem',
              background: '#fff',
              borderRadius: 18,
              boxShadow: "0 6px 18px #3476E610",
              margin: 6,
              textAlign: "center",
              border: `2.5px solid ${color}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
            <div style={{
              fontWeight: 700,
              fontSize: '1.13rem',
              textTransform: 'capitalize',
              letterSpacing: 1,
              color,
              marginBottom: 10
            }}>
              {category}
            </div>
            <div style={{ fontSize: 38, color, marginTop: 4, fontWeight: 700 }}>{count}</div>
          </div>
        ))}
      </div>

      {/* Chart Section */}
      <h3 style={{marginBottom: 10, fontSize: 20, color: "#34495e", fontWeight: 700}}
      >Email Volume Trends</h3>
      <div style={{ background: "#fff", borderRadius: 12, padding: 22, marginBottom: 32, boxShadow: "0 4px 18px #498af725" }}>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={timeSeriesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#30509a" />
            <YAxis allowDecimals={false} stroke="#30509a" />
            <Tooltip
              {...chartTooltipStyles}
            />

            {niceCategories.map(cat => (
              <Area key={cat} type="monotone" dataKey={cat}
                stroke={categoryColors[cat]} fill={categoryColors[cat] + "33"} />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Two column grid */}
      <div style={{ display: 'flex', gap: '2rem', marginBottom: 24 }}>
        <div style={{ flex: 1, background: '#fff', borderRadius: 14, padding: 18, boxShadow: "0 3px 12px #00b89422" }}>
          <h4 style={{marginBottom: 8, fontWeight: 600, color: "#283475"}}>Top Senders</h4>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={topSenders} layout="vertical">
              <XAxis type="number" stroke="#346e9c"/>
              <YAxis dataKey="name" type="category" width={180} stroke="#346e9c"/>
              <Tooltip
                {...chartTooltipStyles}
              />
              <Bar dataKey="count" fill="#3076e8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ flex: 1, background: '#fff', borderRadius: 14, padding: 18, boxShadow: "0 3px 12px #f9c84622" }}>
          <h4 style={{marginBottom: 8, fontWeight: 600, color: "#283475"}}>Attachment Distribution</h4>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={attachmentTypes} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
                {attachmentTypes.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.color}/>
                ))}
              </Pie>
              <Tooltip
                {...chartTooltipStyles}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <RagChatbot />

      {/* Example: Table of last emails (demo to show postgres-like info) */}
      <div style={{ marginTop: 48, background: "#fff", borderRadius: 14, padding: 18, boxShadow: "0 1.5px 5px #b0bed933" }}>
        <h4 style={{marginBottom: 12, fontWeight: 600, color: "#154076"}}>Recent Emails (Demo Data)</h4>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f3f5f8" }}>
              <th style={{ padding: 8, fontWeight: 700, color: "#22345c", borderBottom: "2px solid #e0e7ef" }}>Time</th>
              <th style={{ padding: 8, fontWeight: 700, color: "#22345c", borderBottom: "2px solid #e0e7ef" }}>Sender</th>
              <th style={{ padding: 8, fontWeight: 700, color: "#22345c", borderBottom: "2px solid #e0e7ef" }}>Subject</th>
              <th style={{ padding: 8, fontWeight: 700, color: "#22345c", borderBottom: "2px solid #e0e7ef" }}>Category</th>
              <th style={{ padding: 8, fontWeight: 700, color: "#22345c", borderBottom: "2px solid #e0e7ef" }}>Attachment?</th>
            </tr>
          </thead>
          <tbody>
            {filtered.slice(0, 7).map((e: EmailRecord) => (
              <tr key={e.id}>
                <td style={{ padding: 6, color: "#14345d", fontWeight: 600 }}>{e.timestamp}</td>
                <td style={{ padding: 6, color: "#3476E6" }}>{e.sender}</td>
                <td style={{ padding: 6, color: "#183f76" }}>{e.subject}</td>
                <td style={{ padding: 6, color: categoryColors[getCategory(e)], fontWeight: 600 }}>{e.category}</td>
                <td style={{ padding: 6, color: "#D7263D", fontWeight: 700 }}>{e.attachment && e.attachment.trim() !== '' ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
