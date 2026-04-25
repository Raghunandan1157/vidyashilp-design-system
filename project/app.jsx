/* Main app: login, role routing, shell (topbar + sidebar + main). */

const { useState: useStateA, useEffect: useEffectA, useMemo: useMemoA } = React;

/* --------- tiny hash router --------- */
const parseHash = () => {
  const h = (location.hash || '#login').replace(/^#\/?/, '');
  const [path, query=''] = h.split('?');
  const parts = path.split('/').filter(Boolean);
  const q = {};
  query.split('&').forEach(kv => { if (kv) { const [k,v] = kv.split('='); q[k] = decodeURIComponent(v||''); } });
  return { path: parts.join('/') || 'login', parts, query: q };
};
const goto = (p) => { location.hash = p; };

/* --------- Login --------- */
const LoginPage = ({ onLogin }) => {
  const [role, setRole] = useStateA('admin');
  const [email, setEmail] = useStateA('priyer@vis.edu.in');
  const [pwd, setPwd] = useStateA('••••••••');

  useEffectA(() => {
    const presets = {
      admin:   'priyer@vis.edu.in',
      teacher: 'rkumar@vis.edu.in',
      student: 'aarav.s@vis.edu.in',
    };
    setEmail(presets[role]);
  }, [role]);

  const submit = (e) => { e.preventDefault(); onLogin(role); };

  return (
    <div className="login">
      <div className="login__hero">
        <div className="login__hero-pattern"/>
        <div style={{position:'relative', display:'flex', flexDirection:'column', height:'100%'}}>
          <div className="row" style={{gap:12, marginBottom:40}}>
            <div style={{width:44, height:44, borderRadius:10, background:'#fff', color:'var(--primary)', display:'grid', placeItems:'center', fontWeight:800, fontSize:18, letterSpacing:'-0.02em'}}>V</div>
            <div>
              <div style={{fontWeight:700, fontSize:15}}>Vidyashilp International School</div>
              <div style={{fontSize:12, opacity:0.8}}>School OS · 2025–26</div>
            </div>
          </div>

          <div style={{marginTop:'auto'}}>
            <div style={{fontSize:36, fontWeight:700, letterSpacing:'-0.02em', lineHeight:1.15, maxWidth:480, marginBottom:16}}>
              One home for every part of school life.
            </div>
            <div style={{fontSize:14.5, opacity:0.85, maxWidth:440, lineHeight:1.6}}>
              Admissions, attendance, report cards, farewells and everything between — from the moment a student joins to the day they walk out of Class 10.
            </div>

            <div style={{marginTop:40, display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:14, maxWidth:520}}>
              {[
                {n:'1,284', l:'Students'},
                {n:'78',    l:'Teachers'},
                {n:'42 yrs', l:'Since 1984'},
              ].map(s => (
                <div key={s.l} style={{padding:'14px 16px', background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.18)', borderRadius:12, backdropFilter:'blur(6px)'}}>
                  <div style={{fontSize:22, fontWeight:700, letterSpacing:'-0.01em'}}>{s.n}</div>
                  <div style={{fontSize:12, opacity:0.8}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="login__form-wrap">
        <form className="login__form" onSubmit={submit}>
          <h1 style={{fontSize:26, fontWeight:700, letterSpacing:'-0.015em', margin:'0 0 6px'}}>Welcome back</h1>
          <div className="muted" style={{fontSize:13.5, marginBottom:28}}>Sign in to continue to Vidyashilp School OS</div>

          <div className="t-micro" style={{marginBottom:8}}>I am signing in as</div>
          <div className="stack" style={{gap:8, marginBottom:22}}>
            {[
              {k:'admin',   icon:'shield', color:'var(--admin)',   title:'Administrator',  sub:'Principal, office & operations'},
              {k:'teacher', icon:'book',   color:'var(--teacher)', title:'Teacher',         sub:'Classroom, marks & remarks'},
              {k:'student', icon:'graduation', color:'var(--student)', title:'Student',     sub:'My classes, work & journey'},
            ].map(r => (
              <button type="button" key={r.k} className={`role-card ${role===r.k?'selected':''}`} onClick={()=>setRole(r.k)}>
                <div className="role-card__icon" style={{background: r.color}}><Icon name={r.icon} size={18}/></div>
                <div style={{flex:1}}>
                  <div className="role-card__title">{r.title}</div>
                  <div className="role-card__sub">{r.sub}</div>
                </div>
                {role===r.k && <Icon name="checkCircle" size={18} style={{color:'var(--primary)'}}/>}
              </button>
            ))}
          </div>

          <div className="field" style={{marginBottom:12}}>
            <label className="field__label">Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)}/>
          </div>
          <div className="field" style={{marginBottom:6}}>
            <label className="field__label">Password</label>
            <input className="input" type="password" value={pwd} onChange={e=>setPwd(e.target.value)}/>
          </div>
          <div className="row" style={{marginBottom:20}}>
            <label className="checkbox"><input type="checkbox"/> Keep me signed in</label>
            <span className="spacer"/>
            <a href="#" style={{fontSize:12.5, color:'var(--primary)', fontWeight:600}}>Forgot password?</a>
          </div>

          <Button variant="primary" size="lg" block type="submit" iconRight="arrowRight">Sign in</Button>

          <div style={{textAlign:'center', fontSize:12, color:'var(--fg-faint)', marginTop:24, lineHeight:1.6}}>
            Parents, please use the existing <a href="#" style={{color:'var(--primary)', fontWeight:600}}>Vidyashilp Parent Portal</a>.<br/>
            Trouble signing in? Contact the school office at <span className="t-mono">admin@vis.edu.in</span>.
          </div>
        </form>
      </div>
    </div>
  );
};

/* --------- Sidebars per role --------- */
const SIDEBAR_ITEMS = {
  admin: [
    { group: 'Overview' },
    { key: 'admin/dashboard', label: 'Dashboard', icon: 'home' },
    { key: 'admin/audit',     label: 'Activity log', icon: 'list' },
    { group: 'People' },
    { key: 'admin/admissions', label: 'Admissions', icon: 'clipboardCheck', count: 4 },
    { key: 'admin/students',   label: 'Students', icon: 'users' },
    { key: 'admin/teachers',   label: 'Teachers', icon: 'briefcase' },
    { group: 'Operations' },
    { key: 'admin/fees',          label: 'Fees', icon: 'wallet' },
    { key: 'admin/announcements', label: 'Announcements', icon: 'megaphone' },
    { key: 'admin/templates',     label: 'Auto messages', icon: 'sparkles' },
  ],
  teacher: [
    { group: 'My day' },
    { key: 'teacher/dashboard',  label: 'Dashboard', icon: 'home' },
    { key: 'teacher/timetable',  label: 'Timetable', icon: 'calendar' },
    { group: 'Classroom' },
    { key: 'teacher/attendance', label: 'Attendance', icon: 'clipboardCheck' },
    { key: 'teacher/marks',      label: 'Marks', icon: 'fileText' },
    { key: 'teacher/homework',   label: 'Homework', icon: 'clipboard' },
    { key: 'teacher/remarks',    label: 'Remarks', icon: 'edit' },
    { group: 'Communication' },
    { key: 'teacher/messages',   label: 'Messages', icon: 'mail', count: 3 },
    { group: 'Me' },
    { key: 'teacher/leave',      label: 'Leave & payroll', icon: 'briefcase' },
  ],
  student: [
    { group: 'My day' },
    { key: 'student/dashboard',  label: 'Dashboard', icon: 'home' },
    { key: 'student/timetable',  label: 'Timetable', icon: 'calendar' },
    { group: 'My work' },
    { key: 'student/marks',      label: 'Report card', icon: 'fileText' },
    { key: 'student/attendance', label: 'Attendance', icon: 'clipboardCheck' },
    { key: 'student/homework',   label: 'Homework', icon: 'clipboard', count: 3 },
    { group: 'School life' },
    { key: 'student/circulars',  label: 'Circulars', icon: 'megaphone' },
    { key: 'student/gallery',    label: 'Class gallery', icon: 'image' },
    { key: 'student/messages',   label: 'Messages', icon: 'mail', count: 1 },
    { group: 'My story' },
    { key: 'student/journey',    label: 'My journey', icon: 'sparkles' },
  ],
};

const ROLE_META = {
  admin:   { name: 'Dr. Prakash Iyer',  sub: 'Principal',        color: 'var(--admin)',   label: 'Admin'   },
  teacher: { name: 'Mr. Ramesh Kumar', sub: 'Mathematics · 8-A', color: 'var(--teacher)', label: 'Teacher' },
  student: { name: 'Aarav Sharma',     sub: 'Class 8-A · Roll 15', color: 'var(--student)', label: 'Student' },
};

const Sidebar = ({ role, current, onNavigate, onSwitchRole }) => {
  const items = SIDEBAR_ITEMS[role];
  const me = ROLE_META[role];

  return (
    <div className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__brand-mark">V</div>
        <div className="sidebar__brand-text">
          <div className="sidebar__brand-title">Vidyashilp</div>
          <div className="sidebar__brand-sub">School OS</div>
        </div>
      </div>

      <button className="sidebar__role-switch" onClick={onSwitchRole}>
        <div className={`role-chip ${role}`}>{me.label[0]}</div>
        <div style={{flex:1, minWidth:0}}>
          <div style={{fontSize:12.5, fontWeight:600}}>{me.label} view</div>
          <div style={{fontSize:11, color:'var(--fg-faint)'}}>Switch portal</div>
        </div>
        <Icon name="chevronDown" size={14} style={{color:'var(--fg-faint)'}}/>
      </button>

      <nav className="sidebar__nav">
        {items.map((it, i) => it.group ? (
          <div key={'g'+i} className="sidebar__group-label">{it.group}</div>
        ) : (
          <button key={it.key} className={`nav-item ${current.startsWith(it.key)?'active':''}`} onClick={()=>onNavigate(it.key)}>
            <Icon name={it.icon}/>
            <span>{it.label}</span>
            {it.count && <span className="count">{it.count}</span>}
          </button>
        ))}
      </nav>

      <div className="sidebar__user">
        <Avatar name={me.name} color={me.color}/>
        <div style={{flex:1, minWidth:0}}>
          <div style={{fontSize:12.5, fontWeight:600, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{me.name}</div>
          <div style={{fontSize:11, color:'var(--fg-faint)', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{me.sub}</div>
        </div>
        <Button variant="ghost" size="sm" icon="logout" onClick={()=>{location.hash='login';}}/>
      </div>
    </div>
  );
};

const Topbar = ({ role, current, onOpenCommand, onSwitchRole }) => {
  const parts = current.split('/');
  const item = (SIDEBAR_ITEMS[role] || []).find(i => i.key === current) ||
               (SIDEBAR_ITEMS[role] || []).find(i => i.key && current.startsWith(i.key));
  const label = item?.label || parts[1] || '—';
  return (
    <div className="topbar">
      <div className="topbar__breadcrumb">
        <span style={{textTransform:'capitalize'}}>{ROLE_META[role].label}</span>
        <Icon name="chevronRight" size={12} className="sep"/>
        <span className="current">{label}</span>
      </div>
      <div className="topbar__search">
        <input className="input input--search" placeholder="Search students, classes, circulars…" onFocus={onOpenCommand}/>
      </div>
      <div className="topbar__actions">
        <Button variant="ghost" size="sm" icon="bell"/>
        <Button variant="ghost" size="sm" icon="settings"/>
        <Button variant="ghost" size="sm" icon="users" onClick={onSwitchRole}>Switch role</Button>
      </div>
    </div>
  );
};

/* --------- App root --------- */
const App = () => {
  const [route, setRoute] = useStateA(parseHash());
  const [role, setRole]   = useStateA('admin');
  const [modal, setModal] = useStateA(null);
  const [toasts, setToasts] = useStateA([]);

  useEffectA(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    if (!location.hash || location.hash === '#') location.hash = 'login';
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const nav = (p) => { location.hash = p; };
  const login = (r) => { setRole(r); nav(`${r}/dashboard`); };
  const switchRole = () => nav('login');

  const toast = (msg, kind='info') => {
    const id = Date.now() + Math.random();
    setToasts(ts => [...ts, {id, msg, kind}]);
    setTimeout(() => setToasts(ts => ts.filter(t => t.id !== id)), 3200);
  };

  const openModal = (spec) => {
    if (typeof spec === 'string') setModal({type: spec});
    else setModal(spec);
  };
  const closeModal = () => setModal(null);

  // login screen
  if (route.path === 'login') return <><LoginPage onLogin={login}/><Toast toasts={toasts}/></>;

  const current = route.path;
  const activeRole = current.split('/')[0];
  const effectiveRole = ['admin','teacher','student'].includes(activeRole) ? activeRole : role;

  const renderPage = () => {
    const variant = route.query.v || 'overview';
    switch (current) {
      // admin
      case 'admin/dashboard':    return <AdminDashboard variant={variant} goto={nav} openModal={openModal}/>;
      case 'admin/admissions':   return <AdminAdmissions openModal={openModal}/>;
      case 'admin/students':     return <AdminStudents openModal={openModal}/>;
      case 'admin/teachers':     return <AdminTeachers openModal={openModal}/>;
      case 'admin/fees':         return <AdminFees/>;
      case 'admin/announcements':return <AdminAnnouncements openModal={openModal} toast={toast}/>;
      case 'admin/templates':    return <AdminTemplates openModal={openModal}/>;
      case 'admin/audit':        return <AdminAudit/>;
      // teacher
      case 'teacher/dashboard':  return <TeacherDashboard goto={nav} toast={toast}/>;
      case 'teacher/timetable':  return <StudentTimetable/>; // re-use view
      case 'teacher/attendance': return <TeacherAttendance toast={toast}/>;
      case 'teacher/marks':      return <TeacherMarks toast={toast}/>;
      case 'teacher/homework':   return <TeacherHomework toast={toast}/>;
      case 'teacher/remarks':    return <TeacherRemarks toast={toast}/>;
      case 'teacher/messages':   return <TeacherMessages/>;
      case 'teacher/leave':      return <TeacherLeave/>;
      // student
      case 'student/dashboard':  return <StudentDashboard goto={nav} openModal={openModal}/>;
      case 'student/timetable':  return <StudentTimetable/>;
      case 'student/marks':      return <StudentMarks/>;
      case 'student/attendance': return <StudentAttendance/>;
      case 'student/homework':   return <StudentHomework toast={toast}/>;
      case 'student/circulars':  return <StudentCirculars/>;
      case 'student/gallery':    return <StudentGallery/>;
      case 'student/messages':   return <StudentMessages/>;
      case 'student/journey':    return <StudentJourney openModal={openModal}/>;
      default: return (
        <div className="page"><div className="empty"><div className="empty__icon"><Icon name="info"/></div>Page not found · <a href="#admin/dashboard" style={{color:'var(--primary)', fontWeight:600}}>go home</a></div></div>
      );
    }
  };

  return (
    <>
      <div className="app-shell">
        <div className="app-topbar"><Topbar role={effectiveRole} current={current} onOpenCommand={()=>{}} onSwitchRole={switchRole}/></div>
        <div className="app-sidebar"><Sidebar role={effectiveRole} current={current} onNavigate={nav} onSwitchRole={switchRole}/></div>
        <div className="app-main">{renderPage()}</div>
      </div>

      {modal?.type === 'new-admission'      && <NewAdmissionModal onClose={closeModal} toast={toast}/>}
      {modal?.type === 'new-teacher'        && <NewTeacherModal onClose={closeModal} toast={toast}/>}
      {modal?.type === 'promote'            && <PromoteModal onClose={closeModal} toast={toast}/>}
      {modal?.type === 'compose-farewell'   && <FarewellModal onClose={closeModal} toast={toast}/>}
      {modal?.type === 'compose-announcement'&& <AnnounceModal onClose={closeModal} toast={toast}/>}
      {modal?.type === 'student-journey'    && <JourneyModal id={modal.id} onClose={closeModal}/>}
      {modal?.type === 'admission-detail'   && <AdmissionDetailModal id={modal.id} onClose={closeModal} toast={toast}/>}

      <Toast toasts={toasts}/>
    </>
  );
};

// Mounting is gated by auth.js. After Supabase login + data fetch,
// auth.js calls window.__bootApp() to render the app.
window.__bootApp = () => {
  // Skip the in-app role-pick login screen — Supabase already authenticated us.
  // App's hash router defaults to '#login' if hash is empty; redirect to dashboard.
  if (!location.hash || location.hash === '#' || location.hash === '#login') {
    location.hash = 'admin/dashboard';
  }
  const rootEl = document.getElementById('root');
  // Clear the vanilla login screen rendered by auth.js before mounting React.
  rootEl.innerHTML = '';
  const root = ReactDOM.createRoot(rootEl);
  root.render(<App/>);
};
