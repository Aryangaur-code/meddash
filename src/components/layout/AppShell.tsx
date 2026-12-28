'use client';

import React, { useEffect, useState } from 'react';
import styles from './AppShell.module.css';
import Topbar from './Topbar';
import { usePathname, useRouter } from 'next/navigation';
import {
  IconLayoutDashboard,
  IconStethoscope,
  IconUsers,
  IconPill,
  IconFileInvoice,
  IconChartBar,
  IconSettings,
  IconCalendarEvent,
  IconScan,
  IconTag,
} from '@tabler/icons-react';

const navItems = [
  { icon: IconLayoutDashboard, label: 'Dashboard', path: '/doctor' },
  { icon: IconCalendarEvent, label: 'Schedule', path: '/doctor/schedule' },
  { icon: IconStethoscope, label: 'Consultations', path: '/doctor/consultation' },
  { icon: IconUsers, label: 'Patients', path: '/doctor/patients' },
  { icon: IconScan, label: 'AI Diagnostics', path: '/doctor/diagnostics' },
  { icon: IconTag, label: 'Image Labelling', path: '/doctor/labelling' },
  { icon: IconPill, label: 'Prescriptions', path: '/doctor/prescriptions' },
  { icon: IconFileInvoice, label: 'Claims', path: '/doctor/claims' },
  { icon: IconUsers, label: 'Specialist Network', path: '/doctor/network' },
  { icon: IconChartBar, label: 'Analytics', path: '/doctor/analytics' },
  { icon: IconSettings, label: 'Settings', path: '/doctor/settings' },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isContextCollapsed, setIsContextCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Start collapsed on mobile screens so workspace gets full width
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth <= 900) {
      setIsContextCollapsed(true);
    }
  }, []);

  const toggleContextPanel = () => setIsContextCollapsed((prev) => !prev);

  const handleNavigate = (path: string) => {
    router.push(path);
    if (typeof window !== 'undefined' && window.innerWidth <= 900) {
      setIsContextCollapsed(true);
    }
  };

  return (
    <div className={styles.appShell}>
      <div className={styles.mainWrapper}>
        <Topbar toggleContext={toggleContextPanel} />

        <div className={styles.contentWrapper}>
          {!isContextCollapsed && (
            <div
              className={styles.mobileBackdrop}
              onClick={() => setIsContextCollapsed(true)}
              aria-hidden="true"
            />
          )}

          <div className={`${styles.contextPanel} ${isContextCollapsed ? styles.collapsed : ''}`}>
            <div className={styles.contextContent}>
              <h3
                style={{
                  marginBottom: '12px',
                  paddingLeft: '12px',
                  fontFamily: 'var(--font-ui-tight)',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--color-text-ghost)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                Care Workspace
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.path ||
                    (item.path !== '/doctor' && pathname.startsWith(item.path));
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavigate(item.path)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '11px',
                        padding: '10px 13px',
                        border: 'none',
                        background: isActive ? '#e6f0ea' : 'transparent',
                        color: isActive ? '#184b31' : 'var(--color-text-muted)',
                        borderRadius: '999px',
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontFamily: 'var(--font-ui-tight)',
                        fontWeight: isActive ? 600 : 500,
                        width: '100%',
                        transition: 'all 160ms ease',
                      }}
                      onMouseOver={(e) => {
                        if (!isActive) e.currentTarget.style.background = 'var(--color-surface-raised)';
                      }}
                      onMouseOut={(e) => {
                        if (!isActive) e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <item.icon size={19} stroke={isActive ? 2.1 : 1.65} color={isActive ? '#1f7a4c' : 'currentColor'} />
                      <span style={{ fontSize: '13.5px' }}>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <main className={styles.workspace}>{children}</main>
        </div>
      </div>
    </div>
  );
}
