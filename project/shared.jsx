/* Shared UI primitives and icons for the Vidyashilp School OS prototype. */

/* ---------- Icons (inline SVG, Lucide-style stroke) ---------- */
const Icon = ({ name, size = 16, className = '', ...p }) => {
  const s = size;
  const props = {
    width: s, height: s, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round',
    strokeLinejoin: 'round', className, ...p,
  };
  const paths = {
    home: <><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    user: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    graduation: <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    book: <><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></>,
    calendar: <><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    mail: <><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 5L2 7"/></>,
    bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
    settings: <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></>,
    search: <><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></>,
    plus: <><path d="M5 12h14M12 5v14"/></>,
    check: <><polyline points="20 6 9 17 4 12"/></>,
    checkCircle: <><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></>,
    x: <><path d="M18 6 6 18M6 6l12 12"/></>,
    chevronRight: <><polyline points="9 18 15 12 9 6"/></>,
    chevronLeft: <><polyline points="15 18 9 12 15 6"/></>,
    chevronDown: <><polyline points="6 9 12 15 18 9"/></>,
    arrowRight: <><path d="M5 12h14M12 5l7 7-7 7"/></>,
    arrowUp: <><path d="M12 19V5M5 12l7-7 7 7"/></>,
    arrowDown: <><path d="M12 5v14M19 12l-7 7-7-7"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    clipboard: <><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></>,
    clipboardCheck: <><rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></>,
    fileText: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></>,
    image: <><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></>,
    megaphone: <><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></>,
    trending: <><path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/></>,
    creditCard: <><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></>,
    wallet: <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></>,
    sparkles: <><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9z"/><path d="M5 3v4M19 17v4M3 5h4M17 19h4"/></>,
    heart: <><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></>,
    gift: <><path d="M20 12v10H4V12"/><rect width="20" height="5" x="2" y="7"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></>,
    cake: <><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20M7 8v3M12 8v3M17 8v3M7 4h.01M12 4h.01M17 4h.01"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></>,
    login: <><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/></>,
    eye: <><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/></>,
    paperclip: <><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 17.99 8.8l-8.56 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></>,
    filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></>,
    edit: <><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4z"/></>,
    trash: <><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>,
    eye2: <><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7"/><circle cx="12" cy="12" r="3"/></>,
    star: <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></>,
    award: <><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 22 12 19 17 22 15.79 13.88"/></>,
    briefcase: <><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></>,
    layout: <><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/></>,
    grid: <><rect width="7" height="7" x="3" y="3"/><rect width="7" height="7" x="14" y="3"/><rect width="7" height="7" x="14" y="14"/><rect width="7" height="7" x="3" y="14"/></>,
    bar: <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    pie: <><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></>,
    list: <><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></>,
    messageCircle: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
    lock: <><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    menu: <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    alert: <><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    palette: <><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/></>,
  };
  return <svg {...props}>{paths[name] || null}</svg>;
};

/* ---------- Button ---------- */
const Button = ({ children, variant = 'primary', size, icon, iconRight, block, className = '', ...rest }) => {
  const cls = [
    'btn',
    `btn--${variant}`,
    size && `btn--${size}`,
    block && 'btn--block',
    className,
  ].filter(Boolean).join(' ');
  return (
    <button className={cls} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  );
};

/* ---------- Card ---------- */
const Card = ({ title, action, children, className = '', pad = true, ...rest }) => (
  <div className={`card ${className}`} {...rest}>
    {title && (
      <div className="card__header">
        <h3 className="card__title">{title}</h3>
        {action}
      </div>
    )}
    {pad ? <div className="card__body">{children}</div> : children}
  </div>
);

/* ---------- Badge ---------- */
const Badge = ({ children, color = 'slate', dot = false }) => (
  <span className={`badge badge--${color} ${dot ? 'badge--dot' : ''}`}>{children}</span>
);

/* ---------- Avatar ---------- */
const initialsOf = (name) =>
  name.split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();

const Avatar = ({ name, size = 'md', color, img }) => {
  const cls = `avatar ${size !== 'md' ? `avatar--${size}` : ''}`;
  const style = color ? { background: color, color: '#fff' } : undefined;
  if (img) return <div className={cls}><img src={img} alt={name} /></div>;
  return <div className={cls} style={style}>{initialsOf(name)}</div>;
};

