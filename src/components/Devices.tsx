import type { ReactNode } from 'react';
import { Stagger, StaggerItem } from './motion';
import shield from '../assets/app-wall.png';

/** Device frames, and illustrative screens for them. Every name and number on the screens is made up. */

export function Phone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="phone" role="img" aria-label={label}>
      <div className="phone-screen" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export function Tablet({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="tablet" role="img" aria-label={label}>
      <div className="tablet-screen" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export function Laptop({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="laptop" role="img" aria-label={label}>
      <div className="laptop-lid">
        <div className="laptop-screen" aria-hidden="true">
          <div className="window-bar">
            <i />
            <i />
            <i />
          </div>
          {children}
        </div>
      </div>
      <div className="laptop-base" />
    </div>
  );
}

const FIXES = [
  ['Client list pasted into a free app', 'Sales', 'Fix first', 'dark'],
  ['Nine people using personal accounts', 'All teams', 'Fix first', 'dark'],
  ['Replies sent without a check', 'Sales', 'Add a rule', 'line'],
  ['Leave policy questions', 'HR', 'Add a rule', 'line'],
  ['Job ads drafted with AI', 'HR', 'Fine', 'sage'],
];

export function ReportScreen() {
  return (
    <div className="report">
      <div className="report-side">
        <b>Your report</b>
        <span className="is-on">Page one</span>
        <span>Tools in use</span>
        <span>What goes in</span>
        <span>What to fix</span>
      </div>
      <div className="report-main">
        <p className="report-title">What to fix first</p>
        <Stagger gap={0.12}>
          {FIXES.map(([what, team, verdict, tone]) => (
            <StaggerItem key={what} className="report-row">
              <span>{what}</span>
              <small>{team}</small>
              <em className={`chip chip-${tone}`}>{verdict}</em>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

const SPENDS = [
  ['Groceries', 'UPI, XX4821', '₹1,840'],
  ['Electricity bill', 'Card, XX0917', '₹2,310'],
  ['School fees', 'Bank, XX4821', '₹12,500'],
  ['Petrol', 'UPI, XX4821', '₹900'],
];
const WEEKS = [44, 72, 38, 90, 58, 30, 64];

export function FinanceScreen() {
  return (
    <div className="app app-finance">
      <p className="app-name">Finance Trail</p>
      <p className="app-small">Spent this month</p>
      <p className="app-big">₹38,450</p>
      <div className="app-bars">
        {WEEKS.map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} className={i === 3 ? 'is-on' : ''} />
        ))}
      </div>
      <p className="app-tip">
        <b>Home loan EMI</b> due on the 5th
      </p>
      <Stagger gap={0.1}>
        {SPENDS.map(([what, from, much]) => (
          <StaggerItem key={what} className="app-row">
            <span>
              {what}
              <small>{from}</small>
            </span>
            <b>{much}</b>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

const TILES = [
  ['Ivory Vein', '600 × 1200', 'HC', 148, 'ivory'],
  ['Slate Ridge', '600 × 600', 'DK', 62, 'slate'],
  ['Terrazzo Mint', '600 × 600', 'LT', 210, 'mint'],
  ['Clay Weave', '300 × 450', 'FL', 34, 'clay'],
  ['Grey Drift', '600 × 1200', 'LT', 96, 'grey'],
  ['Forest Grid', '300 × 300', 'HC', 120, 'forest'],
] as const;

export function InventoryScreen() {
  return (
    <div className="app app-stock">
      <div className="stock-head">
        <p className="app-name">Tile Warehouse</p>
        <span>All sizes</span>
        <span>Finish</span>
      </div>
      <Stagger className="stock-grid" gap={0.08}>
        {TILES.map(([name, size, finish, boxes, look]) => (
          <StaggerItem key={name} className="stock-card">
            <i className={`tile tile-${look}`} />
            <b>{name}</b>
            <small>
              {size}, {finish}
            </small>
            <p>
              {boxes} <small>boxes</small>
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

const APPS: [string, string, boolean][] = [
  ['Messages', 'Allowed', true],
  ['Torch', 'Blocked', false],
  ['Maps', 'Allowed', true],
  ['Photo editor', 'Blocked', false],
  ['Puzzle game', 'Blocked', false],
  ['Email', 'Allowed', true],
];

export function AppWallScreen() {
  return (
    <div className="app app-wall">
      <div className="wall-head">
        <img src={shield} alt="" width={64} height={64} />
        <p className="app-name">Firewall is on</p>
        <p className="app-small">3 apps blocked from the internet</p>
      </div>
      <Stagger gap={0.1}>
        {APPS.map(([name, state, on]) => (
          <StaggerItem key={name} className="app-row">
            <span>
              {name}
              <small>{state}</small>
            </span>
            <i className={`switch${on ? ' is-on' : ''}`} />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

const GROUPS: [string, string, number][] = [
  ['Bank', 'Your account XX4821 was credited', 12],
  ['One-time codes', 'Cleared after a day', 3],
  ['Deliveries', 'Your parcel is out for delivery', 5],
  ['Family', 'Reached home, call you later', 2],
  ['Offers', 'Flat 40% off this weekend', 48],
];

export function SynapseScreen() {
  return (
    <div className="app app-sms">
      <p className="app-name">Messages</p>
      <p className="sms-search">Search messages</p>
      <Stagger gap={0.1}>
        {GROUPS.map(([name, last, n]) => (
          <StaggerItem key={name} className="app-row">
            <span>
              {name}
              <small>{last}</small>
            </span>
            <b className="sms-count">{n}</b>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
