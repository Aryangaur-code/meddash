'use client';

import React, { useState } from 'react';
import styles from './health.module.css';
import { wearableVitals, patientSupplyStatus } from '@/data/mockData';
import HealthScene3D from '@/components/shared/HealthScene3D';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  IconHeartbeat,
  IconWalk,
  IconMoon,
  IconPill,
  IconBellRinging,
  IconBrain,
  IconRun,
  IconDroplet,
  IconLungs,
  IconCalendarEvent,
  IconCheck,
  IconAlertTriangle,
  IconPhoneCall,
} from '@tabler/icons-react';

export default function PatientHealthDashboard() {
  const [alertActive, setAlertActive] = useState(true);
  const [timeRange, setTimeRange] = useState<'Weekly' | 'Daily'>('Weekly');

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <header className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>
            Wearable telemetry synced &middot; Real-time status &amp; EHR insights
          </p>
        </header>

        <div className="segmented-pill" role="tablist" aria-label="Time window">
          {(['Weekly', 'Daily'] as const).map((period) => (
            <button
              key={period}
              type="button"
              role="tab"
              aria-selected={timeRange === period}
              data-active={timeRange === period}
              className="segmented-pill-item"
              onClick={() => setTimeRange(period)}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.dashboardGrid}>
        {/* Notification Banner matching Screenshot 5 */}
        {alertActive && (
          <div className={`${styles.alertBannerCard} card-3d-tactile`}>
            <div className={styles.alertLeft}>
              <div className={styles.alertRedBadge}>
                <IconAlertTriangle size={20} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15.5px' }}>
                  Evening Blood Pressure Spike Flagged
                </div>
                <div style={{ fontFamily: 'var(--font-clinical)', fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                  145/90 mmHg recorded at 5:32 PM &middot; Telemetry Sensor Synced
                </div>
              </div>
            </div>
            <div className={styles.alertButtons}>
              <button type="button" className={styles.dismissBtn} onClick={() => setAlertActive(false)}>
                <IconCheck size={15} /> Dismiss
              </button>
              <button
                type="button"
                className={styles.emergencyBtn}
                onClick={() => alert('Care team and trusted circle notified.')}
              >
                <IconPhoneCall size={15} /> Emergency
              </button>
            </div>
          </div>
        )}

        {/* Quick Glance Row + Interactive 3D Vitals Core */}
        <div className={styles.glanceGrid}>
          <div className={`${styles.statusTile} card-3d-tactile`}>
            <div className={styles.statusHeader}>
              <span>Latest Activity</span>
              <span className={styles.statusIconCircle}>
                <IconWalk size={16} />
              </span>
            </div>
            <div className={styles.statusValue}>5:32 AM</div>
            <div style={{ fontSize: '12.5px', color: 'var(--color-text-muted)' }}>
              7,342 steps &middot; Normal gait rhythm
            </div>
          </div>

          <div className={`${styles.statusTile} card-3d-tactile`}>
            <div className={styles.statusHeader}>
              <span>Today&apos;s Status</span>
              <span className={`${styles.statusIconCircle} ${alertActive ? styles.statusIconRisk : ''}`}>
                {alertActive ? <IconAlertTriangle size={16} /> : <IconCheck size={16} />}
              </span>
            </div>
            <div className={`${styles.statusValue} ${alertActive ? styles.statusValueRisk : ''}`}>
              {alertActive ? 'Review BP!' : 'All is well'}
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--color-text-muted)' }}>
              {alertActive ? 'Dismiss banner once resting check passes' : 'All vitals inside healthy clinical range'}
            </div>
          </div>

          <div
            className="card-3d-tactile"
            style={{
              background: 'linear-gradient(155deg, #24573c 0%, #173b27 100%)',
              border: 'none',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#ffffff',
            }}
          >
            <div>
              <div style={{ fontSize: '11.5px', color: '#c8dfd0', fontFamily: 'var(--font-ui-tight)' }}>
                3D Vitals Core
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, marginTop: '2px' }}>
                {alertActive ? 'Elevated Focus' : 'Balanced State'}
              </div>
              <div style={{ fontSize: '11.5px', color: 'rgba(255,255,255,0.75)', marginTop: '4px' }}>
                Drag orb to rotate
              </div>
            </div>
            <div style={{ width: '115px', height: '105px' }}>
              <HealthScene3D
                variant="orb"
                height={105}
                interactive
                statusColor={alertActive ? '#f59e0b' : '#34d399'}
              />
            </div>
          </div>
        </div>

        {/* Knowledge Graph AI Analysis (IBM Plex Sans Clinical Clarity) */}
        <div className={`${styles.panel} ${styles.fullWidthPanel}`}>
          <h2 className={styles.panelTitle}>
            <IconBrain size={20} color="#1f7a4c" /> AI Knowledge Graph Report
          </h2>
          <div className={styles.kgContent}>
            <p>
              Based on your latest synced vitals and medical history, your overall wellness index is stable.
              Your <span className={styles.kgHighlight}>Fasting Glucose</span> aligns with your prescribed Metformin regimen.
              However, your <span className={styles.kgWarning}>Blood Pressure (145/90 mmHg)</span> has shown slight elevation correlating with evening headaches.
            </p>
            <p style={{ marginTop: '10px' }}>
              <strong>AI Recommendation:</strong> Maintain your current <span className={styles.kgHighlight}>average of 7,300 steps/day</span>.
              We have flagged your BP trend to Dr. Sharma for your upcoming review.
            </p>
          </div>
        </div>

        {/* Fitness Summary Ring Totals */}
        <div className={`${styles.panel} ${styles.fullWidthPanel}`}>
          <div className={styles.fitnessSummary}>
            <div className={styles.metricCard}>
              <span className={`${styles.metricValue} ${styles.redText}`}>2,300</span>
              <span className={`${styles.metricLabel} ${styles.redText}`}>Move (kcal)</span>
            </div>
            <div className={styles.metricCard}>
              <span className={`${styles.metricValue} ${styles.greenText}`}>45</span>
              <span className={`${styles.metricLabel} ${styles.greenText}`}>Exercise (min)</span>
            </div>
            <div className={styles.metricCard}>
              <span className={`${styles.metricValue} ${styles.blueText}`}>10</span>
              <span className={`${styles.metricLabel} ${styles.blueText}`}>Stand (hrs)</span>
            </div>
          </div>
        </div>

        {/* Micro Widgets with Inter Tabular Figures */}
        <div className={styles.microGrid}>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconWalk size={16} color="#1f7a4c" /> Daily Steps</div>
            <div className={styles.microValue}>7,342 <span className={styles.microUnit}>steps</span></div>
          </div>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconRun size={16} color="#1f7a4c" /> Step Distance</div>
            <div className={styles.microValue}>5.2 <span className={styles.microUnit}>km</span></div>
          </div>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconRun size={16} color="#1f7a4c" /> Walking Pace</div>
            <div className={styles.microValue}>12&apos;30&quot; <span className={styles.microUnit}>/km</span></div>
          </div>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconHeartbeat size={16} color="#d93829" /> Heart Rate</div>
            <div className={styles.microValue}>72 <span className={styles.microUnit}>bpm</span></div>
          </div>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconMoon size={16} color="#2563eb" /> Sleep Data</div>
            <div className={styles.microValue}>6h 45m</div>
          </div>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconLungs size={16} color="#2563eb" /> Blood Oxygen</div>
            <div className={styles.microValue}>98<span className={styles.microUnit}>%</span></div>
          </div>
          <div className={styles.microPanel}>
            <div className={styles.microTitle}><IconDroplet size={16} color="#d93829" /> Blood Pressure</div>
            <div className={styles.microValue}>120/80</div>
          </div>
        </div>

        {/* Heart Rate Chart */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <IconHeartbeat size={20} color="#d93829" /> Heart Rate Trend
          </h2>
          <div style={{ height: '210px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={wearableVitals}>
                <XAxis dataKey="day" stroke="#5a665e" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e1e8e3',
                    borderRadius: '12px',
                    color: '#121714',
                    boxShadow: '0 8px 24px rgba(16,42,28,0.12)',
                  }}
                />
                <Line type="monotone" dataKey="heartRate" stroke="#d93829" strokeWidth={3} dot={{ fill: '#d93829', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity / Steps Chart styled with soft sage rounded bars */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <IconWalk size={20} color="#1f7a4c" /> {timeRange} Activity
          </h2>
          <div style={{ height: '210px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wearableVitals}>
                <XAxis dataKey="day" stroke="#5a665e" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(31, 122, 76, 0.06)' }}
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e1e8e3',
                    borderRadius: '12px',
                    color: '#121714',
                    boxShadow: '0 8px 24px rgba(16,42,28,0.12)',
                  }}
                />
                <Bar dataKey="steps" fill="#9bc9ab" radius={[10, 10, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Appointments */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <IconCalendarEvent size={20} color="#1f7a4c" /> Upcoming Appointments
          </h2>
          <div className={styles.supplyItem} style={{ borderLeft: '4px solid #1f7a4c' }}>
            <div className={styles.supplyHeader}>
              <span className={styles.medName}>Dr. Rohan Sharma</span>
              <span className="pill-status-active">In 3 Days</span>
            </div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: '13.5px', fontFamily: 'var(--font-clinical)' }}>
              Follow-up Consultation &middot; 10:30 AM
            </div>
          </div>
        </div>

        {/* Supply Alerts */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <IconPill size={20} color="#1f7a4c" /> Supply Alerts
          </h2>
          <div>
            {patientSupplyStatus.map((supply, idx) => {
              const percentLeft = (supply.pillsLeft / supply.totalPills) * 100;
              const isWarning = supply.pillsLeft <= 5;

              return (
                <div key={idx} className={styles.supplyItem}>
                  <div className={styles.supplyHeader}>
                    <span className={styles.medName}>{supply.medName}</span>
                    <span className={styles.daysLeft}>{supply.pillsLeft} Days Left</span>
                  </div>
                  <div className={styles.progressBarBg}>
                    <div
                      className={`${styles.progressBarFill} ${isWarning ? styles.fillWarning : styles.fillNormal}`}
                      style={{ width: `${percentLeft}%` }}
                    />
                  </div>
                  {isWarning && (
                    <div className={styles.alertBadge}>
                      <IconBellRinging size={16} />
                      Doctor notified of low supply.
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
