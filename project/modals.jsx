/* Modals: onboarding wizards, farewell composer, student journey view. */

const { useState: useStateM } = React;

/* ============== New Admission wizard ============== */
const NewAdmissionModal = ({ onClose, toast }) => {
  const [step, setStep] = useStateM(0);
  const steps = ['Applicant', 'Parents', 'Documents', 'Assessment', 'Fee & Welcome'];
  const [data, setData] = useStateM({
    name: 'Kabir Mehta', dob: '2019-04-12', grade: '1', gender: 'M',
    parent: 'Rahul Mehta', relation: 'Father', phone: '+91 99000 11001', email: 'rmehta@example.com',
    addr: '12, MG Road, Bangalore 560001',
    docs: { birth: true, prev: true, addr: true, photo: false },
    assess: 'Scheduled · 2 May, 10:00 AM',
    fee: 25000,
  });

  const next = () => setStep(Math.min(step+1, steps.length-1));
  const prev = () => setStep(Math.max(step-1, 0));

  const finish = () => {
    toast('Admission confirmed · welcome email sent to parents', 'success');
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal--wide" onClick={e=>e.stopPropagation()} style={{maxWidth:780}}>
        <div className="modal__header">
          <div>
            <h3 className="modal__title">New student admission</h3>
            <div className="faint" style={{fontSize:12, marginTop:2}}>Application A007 · draft</div>
          </div>
          <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
        </div>
        <Stepper steps={steps} current={step}/>
        <div className="modal__body" style={{padding:'22px 28px'}}>
          {step===0 && (
            <div className="grid grid-2" style={{gap:14}}>
              <div className="field"><label className="field__label">Full name <span className="req">*</span></label><input className="input" value={data.name} onChange={e=>setData({...data, name:e.target.value})}/></div>
              <div className="field"><label className="field__label">Date of birth <span className="req">*</span></label><input className="input" type="date" value={data.dob} onChange={e=>setData({...data, dob:e.target.value})}/></div>
              <div className="field"><label className="field__label">Applying for grade <span className="req">*</span></label>
                <select className="select" value={data.grade} onChange={e=>setData({...data, grade:e.target.value})}>
                  {VDB.classes.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
              <div className="field"><label className="field__label">Gender</label>
                <select className="select" value={data.gender} onChange={e=>setData({...data, gender:e.target.value})}><option value="M">Male</option><option value="F">Female</option><option value="O">Other</option></select>
              </div>
              <div className="field" style={{gridColumn:'span 2'}}><label className="field__label">Previous school (if any)</label><input className="input" defaultValue="Little Stars Kindergarten"/></div>
            </div>
          )}
          {step===1 && (
            <div className="grid grid-2" style={{gap:14}}>
              <div className="field"><label className="field__label">Parent / guardian name <span className="req">*</span></label><input className="input" value={data.parent} onChange={e=>setData({...data, parent:e.target.value})}/></div>
              <div className="field"><label className="field__label">Relation</label>
                <select className="select" value={data.relation} onChange={e=>setData({...data, relation:e.target.value})}><option>Father</option><option>Mother</option><option>Guardian</option></select>
              </div>
              <div className="field"><label className="field__label">Phone <span className="req">*</span></label><input className="input" value={data.phone} onChange={e=>setData({...data, phone:e.target.value})}/></div>
              <div className="field"><label className="field__label">Email <span className="req">*</span></label><input className="input" value={data.email} onChange={e=>setData({...data, email:e.target.value})}/></div>
              <div className="field" style={{gridColumn:'span 2'}}><label className="field__label">Address</label><textarea className="textarea" value={data.addr} onChange={e=>setData({...data, addr:e.target.value})}/></div>
              <label className="checkbox" style={{gridColumn:'span 2'}}>
                <input type="checkbox" defaultChecked/> Invite parent to parent portal when admission is confirmed
              </label>
            </div>
          )}
          {step===2 && (
            <div className="stack" style={{gap:10}}>
              <div className="muted" style={{fontSize:13, marginBottom:6}}>Tick the documents received &amp; verified:</div>
              {[
                {k:'birth', l:'Birth certificate', meta:'Mandatory'},
                {k:'prev',  l:'Previous school TC / report card', meta: 'Mandatory if applicable'},
                {k:'addr',  l:'Address proof', meta:'Aadhaar / utility bill'},
                {k:'photo', l:'Passport photograph', meta:'2 copies'},
              ].map(d=>(
                <label key={d.k} className="row" style={{gap:14, padding:'10px 14px', border:'1px solid var(--border)', borderRadius:10, cursor:'pointer', background: data.docs[d.k]?'var(--success-bg)':'transparent'}}>
                  <input type="checkbox" checked={data.docs[d.k]} onChange={e=>setData({...data, docs:{...data.docs, [d.k]: e.target.checked}})} style={{accentColor:'var(--success)'}}/>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600, fontSize:13}}>{d.l}</div>
                    <div className="faint" style={{fontSize:11.5}}>{d.meta}</div>
                  </div>
                  {data.docs[d.k] ? <Badge color="green" dot>Verified</Badge> : <Button size="sm" variant="ghost" icon="upload">Upload</Button>}
                </label>
              ))}
            </div>
          )}
          {step===3 && (
            <div className="stack">
              <Card title="Assessment slot" pad>
                <div className="row" style={{gap:12}}>
                  <div style={{width:48, height:48, borderRadius:10, background:'var(--primary-100)', color:'var(--primary)', display:'grid', placeItems:'center'}}><Icon name="calendar"/></div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:600}}>{data.assess}</div>
                    <div className="faint" style={{fontSize:12}}>Interaction with admission counsellor + age-appropriate activity · 45 min</div>
                  </div>
                  <Button variant="ghost" size="sm">Reschedule</Button>
                </div>
              </Card>
              <Card title="Counsellor notes" pad>
                <textarea className="textarea" defaultValue="Bright, confident child. Strong language skills and curiosity. Parents aligned with school philosophy. Recommend confirmation."/>
              </Card>
              <label className="checkbox"><input type="checkbox" defaultChecked/> Approve &amp; advance to Fee stage</label>
            </div>
          )}
          {step===4 && (
            <div className="stack" style={{gap:16}}>
              <Card title="Fee structure" pad>
                <table className="table" style={{margin:-10}}>
                  <tbody>
                    <tr><td>Admission fee (one-time)</td><td className="t-mono" style={{textAlign:'right'}}>₹50,000</td></tr>
                    <tr><td>Annual tuition · Class {data.grade}</td><td className="t-mono" style={{textAlign:'right'}}>₹1,80,000</td></tr>
                    <tr><td>Books &amp; uniform</td><td className="t-mono" style={{textAlign:'right'}}>₹18,000</td></tr>
                    <tr><td>Transport (optional)</td><td className="t-mono" style={{textAlign:'right', color:'var(--fg-faint)'}}>Opt-in</td></tr>
                    <tr style={{fontWeight:700, background:'var(--bg-soft)'}}><td>Term 1 due on admission</td><td className="t-mono" style={{textAlign:'right'}}>₹74,000</td></tr>
                  </tbody>
                </table>
              </Card>
              <Card title="Auto-actions on confirmation" pad>
                <div className="stack">
                  <div className="row" style={{gap:10}}><Icon name="mail" size={16} style={{color:'var(--primary)'}}/><span style={{fontSize:13}}>Welcome email to <b>{data.parent}</b> with portal credentials</span></div>
                  <div className="row" style={{gap:10}}><Icon name="user" size={16} style={{color:'var(--primary)'}}/><span style={{fontSize:13}}>Create student record &amp; assign admission no.</span></div>
                  <div className="row" style={{gap:10}}><Icon name="calendar" size={16} style={{color:'var(--primary)'}}/><span style={{fontSize:13}}>Trigger birthday &amp; milestone templates for the student journey</span></div>
                  <div className="row" style={{gap:10}}><Icon name="users" size={16} style={{color:'var(--primary)'}}/><span style={{fontSize:13}}>Notify homeroom teacher &amp; add to class roster</span></div>
                </div>
              </Card>
            </div>
          )}
        </div>
        <div className="modal__footer">
          {step>0 && <Button variant="ghost" onClick={prev} icon="chevronLeft">Back</Button>}
          <span className="spacer"/>
          <Button variant="ghost" onClick={onClose}>Save &amp; close</Button>
          {step<steps.length-1
            ? <Button variant="primary" onClick={next} iconRight="chevronRight">Next</Button>
            : <Button variant="primary" onClick={finish} icon="checkCircle">Confirm admission</Button>}
        </div>
      </div>
    </div>
  );
};