/* ---------- Person cell ---------- */
const Person = ({ name, sub, color, avatar, img }) => (
  <div className="person">
    <Avatar name={avatar || name} color={color} img={img} />
    <div style={{minWidth:0}}>
      <div className="person__name" style={{whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{name}</div>
      {sub && <div className="person__sub">{sub}</div>}
    </div>
  </div>
);

/* ---------- Segmented control ---------- */
const Segmented = ({ options, value, onChange }) => (
  <div className="segmented">
    {options.map(o => {
      const v = typeof o === 'string' ? o : o.value;
      const label = typeof o === 'string' ? o : o.label;
      return (
        <button key={v} className={v === value ? 'active' : ''} onClick={() => onChange(v)}>{label}</button>
      );
    })}
  </div>
);

/* ---------- KPI card ---------- */
const Spark = ({ points, color = 'var(--primary)' }) => {
  const w = 90, h = 40;
  const max = Math.max(...points), min = Math.min(...points);
  const norm = (v, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - ((v - min) / Math.max(1, max - min)) * (h - 4) - 2;
    return [x, y];
  };
  const d = points.map((v, i) => {
    const [x, y] = norm(v, i);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const area = `${d} L${w},${h} L0,${h} Z`;
  const gid = 'sg' + Math.random().toString(36).slice(2, 7);
  return (
    <svg className="kpi__spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`}/>
      <path d={d} fill="none" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
};

const Kpi = ({ label, value, unit, delta, deltaDir = 'up', spark, sparkColor, accent }) => (
  <div className="kpi">
    <div className="kpi__label">{label}</div>
    <div className="kpi__value" style={accent ? {color: accent} : null}>
      {value}
      {unit && <span className="unit">{unit}</span>}
    </div>
    {delta && (
      <div className={`kpi__delta ${deltaDir}`}>
        <Icon name={deltaDir === 'up' ? 'arrowUp' : 'arrowDown'} size={12}/>
        {delta}
      </div>
    )}
    {spark && <Spark points={spark} color={sparkColor || accent || 'var(--primary)'}/>}
  </div>
);

/* ---------- Progress ---------- */
const Progress = ({ value, max = 100, variant }) => (
  <div className={`progress ${variant || ''}`}>
    <div style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
  </div>
);

/* ---------- Modal ---------- */
const Modal = ({ title, children, onClose, footer, size }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className={`modal ${size ? `modal--${size}` : ''}`} onClick={e => e.stopPropagation()}>
      <div className="modal__header">
        <h3 className="modal__title">{title}</h3>
        <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
      </div>
      <div className="modal__body">{children}</div>
      {footer && <div className="modal__footer">{footer}</div>}
    </div>
  </div>
);

/* ---------- Stepper ---------- */
const Stepper = ({ steps, current }) => (
  <div className="stepper">
    {steps.map((s, i) => {
      const cls = i < current ? 'done' : i === current ? 'active' : '';
      return (
        <div key={i} className={`stepper__step ${cls}`}>
          <div className="stepper__num">{i < current ? <Icon name="check" size={12}/> : i + 1}</div>
          <div className="stepper__label">{s}</div>
        </div>
      );
    })}
  </div>
);

/* ---------- Toast stack ---------- */
const Toast = ({ toasts }) => (
  <div className="toast-stack">
    {toasts.map(t => (
      <div key={t.id} className={`toast ${t.kind || 'info'}`}>
        <Icon name={t.kind === 'success' ? 'checkCircle' : t.kind === 'warning' ? 'alert' : 'info'} size={16}/>
        {t.msg}
      </div>
    ))}
  </div>
);

/* ---------- Simple bar chart ---------- */
const BarChart = ({ data, height = 160, color = 'var(--primary)' }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{display:'flex', alignItems:'flex-end', gap:8, height, padding:'0 4px'}}>
      {data.map((d, i) => {
        const h = (d.value / max) * (height - 28);
        return (
          <div key={i} style={{flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:6, minWidth:0}}>
            <div style={{fontSize:10.5, fontWeight:600, color:'var(--fg-muted)'}}>{d.value}</div>
            <div style={{width:'100%', height:h, background: d.color || color, borderRadius:'4px 4px 0 0', minHeight:2, opacity: d.dim ? 0.35 : 1}}/>
            <div style={{fontSize:10.5, color:'var(--fg-faint)', whiteSpace:'nowrap'}}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );
};

/* ---------- Donut ---------- */
const Donut = ({ segments, size = 120, thickness = 16, centerLabel, centerSub }) => {
  const r = size / 2 - thickness / 2;
  const C = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0);
  let off = 0;
  return (
    <div style={{position:'relative', width:size, height:size}}>
      <svg width={size} height={size} style={{transform:'rotate(-90deg)'}}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg-raised)" strokeWidth={thickness}/>
        {segments.map((s, i) => {
          const len = (s.value / total) * C;
          const dasharray = `${len} ${C - len}`;
          const el = (
            <circle key={i} cx={size/2} cy={size/2} r={r} fill="none"
              stroke={s.color} strokeWidth={thickness}
              strokeDasharray={dasharray} strokeDashoffset={-off}/>
          );
          off += len;
          return el;
        })}
      </svg>
      {centerLabel && (
        <div style={{position:'absolute', inset:0, display:'grid', placeItems:'center', textAlign:'center'}}>
          <div>
            <div style={{fontSize:20, fontWeight:700, letterSpacing:'-0.01em'}}>{centerLabel}</div>
            {centerSub && <div style={{fontSize:11, color:'var(--fg-faint)'}}>{centerSub}</div>}
          </div>
        </div>
      )}
    </div>
  );
};

/* Export everything */
Object.assign(window, {
  Icon, Button, Card, Badge, Avatar, Person, Segmented,
  Spark, Kpi, Progress, Modal, Stepper, Toast,
  BarChart, Donut, initialsOf,
});
