import type { ReactNode } from 'react';
import { Stagger, StaggerItem } from './motion';
import financeIcon from '../assets/app-finance.png';
import synapseIcon from '../assets/app-synapse.png';

/**
 * Device frames, and drawn screens for them. The app screens follow each app's own layout, labels and
 * colours, taken from its Flutter code. Every name and number on them is made up.
 */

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

const ICONS = {
  home: 'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z',
  list: 'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM8 8h8v2H8zM8 12h8v2H8z',
  wallet: 'M3 6h16v3h2v7h-2v3H3zM14 10.500h5v4h-5z',
  gear: 'M12 2l2 3 3.5-.5.5 3.5 3 2-1.5 2 1.5 3-3 1.5-.5 3.5-3.5-.5-2 3-2-3-3.5.5-.5-3.5-3-1.5 1.5-3-1.5-2 3-2 .5-3.500L10 5zM12 9a3 3 0 100 6 3 3 0 000-6z',
  search: 'M10 3a7 7 0 105 12l5 5 1.5-1.5-5-5A7 7 0 0010 3zm0 2.500a4.5 4.5 0 110 9 4.5 4.5 0 010-9z',
  apps: 'M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM10 10h4v4h-4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4z',
  chat: 'M3 4h18v13H8l-5 4z',
  folder: 'M3 5h7l2 2h9v12H3z',
  shield: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z',
  tiles: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  down: 'M11 4h2v11l4-4 1.5 1.500L12 19l-6.5-6.500L7 11l4 4z',
  up: 'M11 20h2V9l4 4 1.5-1.500L12 5l-6.5 6.500L7 13l4-4z',
  bell: 'M12 3a6 6 0 016 6v5l2 3H4l2-3V9a6 6 0 016-6zM10 19h4a2 2 0 01-4 0z',
  pen: 'M4 16.500V20h3.500L18 9.5 14.5 6zM16 4.500L19.5 8 21 6.5 17.5 3z',
} as const;

function Icon({ name, size = 20 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" fillRule="evenodd">
      <path d={ICONS[name]} />
    </svg>
  );
}

function AppNav({ items, on = 0 }: { items: [keyof typeof ICONS, string][]; on?: number }) {
  return (
    <div className="app-nav">
      {items.map(([icon, name], i) => (
        <span key={name} className={i === on ? 'is-on' : ''}>
          <i>
            <Icon name={icon} />
          </i>
          {name}
        </span>
      ))}
    </div>
  );
}

const TOTALS = [
  ['down', 'Income', '₹82,000', 'in'],
  ['up', 'Spent', '₹38,450', 'out'],
  ['bell', 'Upcoming', '₹21,300', 'due'],
] as const;
const OUTFLOWS = [
  ['School fees', 'Bank XX4821', '₹12,500'],
  ['Groceries', 'UPI XX4821', '₹7,840'],
  ['Electricity', 'Card XX0917', '₹2,310'],
];

