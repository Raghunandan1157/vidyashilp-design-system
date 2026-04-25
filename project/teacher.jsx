/* Teacher portal — all sections. */

const { useState: useStateT } = React;

const TeacherDashboard = ({ goto, toast }) => {
  const kpis = [
    { label: 'Classes today',  value: '5', delta: '8-A next at 10:45',  deltaDir: 'up', accent:'var(--teacher)' },
    { label: 'Attendance pending', value: '2', delta: 'Periods 3 & 6', deltaDir:'up', accent:'var(--warning)' },
    { label: 'Homework to grade', value: '14', delta: 'Class 8-A · math', deltaDir:'up', accent:'var(--primary)' },
    { label: 'Messages', value: '3', delta: 'From parents',  deltaDir: 'up', accent:'var(--admin)' },
  ];
  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Good morning, Mr. Kumar</h1>
          <div className="page__subtitle">Mathematics · Class teacher 8-A · Friday, 24 April 2026</div>
        </div>
        <div className="row">
          <Button variant="ghost" icon="calendar" onClick={()=>goto('teacher/timetable')}>My timetable</Button>
          <Button variant="primary" icon="clipboardCheck" onClick={()=>goto('teacher/attendance')}>Mark attendance</Button>
        </div>
      </div>

      <div className="kpi-grid">{kpis.map((k,i)=><Kpi key={i} {...k}/>)}</div>

      <div className="grid grid-12" style={{marginBottom:16}}>
        <Card title="Today's schedule" style={{gridColumn:'span 7'}} pad={false}>
          <div style={{padding:'4px 0'}}>
            {VDB.timetable.periods.map((p,i)=>{
              const current = i === 2;
              return (
                <div key={i} className="row" style={{padding:'12px 18px', gap:14, borderBottom:i<VDB.timetable.periods.length-1?'1px solid var(--border)':'none', background: current?'var(--primary-050)':'transparent'}}>
                  <div style={{width:110, fontSize:12, color:'var(--fg-muted)', fontWeight:500}}>{p.time}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600, fontSize:13.5}}>{p.subject}</div>
                    <div className="faint" style={{fontSize:11.5}}>{p.isBreak ? '—' : 'Class 8-A · Room 204'}</div>
                  </div>
                  {current && <Badge color="blue" dot>Now</Badge>}
                  {!p.isBreak && <Button variant="ghost" size="sm">Open</Button>}
                </div>
              );
            })}
          </div>
        </Card>

        <Card title="Classes I teach" style={{gridColumn:'span 5'}}>
          <div className="stack">
            {['7-A', '8-A', '9-A'].map(c => (
              <div key={c} className="row" style={{gap:12, padding:'10px 0', borderBottom:'1px solid var(--border)'}}>
                <div style={{width:40, height:40, borderRadius:10, background:'var(--primary-100)', color:'var(--primary)', display:'grid', placeItems:'center', fontWeight:700, fontSize:13}}>{c}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:600, fontSize:13.5}}>Class {c}</div>
                  <div className="faint" style={{fontSize:11.5}}>32 students · avg attendance 93%</div>
                </div>
                <Button variant="ghost" size="sm" iconRight="chevronRight" onClick={()=>goto('teacher/attendance')}>Open</Button>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-12">
        <Card title="Homework to grade" style={{gridColumn:'span 7'}} pad={false}
              action={<Button variant="ghost" size="sm" onClick={()=>goto('teacher/homework')}>All</Button>}>
          <table className="table">
            <thead><tr><th>Submission</th><th>Class</th><th>Subject</th><th>Submitted</th><th style={{textAlign:'right'}}></th></tr></thead>
            <tbody>
              {['Aarav Sharma','Ishita Reddy','Rohan Patil','Zara Khan'].map((n,i)=>(
                <tr key={n}>
                  <td><Person name={n} sub={'Linear equations · Ex 4.3'} color="var(--primary)"/></td>
                  <td><Badge color="slate">8-A</Badge></td>
                  <td>Mathematics</td>
                  <td className="faint">{['2h ago','4h ago','Yesterday','Yesterday'][i]}</td>
                  <td style={{textAlign:'right'}}><Button size="sm" variant="primary" onClick={()=>toast('Opened submission','info')}>Grade</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Messages from parents" style={{gridColumn:'span 5'}}>
          <div className="stack">
            {[
              {name:'Rajesh Sharma', sub:"Aarav's homework doubt", time:'2h'},
              {name:'Vikram Reddy',  sub:'Can Ishita miss PTM?',   time:'5h'},
              {name:'Sunil Patil',   sub:'Thank you for extra help', time:'1d'},
            ].map(m => (
              <div key={m.name} className="row" style={{gap:12, padding:'10px 0', borderBottom:'1px solid var(--border)'}}>
                <Avatar name={m.name} color="var(--admin)"/>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontWeight:600, fontSize:13}}>{m.name}</div>
                  <div className="faint" style={{fontSize:11.5, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>{m.sub}</div>
                </div>
                <div className="faint" style={{fontSize:11}}>{m.time}</div>
              </div>
            ))}
          </div>
          <Button block variant="ghost" size="sm" iconRight="arrowRight" onClick={()=>goto('teacher/messages')} style={{marginTop:8}}>Open inbox</Button>
        </Card>
      </div>
    </div>
  );
};

/* Attendance */
const TeacherAttendance = ({ toast }) => {
  const seed = VDB.students.filter(s=>s.cls==='8'); // 8-A subset; extend
  const roster = [...seed, ...VDB.students.slice(0,4).map((s,i)=>({...s, id:'X'+i, name:['Tara Naik','Veer Shah','Yuvraj Rao','Maya Dutt'][i], roll:20+i}))];
  const [present, setPresent] = useStateT(Object.fromEntries(roster.map(s=>[s.id, true])));
  const absentCount = Object.values(present).filter(v=>!v).length;

  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Mark attendance</h1>
          <div className="page__subtitle">Class 8-A · Period 3 · Mathematics · 24 Apr 2026</div>
        </div>
        <div className="row">
          <Button variant="ghost" onClick={()=>{
            const all = Object.fromEntries(roster.map(s=>[s.id, true]));
            setPresent(all); toast('All marked present','success');
          }}>Mark all present</Button>
          <Button variant="primary" icon="check" onClick={()=>toast(`Attendance saved · ${roster.length - absentCount} present, ${absentCount} absent`, 'success')}>Submit</Button>
        </div>
      </div>

      <div className="kpi-grid" style={{gridTemplateColumns:'repeat(4, 1fr)', marginBottom:16}}>
        <Kpi label="Total" value={roster.length} accent="var(--primary)"/>
        <Kpi label="Present" value={roster.length - absentCount} accent="var(--success)"/>
        <Kpi label="Absent" value={absentCount} accent="var(--danger)"/>
        <Kpi label="% Present" value={Math.round((roster.length-absentCount)/roster.length*100)} unit="%" accent="var(--teacher)"/>
      </div>

      <Card pad={false}>
        <div style={{padding:'12px 16px', borderBottom:'1px solid var(--border)', display:'flex', gap:10}}>
          <input className="input input--search" placeholder="Search student…" style={{maxWidth:260}}/>
          <div className="spacer"/>
          <span className="faint" style={{fontSize:12}}>Tap a row to toggle</span>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)'}}>
          {roster.map(s => {
            const p = present[s.id];
            return (
              <button key={s.id} onClick={()=>setPresent({...present, [s.id]: !p})}
                      style={{display:'flex', alignItems:'center', gap:12, padding:'12px 18px', border:'none', background: p?'transparent':'var(--danger-bg)', borderBottom:'1px solid var(--border)', cursor:'pointer', textAlign:'left'}}>
                <div style={{width:28, height:28, borderRadius:8, background: p?'var(--success-bg)':'var(--danger-bg)', color: p?'var(--success)':'var(--danger)', display:'grid', placeItems:'center', flexShrink:0}}>
                  <Icon name={p?'check':'x'} size={14}/>
                </div>
                <div style={{width:32, textAlign:'center', fontSize:11.5, color:'var(--fg-faint)', fontWeight:600}}>{s.roll}</div>
                <Avatar name={s.name} size="sm" color={s.gender==='F'?'#ec4899':'#0ea5e9'}/>
                <div style={{flex:1, fontSize:13.5, fontWeight:500}}>{s.name}</div>
                <Badge color={p?'green':'red'}>{p?'Present':'Absent'}</Badge>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

/* Marks entry */
const TeacherMarks = ({ toast }) => {
  const roster = VDB.students.filter(s=>s.cls==='8').concat(VDB.students.slice(0,3));
  const [marks, setMarks] = useStateT(Object.fromEntries(roster.map((s,i)=>[s.id, 70+((i*7)%28)])));
  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Enter marks</h1>
          <div className="page__subtitle">Mid-term · Mathematics · Class 8-A · Max 100</div>
        </div>
        <div className="row">
          <Button variant="ghost">Save draft</Button>
          <Button variant="primary" icon="check" onClick={()=>toast('Marks published · auto-emails sent to 32 parents','success')}>Publish &amp; notify</Button>
        </div>
      </div>

      <Card pad={false}>
        <table className="table">
          <thead><tr><th>#</th><th>Student</th><th>Prev avg</th><th style={{width:120}}>Mid-term</th><th>Grade</th><th>Remark</th></tr></thead>
          <tbody>
            {roster.map((s,i)=>{
              const m = marks[s.id];
              const grade = m>=90?'A+':m>=80?'A':m>=70?'B+':m>=60?'B':'C';
              return (
                <tr key={s.id}>
                  <td className="faint">{s.roll || (i+1)}</td>
                  <td><Person name={s.name} color="var(--primary)"/></td>
                  <td className="faint">{s.avgMark}</td>
                  <td>
                    <input className="input" type="number" min="0" max="100" value={m}
                           onChange={e=>setMarks({...marks, [s.id]: parseInt(e.target.value||0)})}
                           style={{width:80, padding:'5px 8px', textAlign:'center', fontWeight:600}}/>
                  </td>
                  <td><Badge color={m>=85?'green':m>=70?'blue':'amber'}>{grade}</Badge></td>
                  <td>
                    <input className="input" placeholder="Optional remark…" style={{fontSize:12.5}}/>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/* Homework post */
const TeacherHomework = ({ toast }) => (
  <div className="page">
    <div className="page__header">
      <div>
        <h1 className="page__title">Homework &amp; assignments</h1>
        <div className="page__subtitle">Post work to your classes · auto-notifies parents</div>
      </div>
      <Button variant="primary" icon="plus" onClick={()=>toast('New assignment draft opened','info')}>New assignment</Button>
    </div>

    <div className="grid grid-12" style={{alignItems:'start'}}>
      <Card title="Quick post" style={{gridColumn:'span 5'}}>
        <div className="stack" style={{gap:12}}>
          <div className="field"><label className="field__label">Class</label><select className="select"><option>Class 8-A</option><option>Class 7-A</option><option>Class 9-A</option></select></div>
          <div className="field"><label className="field__label">Subject</label><select className="select"><option>Mathematics</option></select></div>
          <div className="field"><label className="field__label">Title</label><input className="input" defaultValue="Quadratic equations — Ex 5.1"/></div>
          <div className="field"><label className="field__label">Instructions</label><textarea className="textarea" defaultValue="Solve Q1–Q12. Show all working clearly. Submit by Monday, in class."/></div>
          <div className="row" style={{gap:10}}>
            <div className="field" style={{flex:1}}><label className="field__label">Due date</label><input className="input" type="date" defaultValue="2026-04-28"/></div>
            <div className="field" style={{flex:1}}><label className="field__label">Marks</label><input className="input" type="number" defaultValue="20"/></div>
          </div>
          <Button variant="ghost" icon="paperclip">Attach worksheet</Button>
          <Button variant="primary" icon="send" block onClick={()=>toast('Homework posted · 32 parents notified','success')}>Post &amp; notify</Button>
        </div>
      </Card>

      <Card title="Recent posts" style={{gridColumn:'span 7'}} pad={false}>
        <table className="table">
          <thead><tr><th>Title</th><th>Class</th><th>Due</th><th>Submissions</th><th>Status</th></tr></thead>
          <tbody>
            {VDB.homework.map(h=>(
              <tr key={h.id}>
                <td><div style={{fontWeight:600}}>{h.title}</div><div className="faint" style={{fontSize:11.5}}>{h.subj}</div></td>
                <td><Badge color="slate">{h.cls}</Badge></td>
                <td className="faint">{formatDate(h.due)}</td>
                <td>
                  <div className="row" style={{gap:8}}>
                    <div style={{width:80}}><Progress value={h.status==='submitted'?100:h.status==='overdue'?20:60}/></div>
                    <span style={{fontSize:12, fontWeight:500}}>{h.status==='submitted'?'32/32': h.status==='overdue'?'6/32':'19/32'}</span>
                  </div>
                </td>
                <td>{h.status==='submitted'?<Badge color="green" dot>Complete</Badge>: h.status==='overdue'?<Badge color="red" dot>Overdue</Badge>:<Badge color="amber" dot>In progress</Badge>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  </div>
);

/* Remarks */
const TeacherRemarks = ({ toast }) => {
  const roster = VDB.students.filter(s=>s.cls==='8');
  return (
    <div className="page">
      <div className="page__header">
        <div>
          <h1 className="page__title">Report card remarks</h1>
          <div className="page__subtitle">Class 8-A · mid-term 2026 · write once, send to all parents</div>
        </div>
        <Button variant="primary" icon="check" onClick={()=>toast('Remarks saved for 32 students','success')}>Save all</Button>
      </div>
      <Card pad={false}>
        <table className="table">
          <thead><tr><th>Student</th><th>Subject avg</th><th style={{width:'55%'}}>Remark</th></tr></thead>
          <tbody>
            {[...roster, ...VDB.students.slice(6,9)].map(s=>(
              <tr key={s.id}>
                <td><Person name={s.name} sub={`Roll ${s.roll}`} color="var(--primary)"/></td>
                <td style={{fontWeight:600}}>{s.avgMark}%</td>
                <td>
                  <input className="input" defaultValue={
                    s.avgMark>=90 ? 'Outstanding performance. Keep up the curiosity and diligence.' :
                    s.avgMark>=80 ? 'Consistent work and strong improvement this term.' :
                    'Has potential — needs to focus on regular revision and homework.'
                  }/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

/* Messages */
const TeacherMessages = () => (
  <div className="page">
    <div className="page__header">
      <div><h1 className="page__title">Messages</h1><div className="page__subtitle">Threads with parents and colleagues</div></div>
      <Button variant="primary" icon="plus">New message</Button>
    </div>
    <Card pad={false}>
      <div style={{display:'grid', gridTemplateColumns:'340px 1fr', minHeight:520}}>
        <div style={{borderRight:'1px solid var(--border)', overflowY:'auto'}}>
          {[
            {name:'Rajesh Sharma', role:'Aarav\'s father',  sub:"Question on homework · Ex 4.3 Q7", time:'2h', unread:true},
            {name:'Vikram Reddy',  role:"Ishita's father",   sub:'Can we reschedule the PTM?',        time:'5h', unread:true},
            {name:'Sunil Patil',   role:"Rohan's father",    sub:'Thank you for the extra help.',     time:'1d'},
            {name:'Ms. Priya Singh',role:'Colleague',         sub:'Combined class for project day?',   time:'2d'},
            {name:'Mahesh Kulkarni',role:"Ananya's father",   sub:'Farewell ceremony query',           time:'3d'},
          ].map((m,i)=>(
            <div key={i} className="row" style={{padding:'14px 16px', gap:10, borderBottom:'1px solid var(--border)', cursor:'pointer', background:i===0?'var(--primary-050)':'transparent'}}>
              <Avatar name={m.name} color="var(--admin)"/>
              <div style={{flex:1, minWidth:0}}>
                <div className="row" style={{justifyContent:'space-between'}}>
                  <div style={{fontWeight:600, fontSize:13}}>{m.name}</div>
                  <div className="faint" style={{fontSize:11}}>{m.time}</div>
                </div>
                <div className="faint" style={{fontSize:11.5}}>{m.role}</div>
                <div style={{fontSize:12.5, marginTop:3, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', color: m.unread?'var(--fg)':'var(--fg-muted)', fontWeight: m.unread?600:400}}>{m.sub}</div>
              </div>
              {m.unread && <div style={{width:8,height:8,borderRadius:'50%', background:'var(--primary)'}}/>}
            </div>
          ))}
        </div>
        <div style={{display:'flex', flexDirection:'column'}}>
          <div style={{padding:'14px 20px', borderBottom:'1px solid var(--border)'}}>
            <div className="row" style={{gap:10}}>
              <Avatar name="Rajesh Sharma" color="var(--admin)"/>
              <div><div style={{fontWeight:700}}>Rajesh Sharma</div><div className="faint" style={{fontSize:11.5}}>Father of Aarav Sharma · Class 8-A</div></div>
            </div>
          </div>
          <div style={{flex:1, padding:'20px 24px', overflowY:'auto', background:'var(--bg-soft)'}}>
            <div className="stack" style={{gap:12}}>
              <ChatBubble from="them" time="2h ago" text="Good afternoon, Ramesh sir. Aarav is stuck on Ex 4.3 Q7 — could you help him during tomorrow's period?"/>
              <ChatBubble from="me"   time="1h ago" text="Certainly, I'll go through it with him after morning assembly. He's been doing well; small confusion with the substitution step."/>
              <ChatBubble from="them" time="1h ago" text="Thank you so much. Appreciate your attention."/>
            </div>
          </div>
          <div style={{padding:14, borderTop:'1px solid var(--border)', display:'flex', gap:10}}>
            <input className="input" placeholder="Write a reply…"/>
            <Button variant="ghost" icon="paperclip"/>
            <Button variant="primary" icon="send">Send</Button>
          </div>
        </div>
      </div>
    </Card>
  </div>
);

const ChatBubble = ({ from, time, text }) => (
  <div style={{display:'flex', justifyContent: from==='me'?'flex-end':'flex-start'}}>
    <div style={{maxWidth:'70%'}}>
      <div style={{padding:'10px 14px', borderRadius: from==='me'?'14px 14px 2px 14px':'14px 14px 14px 2px', background: from==='me'?'var(--primary)':'var(--bg-panel)', color: from==='me'?'#fff':'var(--fg)', fontSize:13.5, border: from==='me'?'none':'1px solid var(--border)', lineHeight:1.5}}>{text}</div>
      <div className="faint" style={{fontSize:11, marginTop:4, textAlign: from==='me'?'right':'left'}}>{time}</div>
    </div>
  </div>
);

/* Leave */
const TeacherLeave = () => (
  <div className="page">
    <div className="page__header">
      <div><h1 className="page__title">My leave &amp; payroll</h1><div className="page__subtitle">Apply for leave, view balances &amp; pay slips</div></div>
      <Button variant="primary" icon="plus">Apply for leave</Button>
    </div>
    <div className="kpi-grid">
      <Kpi label="Casual leave" value="7" unit="/ 12" accent="var(--teacher)"/>
      <Kpi label="Sick leave" value="5" unit="/ 8" accent="var(--primary)"/>
      <Kpi label="Earned leave" value="12" unit="/ 20" accent="var(--admin)"/>
      <Kpi label="Next pay" value="₹68,200" delta="May 1, 2026" deltaDir="up" accent="var(--success)"/>
    </div>
    <div className="grid grid-12">
      <Card title="Leave history" style={{gridColumn:'span 7'}} pad={false}>
        <table className="table">
          <thead><tr><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th></tr></thead>
          <tbody>
            {[
              {type:'Casual', from:'2026-04-02', to:'2026-04-02', days:1, reason:'Personal work', status:'Approved'},
              {type:'Sick',   from:'2026-03-18', to:'2026-03-19', days:2, reason:'Fever', status:'Approved'},
              {type:'Casual', from:'2026-02-14', to:'2026-02-14', days:1, reason:'Family function', status:'Approved'},
              {type:'Earned', from:'2026-05-20', to:'2026-05-24', days:5, reason:'Summer travel', status:'Pending'},
            ].map((r,i)=>(
              <tr key={i}><td><Badge color="teal">{r.type}</Badge></td><td className="faint">{formatDate(r.from)}</td><td className="faint">{formatDate(r.to)}</td><td>{r.days}</td><td className="muted">{r.reason}</td><td>{r.status==='Approved'?<Badge color="green" dot>Approved</Badge>:<Badge color="amber" dot>Pending</Badge>}</td></tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card title="Recent pay slips" style={{gridColumn:'span 5'}}>
        <div className="stack">
          {['April 2026','March 2026','February 2026'].map(m=>(
            <div key={m} className="row" style={{gap:12, padding:'10px 0', borderBottom:'1px solid var(--border)'}}>
              <div style={{width:36,height:36,borderRadius:9, background:'var(--primary-100)', color:'var(--primary)', display:'grid', placeItems:'center'}}><Icon name="fileText"/></div>
              <div style={{flex:1}}>
                <div style={{fontWeight:600, fontSize:13}}>{m}</div>
                <div className="faint" style={{fontSize:11.5}}>Net ₹68,200 · credited on 1st</div>
              </div>
              <Button variant="ghost" size="sm" icon="download"/>
            </div>
          ))}
        </div>
      </Card>
    </div>
  </div>
);

Object.assign(window, {
  TeacherDashboard, TeacherAttendance, TeacherMarks, TeacherHomework,
  TeacherRemarks, TeacherMessages, TeacherLeave, ChatBubble,
});