/* ============== New Teacher onboarding wizard ============== */
const NewTeacherModal = ({ onClose, toast }) => {
  const [step, setStep] = useStateM(0);
  const steps = ['Candidate', 'Documents', 'Orientation', 'Class assignment'];
  const next = () => step<steps.length-1 ? setStep(step+1) : finish();
  const finish = () => { toast('Onboarding complete · welcome email sent to Sunita','success'); onClose(); };
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal--wide" onClick={e=>e.stopPropagation()} style={{maxWidth:760}}>
        <div className="modal__header">
          <div><h3 className="modal__title">Onboard a new teacher</h3><div className="faint" style={{fontSize:12, marginTop:2}}>Hire ID VISF109 · draft</div></div>
          <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
        </div>
        <Stepper steps={steps} current={step}/>
        <div className="modal__body" style={{padding:'22px 28px'}}>
          {step===0 && (
            <div className="grid grid-2" style={{gap:14}}>
              <div className="field"><label className="field__label">Full name <span className="req">*</span></label><input className="input" defaultValue="Sunita Deshmukh"/></div>
              <div className="field"><label className="field__label">Subject <span className="req">*</span></label>
                <select className="select" defaultValue="Biology"><option>Mathematics</option><option>Science</option><option>English</option><option>Biology</option><option>Physics</option></select>
              </div>
              <div className="field"><label className="field__label">Email</label><input className="input" defaultValue="sdeshmukh@vis.edu.in"/></div>
              <div className="field"><label className="field__label">Phone</label><input className="input" defaultValue="+91 99876 54321"/></div>
              <div className="field"><label className="field__label">Joining date</label><input className="input" type="date" defaultValue="2026-05-15"/></div>
              <div className="field"><label className="field__label">Designation</label>
                <select className="select" defaultValue="TGT"><option>PRT</option><option>TGT</option><option>PGT</option></select>
              </div>
            </div>
          )}
          {step===1 && (
            <div className="stack">
              {[
                'Signed offer letter',
                'Degree & qualification certificates',
                'PAN & Aadhaar',
                'Previous employment relieving letter',
                'Background verification (BGV)',
                'Medical fitness certificate',
              ].map((d,i)=>(
                <label key={d} className="row" style={{gap:14, padding:'10px 14px', border:'1px solid var(--border)', borderRadius:10}}>
                  <input type="checkbox" defaultChecked={i<3} style={{accentColor:'var(--success)'}}/>
                  <div style={{flex:1, fontWeight:500}}>{d}</div>
                  {i<3 ? <Badge color="green" dot>On file</Badge> : <Button size="sm" variant="ghost" icon="upload">Upload</Button>}
                </label>
              ))}
            </div>
          )}
          {step===2 && (
            <div className="stack">
              <Card title="Orientation schedule · 15–19 May 2026" pad>
                <div className="timeline">
                  <TimelineItem color="success" time="Day 1 · Mon 15 May" title="Welcome &amp; campus tour" desc="Principal's office · ID card · IT setup"/>
                  <TimelineItem color="success" time="Day 2 · Tue 16 May" title="Curriculum &amp; pedagogy" desc="Academic coordinator · syllabus walkthrough"/>
                  <TimelineItem color="primary" time="Day 3 · Wed 17 May" title="Classroom observation" desc="Shadow two senior teachers across subjects"/>
                  <TimelineItem color="muted" time="Day 4 · Thu 18 May" title="Safeguarding &amp; discipline" desc="School counsellor · POCSO training"/>
                  <TimelineItem color="muted" time="Day 5 · Fri 19 May" title="Introductions &amp; first class" desc="Meet department · first period 6-A"/>
                </div>
              </Card>
            </div>
          )}
          {step===3 && (
            <div className="grid grid-2" style={{gap:14}}>
              <div className="field"><label className="field__label">Primary classes</label>
                <select className="select" multiple style={{minHeight:120}}><option selected>6-A</option><option selected>7-A</option><option>8-A</option><option>9-B</option></select>
              </div>
              <div className="field"><label className="field__label">Homeroom (optional)</label>
                <select className="select" defaultValue=""><option value="">Not assigned</option><option>6-A</option></select>
              </div>
              <div className="field"><label className="field__label">Mentor</label>
                <select className="select"><option>Ms. Priya Singh (Science)</option></select>
              </div>
              <div className="field"><label className="field__label">Buddy teacher</label>
                <select className="select"><option>Ms. Deepa Iyer</option></select>
              </div>
            </div>
          )}
        </div>
        <div className="modal__footer">
          {step>0 && <Button variant="ghost" onClick={()=>setStep(step-1)} icon="chevronLeft">Back</Button>}
          <span className="spacer"/>
          <Button variant="ghost" onClick={onClose}>Close</Button>
          {step<steps.length-1
            ? <Button variant="primary" onClick={next} iconRight="chevronRight">Next</Button>
            : <Button variant="primary" onClick={finish} icon="checkCircle">Complete onboarding</Button>}
        </div>
      </div>
    </div>
  );
};