export function FinanceScreen() {
  return (
    <div className="app">
      <div className="app-bar">
        <img src={financeIcon} alt="" width={30} height={30} />
        <p className="app-name">Finance Trail</p>
        <Icon name="bell" />
      </div>
      <div className="app-body">
        <div className="app-card">
          <p className="app-title">
            Monthly Overview <small>Sep 2026</small>
          </p>
          <div className="totals">
            {TOTALS.map(([icon, name, much, tone]) => (
              <div key={name} className={`total total-${tone}`}>
                <i>
                  <Icon name={icon} size={14} />
                </i>
                <small>{name}</small>
                <b>{much}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="app-card flow">
          <p className="app-title">Cash Flow Distribution</p>
          <svg viewBox="0 0 80 80" width="84" height="84">
            <circle cx="40" cy="40" r="30" fill="none" stroke="#d64545" strokeWidth="13" />
            <circle
              className="flow-in"
              cx="40"
              cy="40"
              r="30"
              fill="none"
              stroke="#1b8a62"
              strokeWidth="13"
              pathLength="100"
              strokeDasharray="68 32"
              transform="rotate(-90 40 40)"
            />
          </svg>
          <p>
            <span className="dot dot-in">Inflow: 68%</span>
            <span className="dot dot-out">Outflow: 32%</span>
          </p>
        </div>
        <div className="app-card">
          <p className="app-title">Top Outflows</p>
          <Stagger gap={0.1}>
            {OUTFLOWS.map(([what, from, much]) => (
              <StaggerItem key={what} className="app-row">
                <span>
                  {what}
                  <small>{from}</small>
                </span>
                <b className="is-out">{much}</b>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
      <AppNav
        items={[
          ['home', 'Home'],
          ['list', 'Transactions'],
          ['wallet', 'Accounts'],
          ['gear', 'Settings'],
        ]}
      />
    </div>
  );
}

const TILES = [
  ['Ivory Vein', 4, 148, 'ivory'],
  ['Slate Ridge', 3, 62, 'slate'],
  ['Mint Fleck', 5, 210, 'mint'],
  ['Clay Weave', 2, 8, 'clay'],
  ['Grey Drift', 4, 96, 'grey'],
  ['Forest Grid', 1, 0, 'forest'],
] as const;

export function InventoryScreen() {
  return (
    <div className="app app-stock">
      <div className="app-bar">
        <p className="app-name">Tile Warehouse</p>
        <Icon name="search" />
      </div>
      <div className="stock-tabs">
        <span className="is-on">Tiles</span>
        <span>Sanitary Ware</span>
        <span>Adhesive</span>
      </div>
      <p className="app-search">
        <Icon name="search" size={16} /> Search designs…
      </p>
      <Stagger className="stock-grid" gap={0.08}>
        {TILES.map(([name, options, boxes, look]) => (
          <StaggerItem key={name} className="stock-card">
            <i className={`tile tile-${look}`} />
            <span>
              <b>{name}</b>
              <small>
                {options} option{options === 1 ? '' : 's'}
              </small>
            </span>
            <em className={boxes === 0 ? 'is-out' : boxes <= 10 ? 'is-low' : ''}>
              {boxes} boxes
              <small>{boxes === 0 ? 'Out of stock' : boxes <= 10 ? 'Low stock' : 'In stock'}</small>
            </em>
          </StaggerItem>
        ))}
      </Stagger>
      <AppNav
        items={[
          ['tiles', 'Stock'],
          ['list', 'Ledger'],
          ['gear', 'Settings'],
          ['search', 'Search'],
        ]}
      />
    </div>
  );
}

const APPS: [string, string, boolean][] = [
  ['Torch', 'Blocked', true],
  ['Photo editor', 'Blocked', true],
  ['Maps', 'Internet allowed', false],
  ['Email', 'Internet allowed', false],
  ['Calendar', 'Internet allowed', false],
];

export function AppWallScreen() {
  return (
    <div className="app">
      <div className="app-body wall">
        <p className="app-name">Installed Apps</p>
        <p className="app-small">One click to turn internet on or off per app</p>
        <p className="app-search">
          <Icon name="search" size={16} /> Search apps
        </p>
        <Stagger gap={0.1}>
          {APPS.map(([name, state, blocked]) => (
            <StaggerItem key={name} className={`wall-app${blocked ? ' is-blocked' : ''}`}>
              <i className="wall-icon">{name[0]}</i>
              <span>
                <b>{name}</b>
                <small>{state}</small>
              </span>
              <i className={`switch${blocked ? ' is-on' : ''}`} />
              {blocked && (
                <p>
                  <em className="is-on">All</em>
                  <em>Wi-Fi</em>
                  <em>Mobile</em>
                </p>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </div>
      <AppNav
        on={1}
        items={[
          ['shield', 'Home'],
          ['apps', 'Apps'],
          ['gear', 'Settings'],
        ]}
      />
    </div>
  );
}

const THREADS: [string, string, string, number][] = [
  ['Asha', 'Reached home, call you later', '18:42', 2],
  ['My bank', 'Your account XX4821 was credited', '17:05', 1],
  ['Courier', 'Your parcel is out for delivery', '15:30', 0],
  ['School', 'The parents’ meeting is on Friday', '12:11', 0],
  ['Rahul', 'Sending the photos tonight', '11:48', 0],
  ['Electricity', 'Your bill is ready to view', '09:20', 0],
];

export function SynapseScreen() {
  return (
    <div className="app">
      <div className="app-bar">
        <img src={synapseIcon} alt="" width={30} height={30} />
        <p className="app-name">Synapse</p>
        <Icon name="search" />
      </div>
      <Stagger className="app-body sms" gap={0.1}>
        {THREADS.map(([name, last, time, n]) => (
          <StaggerItem key={name} className="app-row">
            <i className="sms-face">{name[0]}</i>
            <span>
              {name}
              <small>{last}</small>
            </span>
            <em>
              {time}
              {n > 0 && <b>{n}</b>}
            </em>
          </StaggerItem>
        ))}
      </Stagger>
      <i className="sms-new">
        <Icon name="pen" size={22} />
      </i>
      <AppNav
        items={[
          ['chat', 'Messages'],
          ['folder', 'Groups'],
        ]}
      />
    </div>
  );
}
