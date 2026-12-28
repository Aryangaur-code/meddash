'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import {
  IconStethoscope,
  IconUserHeart,
  IconBuildingStore,
  IconArrowUpRight,
  IconBell,
  IconCheck,
  IconWalk,
  IconEye,
  IconSparkles,
} from '@tabler/icons-react';
import { useAppContext } from '@/context/AppContext';
import HealthScene3D from '@/components/shared/HealthScene3D';
import MedDashBrandMark from '@/components/shared/MedDashBrandMark';
import styles from './page.module.css';

const BAR_HEIGHTS = [42, 52, 40, 26, 36, 56, 16];
const BAR_DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function LandingPage() {
  const router = useRouter();
  const { setRole } = useAppContext();

  return (
    <div className={styles.heroRoot}>
      <div className={styles.ambientLight} />

      {/* Interactive 3D Botanical Clay & Glass Sculpture */}
      <div className={styles.sceneBackdrop}>
        <HealthScene3D variant="hero" height="100%" interactive />
      </div>

      {/* Minimal Top Bar */}
      <header className={styles.topBar}>
        <div className={styles.brandLockup}>
          <MedDashBrandMark size={28} variant="light" />
          <span>MedDash</span>
        </div>

        <div className={styles.topActions}>
          <button
            className={styles.ghostPill}
            onClick={() => {
              setRole('patient');
              router.push('/patient/diagnostics');
            }}
          >
            AI Diagnostics
          </button>
          <button className={styles.darkPill} onClick={() => router.push('/register')}>
            + Register / Sign In
          </button>
        </div>
      </header>

      {/* Main Split Stage */}
      <main className={styles.mainStage}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <IconSparkles size={14} />
            <span>Calm Clinical Intelligence · Real-Time Care Loop</span>
          </div>

          <h1 className={styles.heroTitle}>
            Safety, diagnostics &amp; support for modern care
          </h1>

          <p className={styles.heroSubtitle}>
            Connect doctors, patients, and pharmacies inside one serene clinical workspace —
            combining tabular vitals clarity, EHR precision, and 3D diagnostic imaging.
          </p>

          {/* Role Portal Entry Cards */}
          <div className={styles.portalGrid}>
            <button
              type="button"
              className={styles.portalCard}
              onClick={() => {
                setRole('doctor');
                router.push('/doctor');
              }}
            >
              <div>
                <div className={styles.portalIconWrap}>
                  <IconStethoscope size={22} stroke={1.8} />
                </div>
              </div>
              <div>
                <div className={styles.portalCardTitle}>Doctor Portal</div>
                <div className={styles.portalCardDesc}>
                  Clinical notes, 3D CT viewer, claims &amp; AI consults.
                </div>
              </div>
              <div className={styles.portalActionRow}>
                <span>Open workspace</span>
                <IconArrowUpRight size={16} />
              </div>
            </button>

            <button
              type="button"
              className={styles.portalCard}
              onClick={() => {
                setRole('patient');
                router.push('/patient');
              }}
            >
              <div>
                <div className={styles.portalIconWrap}>
                  <IconUserHeart size={22} stroke={1.8} />
                </div>
              </div>
              <div>
                <div className={styles.portalCardTitle}>Patient Portal</div>
                <div className={styles.portalCardDesc}>
                  Vitals status, X-Ray/ECG AI scans &amp; doctor discovery.
                </div>
              </div>
              <div className={styles.portalActionRow}>
                <span>Enter portal</span>
                <IconArrowUpRight size={16} />
              </div>
            </button>

            <button
              type="button"
              className={styles.portalCard}
              onClick={() => {
                setRole('pharmacy');
                router.push('/pharmacy/orders');
              }}
            >
              <div>
                <div className={styles.portalIconWrap}>
                  <IconBuildingStore size={22} stroke={1.8} />
                </div>
              </div>
              <div>
                <div className={styles.portalCardTitle}>Pharmacy Portal</div>
                <div className={styles.portalCardDesc}>
                  Real-time Rx queue, batch stock &amp; instant dispatch.
                </div>
              </div>
              <div className={styles.portalActionRow}>
                <span>Manage orders</span>
                <IconArrowUpRight size={16} />
              </div>
            </button>
          </div>
        </div>

        {/* 3D Floating Mobile Dashboard Showcase (Directly inspired by reference UI) */}
        <div className={styles.showcaseStage}>
          <div className={styles.phoneMockup}>
            <div className={styles.phoneScreen}>
              <div className={styles.phoneHeader}>
                <div className={styles.phoneStatusBar}>
                  <span>9:41</span>
                  <div className={styles.dynamicIsland} />
                  <span>5G · 100%</span>
                </div>

                <div className={styles.phoneAppBar}>
                  <div className={styles.phoneBrand}>
                    <MedDashBrandMark size={20} variant="light" />
                    <span>MedDash</span>
                  </div>
                  <div className={styles.phoneBell}>
                    <IconBell size={14} />
                    <span className={styles.phoneBellBadge}>3</span>
                  </div>
                </div>
              </div>

              <div className={styles.phoneSheet}>
                <div className={styles.phoneSheetHeading}>Dashboard</div>

                <div className={styles.phoneTwoCol}>
                  <div className={styles.phoneStatCard}>
                    <div className={styles.phoneStatTop}>
                      <span>Latest Vitals</span>
                      <span className={styles.phoneStatDot}>
                        <IconWalk size={11} />
                      </span>
                    </div>
                    <div className={styles.phoneStatVal}>72 bpm</div>
                  </div>

                  <div className={styles.phoneStatCard}>
                    <div className={styles.phoneStatTop}>
                      <span>Today&apos;s Status</span>
                      <span className={styles.phoneStatDot}>
                        <IconCheck size={11} />
                      </span>
                    </div>
                    <div className={styles.phoneStatVal}>All is well</div>
                  </div>
                </div>

                <div className={styles.phoneActivityCard}>
                  <div className={styles.phoneActivityTop}>
                    <span>Activity</span>
                    <span className={styles.phoneWeeklyPill}>Weekly</span>
                  </div>
                  <div className={styles.phoneBarsRow}>
                    <div className={styles.phoneHours}>
                      21 <span style={{ fontSize: '12px', fontWeight: 500, color: '#5a665e' }}>h</span>
                    </div>
                    <div className={styles.phoneBars}>
                      {BAR_HEIGHTS.map((h, i) => (
                        <div
                          key={BAR_DAYS[i]}
                          className={styles.phoneBar}
                          style={{
                            height: `${h}px`,
                            background: i === 6 ? 'transparent' : '#cce2d2',
                            borderBottom: i === 6 ? '1px solid #d4dfd7' : 'none',
                          }}
                        >
                          {BAR_DAYS[i]}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ height: '34px' }} />
              </div>
            </div>

            {/* 3D Tilted Floating Peel Card */}
            <div className={styles.peelCard}>
              <div className={styles.peelHeader}>
                <div className={styles.peelTitleRow}>
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: '#225339',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <IconEye size={13} />
                  </span>
                  <span>AI Vision Scan</span>
                </div>
                <span className="pill-status-active" style={{ fontSize: '10px', padding: '2px 8px' }}>
                  Active
                </span>
              </div>
              <div style={{ fontSize: '11.5px', color: '#5a665e', fontFamily: 'var(--font-clinical)' }}>
                Radiology &amp; Telemetry · Full access
              </div>
              <div className={styles.peelActionBtn}>
                <IconSparkles size={13} color="#1f7a4c" />
                <span>Inspect 3D Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Corner Typographic Metadata */}
      <footer className={styles.footerMeta}>
        <div>
          <span className={styles.metaLabel}>Platform</span>
          <span className={styles.metaValue}>MedDash AI</span>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className={styles.metaLabel}>Field</span>
          <span className={styles.metaValue}>Healthtech</span>
        </div>
      </footer>
    </div>
  );
}