/* ============== Annual promotion wizard ============== */
const PromoteModal = ({ onClose, toast }) => {
  const [step, setStep] = useStateM(0);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal--wide" onClick={e=>e.stopPropagation()} style={{maxWidth:760}}>
        <div className="modal__header">
          <div><h3 className="modal__title">Annual promotion · 2026 → 2027</h3><div className="faint" style={{fontSize:12, marginTop:2}}>Auto-promote students &amp; send new-class messages</div></div>
          <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
        </div>
        <Stepper steps={['Scope','Exceptions','Preview','Confirm']} current={step}/>
        <div className="modal__body" style={{padding:'22px 28px'}}>
          {step===0 && (
            <div className="stack">
              <Card title="Promoting students" pad>
                <div className="grid grid-3">
                  <div><div className="t-micro">Eligible</div><div style={{fontSize:22, fontWeight:700}}>1,226</div></div>
                  <div><div className="t-micro">Graduating · Class 10</div><div style={{fontSize:22, fontWeight:700}}>58</div></div>
                  <div><div className="t-micro">Repeat / hold-back</div><div style={{fontSize:22, fontWeight:700, color:'var(--warning)'}}>4</div></div>
                </div>
                <hr className="hr"/>
                <label className="checkbox"><input type="checkbox" defaultChecked/> Trigger <b>Annual promotion</b> email (with new class, section, homeroom teacher)</label>
                <label className="checkbox"><input type="checkbox" defaultChecked/> Trigger <b>Farewell letter</b> for all 58 Class 10 students</label>
                <label className="checkbox"><input type="checkbox" defaultChecked/> Keep siblings in same section when possible</label>
              </Card>
            </div>
          )}
          {step===1 && (
            <Card title="Exceptions (4)" pad={false}>
              <table className="table">
                <thead><tr><th>Student</th><th>Current class</th><th>Reason</th><th>Action</th></tr></thead>
                <tbody>
                  {[
                    {n:'Aditya Rao',    c:'6-A', r:'Below passing in 3 subjects', a:'Repeat Class 6'},
                    {n:'Arjun Menon',   c:'7-B', r:'Extended medical leave',       a:'Repeat Class 7'},
                    {n:'Tarun Shah',    c:'4-A', r:'Parent request',               a:'Repeat Class 4'},
                    {n:'Nisha Joshi',   c:'9-B', r:'Transfer out',                 a:'Mark as left'},
                  ].map(r=>(
                    <tr key={r.n}><td><Person name={r.n} color="var(--warning)"/></td><td>{r.c}</td><td className="muted" style={{fontSize:12.5}}>{r.r}</td><td><Badge color="amber">{r.a}</Badge></td></tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
          {step===2 && (
            <Card title="What parents will receive" pad>
              <div className="letter" style={{fontSize:13}}>
                <p><b>Dear Mr. and Mrs. Sharma,</b></p>
                <p>We are delighted to share that <b>Aarav Sharma</b> has been promoted to <b>Class 9, Section A</b> for the academic year 2026–27.</p>
                <p>His homeroom teacher will be <b>Mr. Anil Verma</b>, and classes resume on <b>4 June 2026</b>.</p>
                <p>Wishing Aarav a wonderful year ahead.</p>
                <p className="sig">Warm regards,<br/>Dr. Prakash Iyer · Principal</p>
              </div>
            </Card>
          )}
          {step===3 && (
            <Card title="Ready to run" pad>
              <div className="stack" style={{fontSize:13.5}}>
                <div className="row" style={{gap:10}}><Icon name="check" style={{color:'var(--success)'}}/> Promote 1,226 students to next class</div>
                <div className="row" style={{gap:10}}><Icon name="check" style={{color:'var(--success)'}}/> Mark 58 graduating students &amp; trigger farewell</div>
                <div className="row" style={{gap:10}}><Icon name="check" style={{color:'var(--success)'}}/> Send 1,284 personalised emails</div>
                <div className="row" style={{gap:10}}><Icon name="check" style={{color:'var(--success)'}}/> Update homeroom &amp; section assignments</div>
                <div className="row" style={{gap:10, color:'var(--warning)'}}><Icon name="alert"/> Hold 4 students per exceptions list</div>
              </div>
            </Card>
          )}
        </div>
        <div className="modal__footer">
          {step>0 && <Button variant="ghost" onClick={()=>setStep(step-1)} icon="chevronLeft">Back</Button>}
          <span className="spacer"/>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          {step<3
            ? <Button variant="primary" onClick={()=>setStep(step+1)} iconRight="chevronRight">Next</Button>
            : <Button variant="primary" onClick={()=>{toast('Promotion run complete · 1,284 emails sent','success'); onClose();}} icon="checkCircle">Run promotion</Button>}
        </div>
      </div>
    </div>
  );
};

/* ============== Farewell composer ============== */
const FarewellModal = ({ onClose, toast }) => {
  const [name, setName] = useStateM('Ananya Kulkarni');
  const [yearsEnrolled, setYears] = useStateM(11);
  const [teachers, setT] = useStateM('Ms. Priya Singh, Mr. Anil Verma and Ms. Lakshmi Nair');
  const [memory, setMem] = useStateM('your Science Fair triumph in 2023, debating like it mattered, and a dozen assemblies we will remember.');
  const [sendDate, setSendDate] = useStateM('2026-05-14');

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal--wide" onClick={e=>e.stopPropagation()} style={{maxWidth:960, height:'82vh'}}>
        <div className="modal__header">
          <div><h3 className="modal__title">Compose farewell · Class 10 batch of 2026</h3><div className="faint" style={{fontSize:12, marginTop:2}}>58 letters · auto-personalised per student</div></div>
          <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
        </div>
        <div className="modal__body" style={{padding:0, display:'grid', gridTemplateColumns:'340px 1fr', flex:1, overflow:'hidden'}}>
          <div style={{borderRight:'1px solid var(--border)', overflowY:'auto', padding:'18px 20px'}}>
            <div className="t-micro" style={{marginBottom:8}}>Preview student</div>
            <select className="select" value={name} onChange={e=>setName(e.target.value)} style={{marginBottom:16}}>
              <option>Ananya Kulkarni</option>
              <option>Karan Shetty</option>
              <option>Meera Joshi</option>
            </select>

            <div className="t-micro" style={{marginBottom:8}}>Merge variables <span style={{textTransform:'none', letterSpacing:0, color:'var(--fg-faint)'}}>— personalised for each student</span></div>
            <div className="stack" style={{gap:10}}>
              <div className="field"><label className="field__label">{'{years_enrolled}'}</label><input className="input" type="number" value={yearsEnrolled} onChange={e=>setYears(+e.target.value)}/></div>
              <div className="field"><label className="field__label">{'{teachers}'}</label><textarea className="textarea" style={{minHeight:60}} value={teachers} onChange={e=>setT(e.target.value)}/></div>
              <div className="field"><label className="field__label">{'{memory_hooks}'}</label><textarea className="textarea" style={{minHeight:80}} value={memory} onChange={e=>setMem(e.target.value)}/></div>
            </div>

            <hr className="hr" style={{margin:'18px 0'}}/>
            <div className="t-micro" style={{marginBottom:8}}>Send</div>
            <div className="field"><label className="field__label">Scheduled</label><input className="input" type="date" value={sendDate} onChange={e=>setSendDate(e.target.value)}/></div>
            <label className="checkbox" style={{marginTop:10}}><input type="checkbox" defaultChecked/> Attach signed PDF copy</label>
            <label className="checkbox"><input type="checkbox" defaultChecked/> Copy to parents</label>
            <label className="checkbox"><input type="checkbox"/> Also post to student journey</label>
          </div>

          <div style={{overflowY:'auto', padding:'24px 32px', background:'linear-gradient(180deg, #fcfaf2, #faf5e6)'}}>
            <div className="letter">
              <div className="crest">V</div>
              <h2>Dear {name.split(' ')[0]},</h2>
              <p>It feels only a little while since you walked through our gates for the first time — a small Class 1 student with a slightly-too-big school bag. {yearsEnrolled} years later, you leave us a young woman we are deeply proud of.</p>
              <p>You have been taught, loved and pushed by many at Vidyashilp — not least {teachers}. They have watched you grow, and they want you to know it has been a privilege.</p>
              <p>We will hold on to {memory}</p>
              <p>Carry Vidyashilp with you. The campus you walked every day — the classrooms, the auditorium, the fig trees near the canteen — will always belong to you. Return whenever you can. We will keep your seat warm.</p>
              <p>With love, and every good wish for what lies ahead,</p>
              <div className="sig">
                Dr. Prakash Iyer<br/>
                <span style={{fontFamily:'var(--font-sans)', fontStyle:'normal', fontSize:12, color:'#6b5a1a'}}>Principal, Vidyashilp International School</span>
              </div>
            </div>

            <div className="row" style={{marginTop:16, gap:10}}>
              <Badge color="purple" dot>Auto-template · tpl-farewell</Badge>
              <Badge color="slate">Variables merged per student</Badge>
              <Badge color="slate">Sign on principal's behalf</Badge>
            </div>
          </div>
        </div>
        <div className="modal__footer">
          <Button variant="ghost" onClick={onClose}>Save draft</Button>
          <span className="spacer"/>
          <Button variant="ghost" icon="eye">Preview next</Button>
          <Button variant="primary" icon="calendar" onClick={()=>{toast(`Scheduled · 58 farewell letters will send on ${formatDate(sendDate)}`, 'success'); onClose();}}>Schedule batch</Button>
        </div>
      </div>
    </div>
  );
};

/* ============== Student journey detail (opened from admin roster) ============== */
const JourneyModal = ({ id, onClose }) => {
  const s = VDB.students.find(x => x.id === id) || VDB.students[0];
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal--wide" onClick={e=>e.stopPropagation()}>
        <div className="modal__header">
          <div className="row" style={{gap:12}}>
            <Avatar name={s.name} color={s.gender==='F'?'#ec4899':'var(--primary)'} size="lg"/>
            <div><h3 className="modal__title">{s.name}</h3><div className="faint" style={{fontSize:12, marginTop:2}}>{s.admNo} · Class {s.cls}-{s.sec} · Joined {formatDate(s.joined)}</div></div>
          </div>
          <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
        </div>
        <div className="modal__body">
          <div className="timeline">
            {VDB.studentJourney.slice().reverse().map((j,i)=>(
              <TimelineItem key={i}
                color={j.kind==='today'?'primary': j.kind==='admission'?'purple': j.kind==='promotion'?'success': j.kind==='birthday'?'warning':'muted'}
                time={new Date(j.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}
                title={j.title}
                desc={j.desc}
              >
                {j.trigger && <div style={{marginTop:6}}><Badge color="slate">⚡ {j.trigger}-triggered</Badge></div>}
              </TimelineItem>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============== Announcement composer ============== */
const AnnounceModal = ({ onClose, toast }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className="modal" onClick={e=>e.stopPropagation()}>
      <div className="modal__header"><h3 className="modal__title">New announcement</h3><Button variant="ghost" size="sm" icon="x" onClick={onClose}/></div>
      <div className="modal__body">
        <div className="stack" style={{gap:12}}>
          <div className="field"><label className="field__label">Title</label><input className="input" defaultValue="PTM rescheduled"/></div>
          <div className="row" style={{gap:12}}>
            <div className="field" style={{flex:1}}><label className="field__label">Category</label>
              <select className="select"><option>Important</option><option>Event</option><option>Academic</option><option>Holiday</option></select>
            </div>
            <div className="field" style={{flex:1}}><label className="field__label">Audience</label>
              <select className="select"><option>All families</option><option>Classes 6–10</option><option>Pre-Primary only</option><option>Staff only</option></select>
            </div>
          </div>
          <div className="field"><label className="field__label">Body</label><textarea className="textarea" style={{minHeight:120}} defaultValue="Please note the PTM originally scheduled for Saturday has been moved to the following Saturday, at the same time. Apologies for the short-notice change."/></div>
          <label className="checkbox"><input type="checkbox" defaultChecked/> Also send as SMS</label>
          <label className="checkbox"><input type="checkbox"/> Schedule for later</label>
        </div>
      </div>
      <div className="modal__footer">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button variant="primary" icon="megaphone" onClick={()=>{toast('Announcement sent to 1,284 families','success'); onClose();}}>Broadcast now</Button>
      </div>
    </div>
  </div>
);

/* ============== Admission detail drawer (as modal) ============== */
const AdmissionDetailModal = ({ id, onClose, toast }) => {
  const a = VDB.admissions.find(x=>x.id===id);
  if (!a) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal modal--wide" onClick={e=>e.stopPropagation()}>
        <div className="modal__header">
          <div className="row" style={{gap:12}}>
            <Avatar name={a.applicant} color="var(--admin)" size="lg"/>
            <div><h3 className="modal__title">{a.applicant}</h3><div className="faint" style={{fontSize:12, marginTop:2}}>Application {a.id} · Grade {a.grade} · Submitted {formatDate(a.submitted)}</div></div>
            <span className="spacer"/>
            <AdmissionStageBadge status={a.status}/>
          </div>
          <Button variant="ghost" size="sm" icon="x" onClick={onClose}/>
        </div>
        <div className="modal__body">
          <div className="grid grid-2">
            <Card title="Parent / guardian" pad>
              <div className="stack">
                <InfoRow label="Name" value={a.parent}/>
                <InfoRow label="Phone" value={a.phone}/>
                <InfoRow label="Email" value={a.email}/>
                <InfoRow label="Relation" value="Father"/>
              </div>
            </Card>
            <Card title="Stage progress" pad>
              <div className="timeline">
                <TimelineItem color="success" time="Submitted" title="Application received" desc={formatDate(a.submitted)}/>
                <TimelineItem color={a.status==='pending'?'primary':'success'} time="Step 2" title="Documents" desc="Birth certificate & address proof on file"/>
                <TimelineItem color={['review','interview','approved'].includes(a.status)?'success':'muted'} time="Step 3" title="Assessment" desc="Counsellor interaction scheduled"/>
                <TimelineItem color={a.status==='approved'?'success':'muted'} time="Step 4" title="Fee & Welcome" desc="Auto-welcome on confirmation"/>
              </div>
            </Card>
          </div>
        </div>
        <div className="modal__footer">
          <Button variant="danger" icon="x">Reject</Button>
          <span className="spacer"/>
          <Button variant="ghost" icon="calendar">Schedule interview</Button>
          <Button variant="primary" icon="check" onClick={()=>{toast('Admission approved · welcome email sent','success'); onClose();}}>Approve & confirm</Button>
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="row" style={{padding:'6px 0', borderBottom:'1px solid var(--border)'}}>
    <div className="faint" style={{width:90, fontSize:12}}>{label}</div>
    <div style={{fontSize:13, fontWeight:500}}>{value}</div>
  </div>
);

Object.assign(window, {
  NewAdmissionModal, NewTeacherModal, PromoteModal, FarewellModal,
  JourneyModal, AnnounceModal, AdmissionDetailModal,
});
