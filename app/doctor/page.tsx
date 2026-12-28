'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { dashboardAnalytics } from '@/data/mockData';
import { SeverityAlert, AlertType } from '@/components/shared/SeverityAlert';
import HealthScene3D from '@/components/shared/HealthScene3D';
import { IconUsers, IconClock, IconFileCheck, IconSparkles } from '@tabler/icons-react';
import Link from 'next/link';

export default function Dashboard() {
  const [viewDensity, setViewDensity] = useState<'Standard' | 'Enhanced' | 'Maximized'>('Enhanced');

  return (
    <div className={styles.dashboard}>
      <div className={styles.headerRow}>
        <header className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>
            Clinical schedule, patient telemetry, and AI co-pilot diagnostics overview.
          </p>
        </header>

        {/* Pill Segmented Control matching Screenshot 4 */}
        <div className="segmented-pill" role="tablist" aria-label="View density">
          {(['Standard', 'Enhanced', 'Maximized'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={viewDensity === mode}
              data-active={viewDensity === mode}
              className="segmented-pill-item"
              onClick={() => setViewDensity(mode)}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <section className={styles.kpiGrid}>
        <div className={`${styles.kpiCard} card-3d-tactile`}>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>Total Patients</span>
            <span className={styles.kpiValue}>{dashboardAnalytics.totalPatientsToday}</span>
          </div>
          <div className={styles.kpiIconWrapper}>
            <IconUsers size={21} />
          </div>
        </div>

        <div className={`${styles.kpiCard} card-3d-tactile`}>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>AI Time Saved</span>
            <span className={styles.kpiValue}>{dashboardAnalytics.aiTimeSaved}</span>
          </div>
          <div className={styles.kpiIconWrapper}>
            <IconClock size={21} />
          </div>
        </div>

        <div className={`${styles.kpiCard} card-3d-tactile`}>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiLabel}>Claim Acceptance</span>
            <span className={styles.kpiValue}>{dashboardAnalytics.claimAcceptanceRate}</span>
          </div>
          <div className={styles.kpiIconWrapper}>
            <IconFileCheck size={21} />
          </div>
        </div>
      </section>

      <div className={styles.mainGrid}>
        <section className={styles.panel}>
          <div className={styles.panelTitle}>
            <span>Upcoming Appointments</span>
            <Link
              href="/doctor/schedule"
              style={{
                fontSize: '12.5px',
                fontWeight: 500,
                padding: '5px 12px',
                borderRadius: '999px',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
            >
              See more &rsaquo;
            </Link>
          </div>
          <div className={styles.appointmentList}>
            {dashboardAnalytics.upcomingAppointments.map((appt, idx) => (
              <div key={idx} className={styles.appointmentRow}>
                <span className={styles.apptTime}>{appt.time}</span>
                <span className={styles.apptPatient}>{appt.patient}</span>
                <span className={styles.apptType}>{appt.type}</span>
              </div>
            ))}
          </div>

          {viewDensity !== 'Standard' && (
            <div className={styles.core3dCard}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '11.5px',
                    fontFamily: 'var(--font-ui-tight)',
                    color: '#c8dfd0',
                    marginBottom: '6px',
                  }}
                >
                  <IconSparkles size={14} />
                  <span>Interactive 3D Diagnostic Core</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600, marginBottom: '6px' }}>
                  3D V-Net &amp; Radiograph Hub
                </h3>
                <p style={{ fontFamily: 'var(--font-clinical)', fontSize: '13px', color: 'rgba(232,243,236,0.84)', lineHeight: 1.5, marginBottom: '12px' }}>
                  Drag to inspect live 3D diagnostic telemetry or launch X-Ray fracture &amp; CT volumetric imaging.
                </p>
                <Link
                  href="/doctor/diagnostics"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 16px',
                    borderRadius: '999px',
                    background: '#131614',
                    color: '#ffffff',
                    fontSize: '12.5px',
                    fontWeight: 600,
                  }}
                >
                  Open Diagnostics Hub &rsaquo;
                </Link>
              </div>
              <HealthScene3D variant="orb" height={150} interactive statusColor="#34d399" />
            </div>
          )}
        </section>

        <section className={styles.panel}>
          <div className={styles.panelTitle}>
            <span>Notifications</span>
            <span className="pill-status-risk" style={{ fontSize: '11px' }}>
              {dashboardAnalytics.recentAlerts.length} Active
            </span>
          </div>
          <div className={styles.alertList}>
            {dashboardAnalytics.recentAlerts.map((alert, idx) => (
              <SeverityAlert key={idx} type={alert.type as AlertType} message={alert.message} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
