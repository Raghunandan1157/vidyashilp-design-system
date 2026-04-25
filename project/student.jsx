/* Student portal — all sections. */

const StudentDashboard = ({ goto, openModal }) => {
  const me = VDB.students.find(s=>s.id==='S001');
  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Hi Aarav 👋</h1>
          <div className="page__subtitle">Class 8-A · Roll 15 · Friday, 24 April 2026</div>
        </div>
        <div className="row">
          <Button variant="ghost" icon="calendar" onClick={()=>goto('student/timetable')}>Timetable</Button>
          <Button variant="primary" icon="award" onClick={()=>goto('student/journey')}>My journey</Button>
        </div>
      </div>

      <div className="kpi-grid">
        <Kpi label="Attendance" value="92" unit="%" delta="+2 this month" deltaDir="up" accent="var(--success)" spark={[85,87,88,90,91,91,92]}/>
        <Kpi label="Avg. marks" value="85" unit="/ 100" delta="+3 vs last term" deltaDir="up" accent="var(--student)" spark={[78,80,82,83,84,84,85]}/>
        <Kpi label="Pending homework" value="3" delta="1 due tomorrow" deltaDir="up" accent="var(--warning)"/>
        <Kpi label="Unread" value="1" delta="Message from Mr. Kumar" deltaDir="up" accent="var(--primary)"/>
      </div>

      <div className="grid grid-12" style={{marginBottom:16}}>
        <Card title="Today's schedule" style={{gridColumn:'span 7'}} pad={false}>
          {VDB.timetable.periods.map((p,i)=>{
            const current = i === 2;
            return (
              <div key={i} className="row" style={{padding:'12px 18px', gap:14, borderBottom:i<VDB.timetable.periods.length-1?'1px solid var(--border)':'none', background:current?'var(--primary-050)':'transparent'}}>
                <div style={{width:110, fontSize:12, color:'var(--fg-muted)', fontWeight:500}}>{p.time}</div>
                <div style={{width:8, height:8, borderRadius:'50%', background: p.isBreak?'var(--fg-disabled)':'var(--primary)'}}/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600, fontSize:13.5}}>{p.subject}</div>
                  <div className="faint" style={{fontSize:11.5}}>{p.isBreak?'—':`Mr/Ms. ${p.teacher}`}</div>
                </div>
                {current && <Badge color="blue" dot>Now</Badge>}
              </div>
            );
          })}
        </Card>

        <Card title="Homework" style={{gridColumn:'span 5'}} action={<Button variant="ghost" size="sm" onClick={()=>goto('student/homework')}>All</Button>}>
          <div className="stack">
            {VDB.homework.slice(0,4).map(h=>(
              <div key={h.id} className="row" style={{padding:'10px 0', gap:12, borderBottom:'1px solid var(--border)'}}>
                <div style={{width:36, height:36, borderRadius:9, background: h.status==='submitted'?'var(--success-bg)': h.status==='overdue'?'var(--danger-bg)':'var(--primary-100)', color: h.status==='submitted'?'var(--success)':h.status==='overdue'?'var(--danger)':'var(--primary)', display:'grid', placeItems:'center'}}>
                  <Icon name={h.status==='submitted'?'checkCircle': h.status==='overdue'?'alert':'clipboard'}/>
                </div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontWeight:600, fontSize:13}}>{h.title}</div>
                  <div className="faint" style={{fontSize:11.5}}>{h.subj} · due {formatDate(h.due)}</div>
                </div>
                {h.status==='pending'&&<Button variant="primary" size="sm">Submit</Button>}
                {h.status==='submitted'&&<Badge color="green" dot>Done</Badge>}
                {h.status==='overdue'&&<Badge color="red" dot>Late</Badge>}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-12">
        <Card title="Latest circular" style={{gridColumn:'span 5'}}>
          <Badge color="purple">Event</Badge>
          <h3 style={{margin:'10px 0 6px', fontSize:16, fontWeight:600}}>Annual Day Celebration</h3>
          <p className="muted" style={{fontSize:13, margin:0, lineHeight:1.55}}>The school Annual Day will be held on March 25th. Rehearsals scheduled every afternoon from 3:30 to 5 PM.</p>
          <Button block variant="ghost" size="sm" iconRight="arrowRight" onClick={()=>goto('student/circulars')} style={{marginTop:12}}>All circulars</Button>
        </Card>

        <Card title="My journey so far" style={{gridColumn:'span 7'}}
              action={<Button variant="ghost" size="sm" iconRight="arrowRight" onClick={()=>goto('student/journey')}>Full timeline</Button>}>
          <div className="timeline">
            {VDB.studentJourney.slice(-4).reverse().map((j,i)=>(
              <TimelineItem key={i} color={j.kind==='today'?'primary':j.kind==='exam'?'success':j.kind==='promotion'?'purple':'muted'} time={new Date(j.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} title={j.title} desc={j.desc}/>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const StudentTimetable = () => (
  <div className="page">
    <div className="page__header">
      <div><h1 className="page__title">My timetable</h1><div className="page__subtitle">Class 8-A · week of 21 Apr 2026</div></div>
      <Button variant="ghost" icon="download">Download PDF</Button>
    </div>
    <Card pad={false}>
      <table className="table">
        <thead><tr><th>Time</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th></tr></thead>
        <tbody>
          {VDB.timetable.periods.map((p,i)=>(
            <tr key={i}>
              <td className="faint" style={{whiteSpace:'nowrap'}}>{p.time}</td>
              {['Mon','Tue','Wed','Thu','Fri'].map((d,di)=>{
                const subj = p.isBreak?'Break':['Math','English','Science','SST','Hindi','CS','Kannada'][(i+di)%7];
                const colors={Math:'#dbeafe', English:'#fce7f3', Science:'#dcfce7', SST:'#fef3c7', Hindi:'#ede9fe', CS:'#ccfbf1', Kannada:'#ffedd5', Break:'var(--bg-raised)'};
                return <td key={d}><div style={{padding:'6px 10px', borderRadius:6, background:colors[subj]||'var(--bg-raised)', fontSize:12, fontWeight:600, textAlign:'center', color: p.isBreak?'var(--fg-faint)':'var(--fg)'}}>{subj}</div></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const StudentMarks = () => (
  <div className="page">
    <div className="page__header">
      <div><h1 className="page__title">My report card</h1><div className="page__subtitle">Mid-term · Class 8-A · 2025–26</div></div>
      <Button variant="primary" icon="download">Download report card</Button>
    </div>
    <div className="kpi-grid">
      <Kpi label="Overall" value="85" unit="/ 100" accent="var(--primary)"/>
      <Kpi label="Grade" value="A" accent="var(--success)"/>
      <Kpi label="Class rank" value="6" unit="/ 32" accent="var(--student)"/>
      <Kpi label="Best subject" value="CS" unit="· 95" accent="var(--teacher)"/>
    </div>
    <Card title="Subject breakdown" pad={false}>
      <table className="table">
        <thead><tr><th>Subject</th><th>Marks</th><th>Grade</th><th style={{width:'40%'}}>Teacher's remark</th></tr></thead>
        <tbody>
          {VDB.subjectsFor8.map(s=>(
            <tr key={s.subj}>
              <td style={{fontWeight:600}}>{s.subj}</td>
              <td>
                <div className="row" style={{gap:8}}>
                  <div style={{width:100}}><Progress value={s.marks} variant={s.marks>=90?'success':s.marks>=75?'':'warning'}/></div>
                  <span style={{fontWeight:600, fontSize:13}}>{s.marks}</span>
                </div>
              </td>
              <td><Badge color={s.marks>=90?'green':s.marks>=80?'blue':'amber'}>{s.grade}</Badge></td>
              <td className="muted" style={{fontSize:12.5}}>{s.remark}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const StudentAttendance = () => {
  const days = [];
  for (let i = 0; i < 30; i++) {
    const r = (i*7)%11;
    days.push(r<1?'absent': r<2?'leave':'present');
  }
  const monthNames = ['Jan','Feb','Mar','Apr'];
  return (
    <div className="page">
      <div className="page__header">
        <div><h1 className="page__title">My attendance</h1><div className="page__subtitle">92% this year · 184 of 200 school days</div></div>
        <Segmented value="month" onChange={()=>{}} options={[{value:'month',label:'Month'},{value:'term',label:'Term'},{value:'year',label:'Year'}]}/>
      </div>
      <div className="kpi-grid">
        <Kpi label="Present" value="184" unit="days" accent="var(--success)"/>
        <Kpi label="Absent" value="12" unit="days" accent="var(--danger)"/>
        <Kpi label="Leave" value="4" unit="days" accent="var(--warning)"/>
        <Kpi label="Overall" value="92" unit="%" accent="var(--primary)"/>
      </div>
      <Card title="April 2026 · daily view">
        <div style={{display:'grid', gridTemplateColumns:'repeat(7, 1fr)', gap:8, maxWidth:520}}>
          {['S','M','T','W','T','F','S'].map((d,i)=><div key={i} className="faint" style={{textAlign:'center', fontSize:11, fontWeight:600, padding:4}}>{d}</div>)}
          {days.map((s,i)=>{
            const color = s==='present'?'var(--success-bg)':s==='absent'?'var(--danger-bg)':'var(--warning-bg)';
            const fg = s==='present'?'var(--success)':s==='absent'?'var(--danger)':'var(--warning)';
            return <div key={i} style={{aspectRatio:'1', borderRadius:6, background:color, color:fg, display:'grid', placeItems:'center', fontWeight:600, fontSize:12}}>{i+1}</div>;
          })}
        </div>
        <div className="row" style={{marginTop:16, gap:16, fontSize:12}}>
          <span className="row" style={{gap:6}}><span className="dot dot--success"/>Present</span>
          <span className="row" style={{gap:6}}><span className="dot dot--danger"/>Absent</span>
          <span className="row" style={{gap:6}}><span className="dot dot--warning"/>Leave</span>
        </div>
      </Card>
    </div>
  );
};

const StudentHomework = ({ toast }) => (
  <div className="page">
    <div className="page__header"><div><h1 className="page__title">Homework</h1><div className="page__subtitle">3 pending · 1 overdue</div></div></div>
    <Card pad={false}>
      <table className="table">
        <thead><tr><th>Title</th><th>Subject</th><th>Assigned</th><th>Due</th><th>Status</th><th style={{textAlign:'right'}}></th></tr></thead>
        <tbody>
          {VDB.homework.map(h=>(
            <tr key={h.id}>
              <td style={{fontWeight:600}}>{h.title}</td>
              <td><Badge color="slate">{h.subj}</Badge></td>
              <td className="faint">{formatDate(h.assigned)}</td>
              <td className="faint">{formatDate(h.due)}</td>
              <td>
                {h.status==='pending'&&<Badge color="amber" dot>Pending</Badge>}
                {h.status==='submitted'&&<Badge color="green" dot>Submitted</Badge>}
                {h.status==='overdue'&&<Badge color="red" dot>Overdue</Badge>}
              </td>
              <td style={{textAlign:'right'}}>
                {h.status==='submitted' ? <Button size="sm" variant="ghost" icon="eye">View</Button> : <Button size="sm" variant="primary" icon="upload" onClick={()=>toast('Submission uploaded','success')}>Submit</Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const StudentCirculars = () => (
  <div className="page">
    <div className="page__header"><div><h1 className="page__title">Circulars</h1><div className="page__subtitle">School-wide announcements</div></div></div>
    <div className="grid grid-2">
      {VDB.circulars.map(c => (
        <Card key={c.id} pad={false}>
          <div style={{padding:18}}>
            <div className="row" style={{marginBottom:8, gap:8}}>
              <Badge color={c.tag==='Event'?'purple': c.tag==='Important'?'red': c.tag==='Holiday'?'amber':'blue'}>{c.tag}</Badge>
              <span className="faint" style={{fontSize:11.5}}>{formatDate(c.date)}</span>
            </div>
            <h3 style={{margin:'4px 0 6px', fontSize:15, fontWeight:600}}>{c.title}</h3>
            <p className="muted" style={{fontSize:13, margin:0, lineHeight:1.55}}>{c.body}</p>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const StudentGallery = () => (
  <div className="page">
    <div className="page__header"><div><h1 className="page__title">Class gallery</h1><div className="page__subtitle">Photos from 8-A and school events</div></div></div>
    <div className="grid" style={{gridTemplateColumns:'repeat(3, 1fr)', gap:14}}>
      {VDB.photos.map(p=>(
        <div key={p.id} style={{borderRadius:12, overflow:'hidden', border:'1px solid var(--border)', background:'var(--bg-panel)'}}>
          <div style={{aspectRatio:'4 / 3', background:`url(${p.img}) center/cover #ddd`}}/>
          <div style={{padding:'10px 14px'}}>
            <div style={{fontWeight:600, fontSize:13}}>{p.title}</div>
            <div className="faint" style={{fontSize:11.5}}>{p.date} · {p.cls}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const StudentMessages = () => (
  <div className="page">
    <div className="page__header"><div><h1 className="page__title">Messages</h1><div className="page__subtitle">From teachers</div></div></div>
    <Card pad={false}>
      {VDB.messages.map(m=>(
        <div key={m.id} className="row" style={{padding:'16px 20px', gap:14, borderBottom:'1px solid var(--border)'}}>
          <Avatar name={m.from} color="var(--teacher)" size="lg"/>
          <div style={{flex:1}}>
            <div className="row" style={{justifyContent:'space-between'}}>
              <div style={{fontWeight:700}}>{m.from}</div>
              <div className="faint" style={{fontSize:11.5}}>{m.time}</div>
            </div>
            <div style={{fontWeight:600, fontSize:13.5, marginTop:2}}>{m.subj}</div>
            <div className="muted" style={{fontSize:13, marginTop:4, lineHeight:1.5}}>{m.body}</div>
          </div>
          {m.unread && <Badge color="blue" dot>New</Badge>}
        </div>
      ))}
    </Card>
  </div>
);

const StudentJourney = ({ openModal }) => (
  <div className="page">
    <div className="page__header">
      <div><h1 className="page__title">My journey at Vidyashilp</h1><div className="page__subtitle">Every milestone, from Day One to today</div></div>
      <Button variant="ghost" icon="download">Download as memory book</Button>
    </div>

    <Card style={{marginBottom:16, background:'linear-gradient(120deg, var(--primary-050), #fff)', borderColor:'var(--primary-100)'}}>
      <div className="row" style={{gap:20}}>
        <Avatar name="Aarav Sharma" size="xl" color="var(--primary)"/>
        <div style={{flex:1}}>
          <div style={{fontSize:20, fontWeight:700, letterSpacing:'-0.01em'}}>Aarav Sharma</div>
          <div className="muted" style={{fontSize:13}}>Admission No. VIS2024015 · Joined 1 June 2018 · 8 years at Vidyashilp</div>
          <div className="row" style={{gap:8, marginTop:10, flexWrap:'wrap'}}>
            <Badge color="blue">Sapphire House</Badge>
            <Badge color="green">Science Fair winner 2023</Badge>
            <Badge color="amber">92% attendance · 2025–26</Badge>
            <Badge color="purple">Top 20% · Class 8-A</Badge>
          </div>
        </div>
      </div>
    </Card>

    <Card title="Full timeline">
      <div className="timeline">
        {VDB.studentJourney.slice().reverse().map((j,i)=>(
          <TimelineItem
            key={i}
            color={j.kind==='today'?'primary': j.kind==='admission'?'purple': j.kind==='promotion'?'success': j.kind==='achievement'?'warning': j.kind==='birthday'?'warning':'muted'}
            time={new Date(j.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}
            title={j.title}
            desc={j.desc}
          >
            {j.trigger && <div style={{marginTop:6}}><Badge color="slate">⚡ {j.trigger}-triggered</Badge></div>}
          </TimelineItem>
        ))}
      </div>
    </Card>
  </div>
);

Object.assign(window, {
  StudentDashboard, StudentTimetable, StudentMarks, StudentAttendance,
  StudentHomework, StudentCirculars, StudentGallery, StudentMessages, StudentJourney,
});
