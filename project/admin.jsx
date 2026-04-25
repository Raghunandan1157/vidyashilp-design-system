/* Admin / Principal portal — all sections.
   Uses shared primitives + VDB data. */

const { useState, useMemo, useEffect } = React;

/* ===================== Admin Dashboard ===================== */
const AdminDashboard = ({ variant = 'overview', goto, openModal }) => {
  const { students, teachers, admissions, auditLog } = VDB;
  const totalStudents = students.length * 60; // scale to school size for display
  const totalTeachers = teachers.length * 5;

  const kpis = [
    { label: 'Students', value: '1,284', unit: 'enrolled', delta: '+38 this term', deltaDir: 'up', spark: [1200,1215,1230,1248,1260,1275,1284], accent: 'var(--primary)' },
    { label: 'Teachers', value: '78', delta: '+3 this term', deltaDir: 'up', spark: [70,72,73,75,76,77,78], accent: 'var(--teacher)' },
    { label: 'Avg. attendance', value: '93.4', unit: '%', delta: '+1.2 pts', deltaDir: 'up', spark: [88,89,91,90,92,93,93.4], accent: 'var(--success)' },
    { label: 'Fees collected', value: '₹2.48', unit: 'Cr · term 3', delta: '86% of due', deltaDir: 'up', spark: [1.2,1.5,1.8,2.0,2.2,2.35,2.48], accent: 'var(--warning)' },
  ];

  const attendanceBars = [
    { label: 'Nur', value: 96 }, { label: 'LKG', value: 95 }, { label: 'UKG', value: 94 },
    { label: '1', value: 94 }, { label: '2', value: 93 }, { label: '3', value: 93 },
    { label: '4', value: 92 }, { label: '5', value: 93 }, { label: '6', value: 92 },
    { label: '7', value: 91 }, { label: '8', value: 93 }, { label: '9', value: 92, color: 'var(--warning)' }, { label: '10', value: 95, color: 'var(--success)' },
  ];

  const donutSegments = [
    { label: 'Paid',    value: 86, color: 'var(--success)' },
    { label: 'Partial', value: 8,  color: 'var(--warning)' },
    { label: 'Overdue', value: 6,  color: 'var(--danger)'  },
  ];

  const pendingApps = admissions.filter(a => a.status === 'pending' || a.status === 'review' || a.status === 'interview');

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Welcome back, Dr. Prakash</h1>
          <div className="page__subtitle">Here's what's happening across Vidyashilp today · Friday, 24 April 2026</div>
        </div>
        <div className="row">
          <Segmented
            value={variant}
            onChange={v => goto('admin/dashboard?v=' + v)}
            options={[{value:'overview', label:'Overview'}, {value:'academic', label:'Academic focus'}]}
          />
          <Button variant="primary" icon="plus" onClick={() => openModal('new-admission')}>New admission</Button>
        </div>
      </div>

      <div className="kpi-grid">
        {kpis.map((k, i) => <Kpi key={i} {...k}/>)}
      </div>

      {variant === 'overview' ? (
        <div className="grid grid-12" style={{marginBottom: 16}}>
          <Card title="Attendance by class · this week" className="span-8" style={{gridColumn:'span 8'}}
                action={<Segmented value="week" onChange={()=>{}} options={[{value:'week',label:'Week'},{value:'month',label:'Month'},{value:'term',label:'Term'}]} />}>
            <BarChart data={attendanceBars.map(b => ({...b, color: b.color || 'var(--primary-500)'}))} height={200}/>
            <div className="row" style={{marginTop:14, gap:18, fontSize:12}}>
              <span className="row" style={{gap:6}}><span className="dot dot--primary"/>Average</span>
              <span className="row" style={{gap:6}}><span className="dot dot--success"/>Top: Class 10 (95%)</span>
              <span className="row" style={{gap:6}}><span className="dot dot--warning"/>Watch: Class 9 (91%)</span>
            </div>
          </Card>

          <Card title="Fee collection · Term 3" className="span-4" style={{gridColumn:'span 4'}}>
            <div style={{display:'flex', alignItems:'center', gap:24, padding:'8px 0 12px'}}>
              <Donut segments={donutSegments} centerLabel="86%" centerSub="collected"/>
              <div style={{flex:1}} className="stack" data-gap="12" >
                {donutSegments.map(s => (
                  <div key={s.label} className="row" style={{gap:8, marginBottom:10}}>
                    <span className="dot" style={{background: s.color}}/>
                    <span style={{flex:1, fontSize:13}}>{s.label}</span>
                    <span style={{fontWeight:600, fontSize:13}}>{s.value}%</span>
                  </div>
                ))}
              </div>
            </div>
            <Button variant="ghost" size="sm" block iconRight="arrowRight" onClick={() => goto('admin/fees')}>Open fee dashboard</Button>
          </Card>
        </div>
      ) : (
        <div className="grid grid-12" style={{marginBottom:16}}>
          <Card title="Subject performance · mid-term" style={{gridColumn:'span 8'}}>
            <BarChart height={200} data={[
              {label:'Math', value:82}, {label:'Eng', value:86}, {label:'Sci', value:88},
              {label:'SST', value:79}, {label:'Hindi', value:81}, {label:'CS', value:91},
              {label:'Kan', value:84}, {label:'PE', value:94, color:'var(--success)'}
            ]}/>
          </Card>
          <Card title="Top classes" style={{gridColumn:'span 4'}}>
            <div className="stack">
              {[
                {cls:'10-A', avg:89, color:'var(--success)'},
                {cls:'8-A',  avg:86, color:'var(--primary)'},
                {cls:'7-A',  avg:84, color:'var(--primary)'},
                {cls:'9-B',  avg:78, color:'var(--warning)'},
              ].map(r => (
                <div key={r.cls} className="row" style={{padding:'8px 0', gap:12, borderBottom:'1px solid var(--border)'}}>
                  <div style={{fontWeight:600, width:56}}>{r.cls}</div>
                  <div style={{flex:1}}><Progress value={r.avg} variant={r.avg>=85?'success':r.avg>=80?'':'warning'}/></div>
                  <div style={{fontWeight:700, fontSize:13, width:40, textAlign:'right'}}>{r.avg}%</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <div className="grid grid-12" style={{marginBottom:16}}>
        <Card title="Admissions inbox" action={<Button variant="ghost" size="sm" iconRight="arrowRight" onClick={() => goto('admin/admissions')}>Open</Button>}
              style={{gridColumn:'span 7'}} pad={false}>
          <table className="table">
            <thead><tr><th>Applicant</th><th>Grade</th><th>Stage</th><th>Submitted</th><th style={{textAlign:'right'}}>Action</th></tr></thead>
            <tbody>
              {pendingApps.map(a => (
                <tr key={a.id} style={{cursor:'pointer'}} onClick={() => openModal({type:'admission-detail', id: a.id})}>
                  <td><Person name={a.applicant} sub={a.parent} color="var(--admin)"/></td>
                  <td>{a.grade}</td>
                  <td><AdmissionStageBadge status={a.status}/></td>
                  <td className="faint">{formatDate(a.submitted)}</td>
                  <td style={{textAlign:'right'}}>
                    <Button variant="ghost" size="sm" icon="chevronRight"/>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Today's journey triggers · auto" action={<Button variant="ghost" size="sm" onClick={()=>goto('admin/templates')}>Templates</Button>}
              style={{gridColumn:'span 5'}}>
          <div className="stack">
            <JourneyRow icon="mail" color="var(--info)" title="Welcome email sent" sub="Kabir Mehta · admission A001" time="09:42 AM"/>
            <JourneyRow icon="cake" color="var(--warning)" title="Birthday wishes sent" sub="2 students · 1 teacher today" time="08:00 AM"/>
            <JourneyRow icon="fileText" color="var(--success)" title="Report cards published" sub="Class 8-A · 32 emails" time="09:14 AM"/>
            <JourneyRow icon="graduation" color="var(--admin)" title="Farewell batch scheduled" sub="Class 10 · 58 letters · sending 14 May" time="Yesterday"/>
            <JourneyRow icon="award" color="var(--success)" title="Congratulations sent" sub="Class 10 board results · 58 students" time="2 days ago"/>
          </div>
          <hr className="hr"/>
          <Button block variant="ghost" size="sm" icon="plus" onClick={() => openModal('compose-farewell')}>Compose farewell batch</Button>
        </Card>
      </div>

      <div className="grid grid-12">
        <Card title="Recent activity" style={{gridColumn:'span 7'}} pad={false}>
          <table className="table">
            <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th></tr></thead>
            <tbody>
              {auditLog.slice(0,6).map((l,i)=> (
                <tr key={i}>
                  <td className="faint" style={{whiteSpace:'nowrap'}}>{l.time}</td>
                  <td>
                    <Badge color={l.kind==='auto'?'purple':l.kind==='admin'?'blue':'teal'} dot>
                      {l.actor}
                    </Badge>
                  </td>
                  <td style={{fontWeight:500}}>{l.action}</td>
                  <td className="muted">{l.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="Upcoming" style={{gridColumn:'span 5'}}>
          <div className="timeline">
            <TimelineItem color="primary" time="Tomorrow · 9:00 AM" title="Board meeting" desc="Quarterly review with trustees, Library Hall."/>
            <TimelineItem color="warning" time="Apr 28" title="Mid-term result release" desc="All classes — auto report card emails."/>
            <TimelineItem color="purple" time="May 14" title="Class 10 farewell" desc="Auto farewell letters scheduled. 58 students."/>
            <TimelineItem color="muted" time="Jun 4" title="New academic year" desc="Auto-promotion triggers for 1,226 students."/>
          </div>
        </Card>
      </div>
    </div>
  );
};

const JourneyRow = ({ icon, color, title, sub, time }) => (
  <div className="row" style={{gap:12, padding:'8px 0', borderBottom:'1px solid var(--border)'}}>
    <div style={{width:32, height:32, borderRadius:9, background:`color-mix(in oklab, ${color} 12%, white)`, color, display:'grid', placeItems:'center', flexShrink:0}}>
      <Icon name={icon}/>
    </div>
    <div style={{flex:1, minWidth:0}}>
      <div style={{fontSize:13, fontWeight:600}}>{title}</div>
      <div style={{fontSize:11.5, color:'var(--fg-faint)'}}>{sub}</div>
    </div>
    <div style={{fontSize:11, color:'var(--fg-faint)'}}>{time}</div>
  </div>
);

const TimelineItem = ({ color='primary', time, title, desc, children }) => (
  <div className="timeline__item">
    <div className={`timeline__dot ${color}`}><Icon name="check" size={10}/></div>
    <div className="timeline__time">{time}</div>
    <div className="timeline__title">{title}</div>
    {desc && <div className="timeline__desc">{desc}</div>}
    {children}
  </div>
);

const AdmissionStageBadge = ({ status }) => {
  const map = {
    pending: ['amber', 'Documents'],
    review: ['blue', 'Review'],
    interview: ['purple', 'Interview'],
    approved: ['green', 'Approved'],
    rejected: ['red', 'Rejected'],
  };
  const [color, label] = map[status] || ['slate', status];
  return <Badge color={color} dot>{label}</Badge>;
};

const formatDate = (s) => new Date(s).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });

/* ===================== Admissions Inbox ===================== */
const AdminAdmissions = ({ openModal }) => {
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');
  const rows = VDB.admissions.filter(a =>
    (tab === 'all' || a.status === tab) &&
    (!q || a.applicant.toLowerCase().includes(q.toLowerCase()) || a.parent.toLowerCase().includes(q.toLowerCase()))
  );
  const counts = {
    all: VDB.admissions.length,
    pending: VDB.admissions.filter(a => a.status==='pending').length,
    review: VDB.admissions.filter(a => a.status==='review').length,
    interview: VDB.admissions.filter(a => a.status==='interview').length,
    approved: VDB.admissions.filter(a => a.status==='approved').length,
  };

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Admissions</h1>
          <div className="page__subtitle">Review, shortlist and progress new applicants through the pipeline</div>
        </div>
        <div className="row">
          <Button variant="ghost" icon="download">Export</Button>
          <Button variant="primary" icon="plus" onClick={() => openModal('new-admission')}>Start admission</Button>
        </div>
      </div>

      <Card pad={false}>
        <div style={{padding:'12px 16px', display:'flex', gap:12, alignItems:'center', borderBottom:'1px solid var(--border)'}}>
          <Segmented value={tab} onChange={setTab} options={[
            {value:'all',label:`All · ${counts.all}`},
            {value:'pending',label:`Documents · ${counts.pending}`},
            {value:'review',label:`Review · ${counts.review}`},
            {value:'interview',label:`Interview · ${counts.interview}`},
            {value:'approved',label:`Approved · ${counts.approved}`},
          ]}/>
          <div className="spacer"/>
          <input className="input input--search" placeholder="Search applicant or parent…" value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:260}}/>
          <Button variant="ghost" icon="filter" size="sm">Filter</Button>
        </div>
        <table className="table">
          <thead><tr><th>Applicant</th><th>Grade</th><th>Parent</th><th>Stage</th><th>Submitted</th><th style={{textAlign:'right'}}>Actions</th></tr></thead>
          <tbody>
            {rows.map(a => (
              <tr key={a.id}>
                <td><Person name={a.applicant} sub={`App ${a.id} · ${a.email}`} color="var(--admin)"/></td>
                <td><Badge color="slate">Grade {a.grade}</Badge></td>
                <td>
                  <div style={{fontSize:13, fontWeight:500}}>{a.parent}</div>
                  <div className="faint" style={{fontSize:11.5}}>{a.phone}</div>
                </td>
                <td><AdmissionStageBadge status={a.status}/></td>
                <td className="faint">{formatDate(a.submitted)}</td>
                <td style={{textAlign:'right'}}>
                  <Button size="sm" variant="ghost" onClick={() => openModal({type:'admission-detail', id: a.id})}>Review</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/* ===================== Students Roster ===================== */
const AdminStudents = ({ openModal }) => {
  const [cls, setCls] = useState('all');
  const [q, setQ] = useState('');
  const rows = VDB.students.filter(s =>
    (cls === 'all' || s.cls === cls) &&
    (!q || s.name.toLowerCase().includes(q.toLowerCase()) || s.admNo.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Students</h1>
          <div className="page__subtitle">1,284 students across Pre-Primary to Class 10 · showing sample of 12</div>
        </div>
        <div className="row">
          <Button variant="ghost" icon="download">Export</Button>
          <Button variant="primary" icon="plus" onClick={() => openModal('new-admission')}>Add student</Button>
        </div>
      </div>

      <Card pad={false}>
        <div style={{padding:'12px 16px', display:'flex', gap:10, alignItems:'center', borderBottom:'1px solid var(--border)', flexWrap:'wrap'}}>
          <input className="input input--search" placeholder="Search name or admission no…" value={q} onChange={e=>setQ(e.target.value)} style={{maxWidth:280}}/>
          <select className="select" value={cls} onChange={e=>setCls(e.target.value)} style={{maxWidth:180}}>
            <option value="all">All classes</option>
            {VDB.classes.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <div className="spacer"/>
          <span className="faint" style={{fontSize:12}}>{rows.length} shown</span>
        </div>
        <table className="table">
          <thead><tr>
            <th>Student</th><th>Adm. no</th><th>Class</th><th>Attendance</th><th>Avg. marks</th><th>Status</th><th style={{textAlign:'right'}}></th>
          </tr></thead>
          <tbody>
            {rows.map(s => (
              <tr key={s.id}>
                <td><Person name={s.name} sub={s.parent} color={s.gender==='F'?'#ec4899':'#0ea5e9'}/></td>
                <td className="t-mono faint" style={{fontSize:12}}>{s.admNo}</td>
                <td><Badge color="slate">{s.cls === 'nursery'||s.cls==='lkg'||s.cls==='ukg'? s.cls.toUpperCase() : `Class ${s.cls}`} · {s.sec}</Badge></td>
                <td>
                  <div className="row" style={{gap:8}}>
                    <div style={{width:80}}><Progress value={s.attendance} variant={s.attendance>=95?'success':s.attendance>=90?'':'warning'}/></div>
                    <span style={{fontSize:12, fontWeight:600}}>{s.attendance}%</span>
                  </div>
                </td>
                <td style={{fontWeight:600}}>{s.avgMark}</td>
                <td>
                  {s.status === 'graduating'
                    ? <Badge color="purple" dot>Graduating</Badge>
                    : <Badge color="green" dot>Active</Badge>}
                </td>
                <td style={{textAlign:'right'}}>
                  <Button size="sm" variant="ghost" onClick={() => openModal({type:'student-journey', id: s.id})}>View journey</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/* ===================== Teachers Roster ===================== */
const AdminTeachers = ({ openModal }) => (
  <div className="page">
    <div className="page__header">
      <div>
        <h1 className="page__title">Teachers</h1>
        <div className="page__subtitle">78 faculty across subjects and grade levels · showing 8</div>
      </div>
      <div className="row">
        <Button variant="ghost" icon="download">Export</Button>
        <Button variant="primary" icon="plus" onClick={() => openModal('new-teacher')}>Onboard teacher</Button>
      </div>
    </div>
    <Card pad={false}>
      <table className="table">
        <thead><tr><th>Teacher</th><th>Emp. ID</th><th>Subject</th><th>Classes</th><th>Tenure</th><th>Contact</th><th style={{textAlign:'right'}}></th></tr></thead>
        <tbody>
          {VDB.teachers.map(t => (
            <tr key={t.id}>
              <td><Person name={t.name} sub={`Joined ${formatDate(t.joined)}`} color="var(--teacher)"/></td>
              <td className="t-mono faint" style={{fontSize:12}}>{t.empId}</td>
              <td><Badge color="teal">{t.subj}</Badge></td>
              <td className="muted" style={{fontSize:12.5}}>{t.classes.join(' · ')}</td>
              <td><Badge color={parseInt(t.tenure)>=10?'purple':'slate'}>{t.tenure}</Badge></td>
              <td className="muted" style={{fontSize:12}}>{t.email}</td>
              <td style={{textAlign:'right'}}>
                <Button size="sm" variant="ghost" icon="messageCircle"/>
                <Button size="sm" variant="ghost" icon="eye"/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

/* ===================== Fees ===================== */
const AdminFees = () => {
  const total = VDB.feeRows.reduce((s,r)=>s+r.due, 0);
  const collected = VDB.feeRows.reduce((s,r)=>s+r.paid, 0);
  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Fee collection</h1>
          <div className="page__subtitle">Term 3 · 2025–26</div>
        </div>
        <div className="row">
          <Button variant="ghost" icon="bell">Send reminders</Button>
          <Button variant="primary" icon="download">Download report</Button>
        </div>
      </div>

      <div className="kpi-grid" style={{gridTemplateColumns:'repeat(4, 1fr)'}}>
        <Kpi label="Total due" value={`₹${(total/100000).toFixed(2)}L`} delta="1,284 students" deltaDir="up"/>
        <Kpi label="Collected" value={`₹${(collected/100000).toFixed(2)}L`} delta={`${Math.round(collected/total*100)}% of due`} deltaDir="up" accent="var(--success)"/>
        <Kpi label="Overdue" value="₹5.4L" delta="47 students" deltaDir="down" accent="var(--danger)"/>
        <Kpi label="Partial" value="₹3.2L" delta="23 students" deltaDir="up" accent="var(--warning)"/>
      </div>

      <Card title="Recent transactions" pad={false}>
        <table className="table">
          <thead><tr><th>Student</th><th>Class</th><th>Term</th><th>Due</th><th>Paid</th><th>Status</th><th>Due date</th><th style={{textAlign:'right'}}></th></tr></thead>
          <tbody>
            {VDB.feeRows.map(r => (
              <tr key={r.id}>
                <td><Person name={r.student} color="var(--primary)"/></td>
                <td><Badge color="slate">{r.cls}</Badge></td>
                <td>{r.term}</td>
                <td className="t-mono">₹{r.due.toLocaleString('en-IN')}</td>
                <td className="t-mono" style={{fontWeight:600}}>₹{r.paid.toLocaleString('en-IN')}</td>
                <td>
                  {r.status==='paid' && <Badge color="green" dot>Paid</Badge>}
                  {r.status==='partial' && <Badge color="amber" dot>Partial</Badge>}
                  {r.status==='overdue' && <Badge color="red" dot>Overdue</Badge>}
                  {r.status==='due' && <Badge color="slate" dot>Due</Badge>}
                </td>
                <td className="faint">{formatDate(r.dueDate)}</td>
                <td style={{textAlign:'right'}}>
                  <Button size="sm" variant="ghost">Remind</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/* ===================== Announcements ===================== */
const AdminAnnouncements = ({ openModal, toast }) => (
  <div className="page">
    <div className="page__header">
      <div>
        <h1 className="page__title">Announcements</h1>
        <div className="page__subtitle">School-wide circulars broadcast to parents, students and staff</div>
      </div>
      <Button variant="primary" icon="plus" onClick={() => openModal('compose-announcement')}>New announcement</Button>
    </div>

    <div className="grid grid-2">
      {VDB.circulars.map(c => (
        <Card key={c.id} pad={false}>
          <div style={{padding:18}}>
            <div className="row" style={{marginBottom:8, gap:8}}>
              <Badge color={c.tag==='Event'?'purple': c.tag==='Important'?'red': c.tag==='Holiday'?'amber':'blue'}>{c.tag}</Badge>
              <span className="faint" style={{fontSize:11.5}}>{formatDate(c.date)} · {c.audience}</span>
            </div>
            <h3 style={{margin:'4px 0 6px', fontSize:15, fontWeight:600}}>{c.title}</h3>
            <p className="muted" style={{fontSize:13, margin:0, lineHeight:1.55}}>{c.body}</p>
          </div>
          <div style={{borderTop:'1px solid var(--border)', padding:'10px 18px', display:'flex', justifyContent:'space-between'}}>
            <span className="faint" style={{fontSize:11.5}}>Sent to 1,284 families</span>
            <div className="row" style={{gap:4}}>
              <Button size="sm" variant="ghost" icon="edit"/>
              <Button size="sm" variant="ghost" icon="megaphone" onClick={()=>toast('Resent to all families', 'success')}>Resend</Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

/* ===================== Templates ===================== */
const AdminTemplates = ({ openModal }) => (
  <div className="page">
    <div className="page__header">
      <div>
        <h1 className="page__title">Auto-message templates</h1>
        <div className="page__subtitle">Triggered automatically across a student or teacher's journey</div>
      </div>
      <Button variant="primary" icon="plus">New template</Button>
    </div>

    <Card pad={false}>
      <table className="table">
        <thead><tr><th>Template</th><th>Trigger</th><th>Channel</th><th>Last edited</th><th>Status</th><th style={{textAlign:'right'}}></th></tr></thead>
        <tbody>
          {VDB.autoTemplates.map(t => (
            <tr key={t.id}>
              <td>
                <div style={{fontWeight:600}}>{t.name}</div>
                <div className="faint" style={{fontSize:11.5}}>Signed by principal · variables: student, class, teachers</div>
              </td>
              <td><Badge color="purple" dot>{t.event}</Badge></td>
              <td className="muted" style={{fontSize:12.5}}>{t.channel}</td>
              <td className="faint">{t.lastEdited}</td>
              <td>{t.active ? <Badge color="green" dot>Active</Badge> : <Badge color="slate" dot>Paused</Badge>}</td>
              <td style={{textAlign:'right'}}>
                {t.id === 'tpl-farewell'
                  ? <Button size="sm" variant="primary" onClick={() => openModal('compose-farewell')}>Preview</Button>
                  : <Button size="sm" variant="ghost" icon="edit"/>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

/* ===================== Audit log ===================== */
const AdminAudit = () => (
  <div className="page">
    <div className="page__header">
      <div>
        <h1 className="page__title">Activity log</h1>
        <div className="page__subtitle">Every action taken on the platform — automations, admin overrides, teacher posts</div>
      </div>
      <div className="row">
        <select className="select" style={{minWidth:160}}>
          <option>All actors</option><option>Automations</option><option>Admins</option><option>Teachers</option>
        </select>
        <Button variant="ghost" icon="download">Export CSV</Button>
      </div>
    </div>

    <Card pad={false}>
      <table className="table">
        <thead><tr><th>Time</th><th>Actor</th><th>Action</th><th>Target</th><th style={{textAlign:'right'}}></th></tr></thead>
        <tbody>
          {VDB.auditLog.map((l, i) => (
            <tr key={i}>
              <td className="faint" style={{whiteSpace:'nowrap', fontSize:12}}>{l.time}</td>
              <td>
                <Badge color={l.kind==='auto'?'purple':l.kind==='admin'?'blue':'teal'} dot>{l.actor}</Badge>
              </td>
              <td style={{fontWeight:500}}>{l.action}</td>
              <td className="muted">{l.target}</td>
              <td style={{textAlign:'right'}}><Button size="sm" variant="ghost">Details</Button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

Object.assign(window, {
  AdminDashboard, AdminAdmissions, AdminStudents, AdminTeachers,
  AdminFees, AdminAnnouncements, AdminTemplates, AdminAudit,
  AdmissionStageBadge, TimelineItem, formatDate,
});
