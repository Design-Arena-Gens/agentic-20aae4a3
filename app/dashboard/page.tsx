'use client'

import { useEffect, useState } from 'react'
import styles from './dashboard.module.css'

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    revenue: 0,
    growth: 0,
    tasks: 0
  })

  useEffect(() => {
    const targetStats = {
      users: 12847,
      revenue: 94250,
      growth: 23.8,
      tasks: 156
    }

    const duration = 1500
    const steps = 60
    const increment = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps

      setStats({
        users: Math.floor(targetStats.users * progress),
        revenue: Math.floor(targetStats.revenue * progress),
        growth: parseFloat((targetStats.growth * progress).toFixed(1)),
        tasks: Math.floor(targetStats.tasks * progress)
      })

      if (step >= steps) {
        clearInterval(timer)
        setStats(targetStats)
      }
    }, increment)

    return () => clearInterval(timer)
  }, [])

  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>Nexus</span>
        </div>
        <div className={styles.navRight}>
          <button className={styles.notificationButton}>
            <span className={styles.notificationIcon}>🔔</span>
            <span className={styles.notificationBadge}>3</span>
          </button>
          <div className={styles.userAvatar}>JD</div>
        </div>
      </nav>

      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Welcome back, John</h1>
            <p className={styles.subtitle}>Here's what's happening with your business today.</p>
          </div>
          <button className={styles.actionButton}>
            <span>+ New Project</span>
          </button>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statIcon}>👥</span>
              <span className={styles.statTrend}>↑ 12%</span>
            </div>
            <div className={styles.statValue}>{stats.users.toLocaleString()}</div>
            <div className={styles.statLabel}>Total Users</div>
            <div className={styles.statBar}>
              <div className={styles.statBarFill} style={{width: '75%'}}></div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statIcon}>💰</span>
              <span className={styles.statTrend}>↑ 8%</span>
            </div>
            <div className={styles.statValue}>${stats.revenue.toLocaleString()}</div>
            <div className={styles.statLabel}>Monthly Revenue</div>
            <div className={styles.statBar}>
              <div className={styles.statBarFill} style={{width: '62%', background: 'linear-gradient(90deg, #4ade80 0%, #22c55e 100%)'}}></div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statIcon}>📈</span>
              <span className={styles.statTrend}>↑ {stats.growth}%</span>
            </div>
            <div className={styles.statValue}>{stats.growth}%</div>
            <div className={styles.statLabel}>Growth Rate</div>
            <div className={styles.statBar}>
              <div className={styles.statBarFill} style={{width: '85%', background: 'linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)'}}></div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statHeader}>
              <span className={styles.statIcon}>✅</span>
              <span className={styles.statTrend}>↑ 15%</span>
            </div>
            <div className={styles.statValue}>{stats.tasks}</div>
            <div className={styles.statLabel}>Tasks Completed</div>
            <div className={styles.statBar}>
              <div className={styles.statBarFill} style={{width: '90%', background: 'linear-gradient(90deg, #8b5cf6 0%, #6366f1 100%)'}}></div>
            </div>
          </div>
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Recent Activity</h2>
              <button className={styles.cardAction}>View All</button>
            </div>
            <div className={styles.activityList}>
              {[
                { icon: '🚀', title: 'New project launched', time: '2 hours ago', color: '#667eea' },
                { icon: '👤', title: 'New team member joined', time: '5 hours ago', color: '#4ade80' },
                { icon: '📊', title: 'Monthly report generated', time: '1 day ago', color: '#f59e0b' },
                { icon: '💬', title: 'Client feedback received', time: '2 days ago', color: '#ec4899' },
                { icon: '✨', title: 'Feature update deployed', time: '3 days ago', color: '#8b5cf6' }
              ].map((activity, index) => (
                <div key={index} className={styles.activityItem}>
                  <div className={styles.activityIcon} style={{background: activity.color}}>
                    {activity.icon}
                  </div>
                  <div className={styles.activityContent}>
                    <div className={styles.activityTitle}>{activity.title}</div>
                    <div className={styles.activityTime}>{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Quick Actions</h2>
            </div>
            <div className={styles.quickActions}>
              <button className={styles.quickActionButton}>
                <span className={styles.quickActionIcon}>📝</span>
                <span>Create Task</span>
              </button>
              <button className={styles.quickActionButton}>
                <span className={styles.quickActionIcon}>👥</span>
                <span>Invite Team</span>
              </button>
              <button className={styles.quickActionButton}>
                <span className={styles.quickActionIcon}>📊</span>
                <span>View Reports</span>
              </button>
              <button className={styles.quickActionButton}>
                <span className={styles.quickActionIcon}>⚙️</span>
                <span>Settings</span>
              </button>
            </div>
          </div>
        </div>

        <div className={styles.fullCard}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Performance Overview</h2>
            <div className={styles.chartTabs}>
              <button className={styles.chartTab + ' ' + styles.active}>Week</button>
              <button className={styles.chartTab}>Month</button>
              <button className={styles.chartTab}>Year</button>
            </div>
          </div>
          <div className={styles.chartContainer}>
            <div className={styles.chartBars}>
              {[65, 85, 45, 75, 95, 55, 80].map((height, index) => (
                <div key={index} className={styles.chartBarWrapper}>
                  <div className={styles.chartBar} style={{height: `${height}%`}}>
                    <div className={styles.chartBarFillAnimated}></div>
                  </div>
                  <div className={styles.chartLabel}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
