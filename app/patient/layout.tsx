'use client';

import React from 'react';
import {
  IconStethoscope,
  IconCalendarEvent,
  IconBuildingStore,
  IconActivity,
  IconPill,
  IconBrain,
  IconClipboardText,
  IconBell,
  IconArrowLeft,
} from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Chatbot from '@/components/patient/Chatbot';
import MedDashBrandMark from '@/components/shared/MedDashBrandMark';
import styles from './patient-layout.module.css';

const PATIENT_NAV = [
  { href: '/patient/doctors', label: 'Find Doctor', icon: IconStethoscope, match: (p: string) => p === '/patient' || p === '/patient/doctors' },
  { href: '/patient/health', label: 'Health & Vitals', icon: IconActivity, match: (p: string) => p === '/patient/health' },
  { href: '/patient/records', label: 'My Records', icon: IconCalendarEvent, match: (p: string) => p === '/patient/records' },
  { href: '/patient/diagnostics', label: 'AI Diagnostics', icon: IconBrain, match: (p: string) => p.includes('/patient/diagnostics') },
  { href: '/patient/intake', label: 'AI Intake', icon: IconClipboardText, match: (p: string) => p === '/patient/intake' },
  { href: '/patient/medications', label: 'Drug Info', icon: IconPill, match: (p: string) => p === '/patient/medications' },
  { href: '/patient/pharmacy', label: 'Pharmacy', icon: IconBuildingStore, match: (p: string) => p === '/patient/pharmacy' },
];

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.leftGroup}>
          <Link href="/" title="Switch portal" className={styles.backBtn}>
            <IconArrowLeft size={16} />
          </Link>
          <Link href="/patient" className={styles.brandLink}>
            <MedDashBrandMark size={26} variant="light" />
            <span className={styles.brandText}>MedDash Care</span>
          </Link>
        </div>

        <nav className={styles.navStrip} aria-label="Patient navigation">
          {PATIENT_NAV.map((item) => {
            const active = item.match(pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navPill} ${active ? styles.navPillActive : ''}`}
              >
                <Icon size={16} stroke={active ? 2.1 : 1.7} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.rightGroup}>
          <Link href="/patient/health" aria-label="Health alerts" className={styles.bellBtn}>
            <IconBell size={18} />
            <span className={styles.bellBadge}>2</span>
          </Link>

          <Link href="/patient/profile" className={styles.profilePill}>
            <div className={styles.avatarCircle}>RK</div>
            <span className={styles.profileLabel}>Profile</span>
          </Link>
        </div>
      </header>

      <main className={styles.sheetMain}>
        {children}
        <Chatbot />
      </main>
    </div>
  );
}
