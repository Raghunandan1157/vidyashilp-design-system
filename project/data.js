/* Mock database for the Vidyashilp School OS prototype.
   Kept in-memory; mutations happen via VDB helpers. */

const VDB = (() => {
  const today = new Date('2026-04-24');

  const classes = [
    { id: 'nursery', label: 'Nursery', grade: 'Pre-Primary' },
    { id: 'lkg',     label: 'LKG',     grade: 'Pre-Primary' },
    { id: 'ukg',     label: 'UKG',     grade: 'Pre-Primary' },
    { id: '1',  label: 'Class 1',  grade: 'Primary' },
    { id: '2',  label: 'Class 2',  grade: 'Primary' },
    { id: '3',  label: 'Class 3',  grade: 'Primary' },
    { id: '4',  label: 'Class 4',  grade: 'Primary' },
    { id: '5',  label: 'Class 5',  grade: 'Primary' },
    { id: '6',  label: 'Class 6',  grade: 'Middle' },
    { id: '7',  label: 'Class 7',  grade: 'Middle' },
    { id: '8',  label: 'Class 8',  grade: 'Middle' },
    { id: '9',  label: 'Class 9',  grade: 'Senior' },
    { id: '10', label: 'Class 10', grade: 'Senior' },
  ];

  // Live data — populated by auth.js after Supabase login.
  // Keep as mutable arrays so auth.js can push() into them in place.
  const students = [];
  const teachers = [];

  const admissions = [
    { id: 'A001', applicant: 'Kabir Mehta',   grade: '1',  parent: 'Rahul Mehta',     email: 'rmehta@example.com', phone: '+91 99000 11001', status: 'pending',   submitted: '2026-04-20', stage: 'documents' },
    { id: 'A002', applicant: 'Aisha Naik',    grade: 'LKG',parent: 'Vivek Naik',      email: 'vnaik@example.com',  phone: '+91 99000 11002', status: 'review',    submitted: '2026-04-19', stage: 'assessment' },
    { id: 'A003', applicant: 'Yash Bhatia',   grade: '6',  parent: 'Aditya Bhatia',   email: 'abhatia@example.com',phone: '+91 99000 11003', status: 'approved',  submitted: '2026-04-15', stage: 'fee' },
    { id: 'A004', applicant: 'Nisha Rao',     grade: '3',  parent: 'Mahesh Rao',      email: 'mrao@example.com',   phone: '+91 99000 11004', status: 'pending',   submitted: '2026-04-22', stage: 'documents' },
    { id: 'A005', applicant: 'Varun Iyengar', grade: 'UKG',parent: 'Srikanth Iyengar',email: 'siyengar@example.com',phone:'+91 99000 11005', status: 'rejected',  submitted: '2026-04-10', stage: 'closed' },
    { id: 'A006', applicant: 'Rhea Kamath',   grade: '2',  parent: 'Deepak Kamath',   email: 'dkamath@example.com',phone: '+91 99000 11006', status: 'interview', submitted: '2026-04-23', stage: 'assessment' },
  ];

  const circulars = [
    { id: 'C001', title: 'Annual Day Celebration',  tag: 'Event',    body: 'The school Annual Day will be held on March 25th. Parents are requested to ensure students attend rehearsals regularly.', date: '2026-03-25', audience: 'All' },
    { id: 'C002', title: 'Parent-Teacher Meeting',  tag: 'Important',body: 'PTM for classes 6–10 is scheduled for Saturday, March 18. Timings: 9:00 AM to 1:00 PM.',                             date: '2026-03-18', audience: 'Classes 6–10' },
    { id: 'C003', title: 'Science Exhibition',      tag: 'Academic', body: 'Inter-school science exhibition. Last date for project submission is March 15th.',                                     date: '2026-03-10', audience: 'Classes 6–10' },
    { id: 'C004', title: 'Summer Break',            tag: 'Holiday',  body: 'School will remain closed from May 1 to June 3, 2026. Classes resume on June 4.',                                     date: '2026-04-22', audience: 'All' },
    { id: 'C005', title: 'Class 10 Board Results',  tag: 'Academic', body: 'Heartiest congratulations to our Class 10 batch of 2026 — 100% pass rate with 28 students scoring above 90%.',        date: '2026-04-18', audience: 'All' },
  ];

  const feeRows = [
    { id: 'F1', student: 'Aarav Sharma',    cls: '8-A',  term: 'Term 3', due: 25000, paid: 25000, status: 'paid',    dueDate: '2026-03-15' },
    { id: 'F2', student: 'Ishita Reddy',    cls: '8-A',  term: 'Term 3', due: 25000, paid: 25000, status: 'paid',    dueDate: '2026-03-15' },
    { id: 'F3', student: 'Rohan Patil',     cls: '9-B',  term: 'Term 3', due: 28000, paid: 0,     status: 'overdue', dueDate: '2026-03-15' },
    { id: 'F4', student: 'Aditya Rao',      cls: '6-A',  term: 'Term 3', due: 22000, paid: 10000, status: 'partial', dueDate: '2026-03-15' },
    { id: 'F5', student: 'Ananya Kulkarni', cls: '10-A', term: 'Term 3', due: 30000, paid: 30000, status: 'paid',    dueDate: '2026-03-15' },
    { id: 'F6', student: 'Karan Shetty',    cls: '10-A', term: 'Term 3', due: 30000, paid: 0,     status: 'due',     dueDate: '2026-05-15' },
    { id: 'F7', student: 'Priya Desai',     cls: '5-B',  term: 'Term 3', due: 20000, paid: 20000, status: 'paid',    dueDate: '2026-03-15' },
    { id: 'F8', student: 'Neel Gokhale',    cls: '4-A',  term: 'Term 3', due: 20000, paid: 0,     status: 'due',     dueDate: '2026-05-15' },
  ];

  // Timetable: one day (Monday), Class 8-A
  const timetable = {
    periods: [
      { time: '08:00 – 08:45', subject: 'Mathematics',    teacher: 'Ramesh Kumar', pill: 'pill-maths' },
      { time: '08:45 – 09:30', subject: 'English',        teacher: 'Anil Verma',   pill: 'pill-english' },
      { time: '09:30 – 10:15', subject: 'Science',        teacher: 'Priya Singh',  pill: 'pill-science' },
      { time: '10:15 – 10:45', subject: 'Break',          teacher: '—',            pill: 'pill-break', isBreak: true },
      { time: '10:45 – 11:30', subject: 'Social Studies', teacher: 'Suresh Reddy', pill: 'pill-social' },
      { time: '11:30 – 12:15', subject: 'Hindi',          teacher: 'Lakshmi Nair', pill: 'pill-hindi' },
      { time: '12:15 – 01:00', subject: 'Computer Sci.',  teacher: 'Deepa Iyer',   pill: 'pill-cs' },
    ],
  };

  const subjectsFor8 = [
    { subj: 'Mathematics',    marks: 88, grade: 'A',  remark: 'Strong grasp of algebra; revise geometry.' },
    { subj: 'English',        marks: 84, grade: 'A',  remark: 'Excellent comprehension. Work on essay structure.' },
    { subj: 'Science',        marks: 91, grade: 'A+', remark: 'Outstanding in physics and chemistry practicals.' },
    { subj: 'Social Studies', marks: 79, grade: 'B+', remark: 'Good participation. Strengthen map work.' },
    { subj: 'Hindi',          marks: 82, grade: 'A',  remark: 'Improved vocabulary this term.' },
    { subj: 'Computer Sci.',  marks: 95, grade: 'A+', remark: 'Exceptional logic & project work.' },
  ];

  const homework = [
    { id: 'H1', subj: 'Mathematics',    title: 'Linear equations — Ex. 4.3',   assigned: '2026-04-22', due: '2026-04-25', status: 'pending',   cls: '8-A' },
    { id: 'H2', subj: 'Science',        title: 'Electricity notes & diagram',  assigned: '2026-04-21', due: '2026-04-24', status: 'submitted', cls: '8-A' },
    { id: 'H3', subj: 'English',        title: 'Essay: "My Hero"',             assigned: '2026-04-20', due: '2026-04-26', status: 'pending',   cls: '8-A' },
    { id: 'H4', subj: 'Hindi',          title: 'Paath 7 summary',              assigned: '2026-04-18', due: '2026-04-23', status: 'overdue',   cls: '8-A' },
    { id: 'H5', subj: 'Social Studies', title: 'World War II timeline',        assigned: '2026-04-22', due: '2026-04-28', status: 'pending',   cls: '8-A' },
  ];

  const messages = [
    { id: 'M1', from: 'Ramesh Kumar', to: 'Aarav Sharma', subj: 'Great work on algebra test', body: 'Aarav scored 94/100 — very proud of the improvement this term.', time: '2h ago', unread: true },
    { id: 'M2', from: 'Priya Singh',  to: 'Aarav Sharma', subj: 'Lab report submission',       body: 'Please submit your physics lab report by Friday.', time: '1d ago', unread: false },
    { id: 'M3', from: 'Anil Verma',   to: 'Aarav Sharma', subj: 'Debate team audition',        body: 'You have been shortlisted for the inter-house debate. Audition on April 30.', time: '3d ago', unread: false },
  ];

  const photos = [
    { id: 'P1', title: 'Science Lab — Electricity',      date: 'Apr 18, 2026', cls: '8-A', img: 'images/students_images/robotics-lab.jpeg' },
    { id: 'P2', title: 'Morning Assembly',                date: 'Apr 15, 2026', cls: 'All',  img: 'images/students_images/classroom-prayer.jpeg' },
    { id: 'P3', title: 'Classroom — Mathematics',         date: 'Apr 12, 2026', cls: '8-A', img: 'images/students_images/classroom-teaching.jpeg' },
    { id: 'P4', title: 'Sports Day — Running Track',      date: 'Apr 08, 2026', cls: 'All',  img: 'images/students_images/campus-outdoor-1.jpeg' },
    { id: 'P5', title: 'Campus Tour',                      date: 'Apr 02, 2026', cls: 'All',  img: 'images/students_images/campus-outdoor-2.jpeg' },
    { id: 'P6', title: 'Pre-Primary Art Corner',          date: 'Mar 28, 2026', cls: 'Pre-Primary', img: 'images/students_images/pre-primary-learning.jpeg' },
  ];

  // Aarav's (S001) full journey
  const studentJourney = [
    { year: 2018, date: '2018-06-01', kind: 'admission',  title: 'Admitted to Vidyashilp',           desc: 'Joined Class 1 — Admission No. VIS2024015. Welcome email sent.', trigger: 'Auto' },
    { year: 2018, date: '2018-12-15', kind: 'event',      title: 'First Annual Day performance',     desc: 'Participated in the Class 1 dance segment "Little Stars".' },
    { year: 2019, date: '2019-04-02', kind: 'promotion',  title: 'Promoted to Class 2',              desc: 'Auto-promoted on annual promotion. Class assigned: 2-B.', trigger: 'Auto' },
    { year: 2020, date: '2020-06-14', kind: 'birthday',   title: 'Birthday wish — turned 8',         desc: 'Birthday message auto-sent to parents and displayed on class board.', trigger: 'Auto' },
    { year: 2021, date: '2021-03-20', kind: 'achievement',title: 'Inter-house Quiz — 2nd place',     desc: 'Represented Sapphire House; awarded Gold badge.' },
    { year: 2022, date: '2022-04-05', kind: 'promotion',  title: 'Promoted to Class 5',              desc: 'Section 5-A assigned.', trigger: 'Auto' },
    { year: 2023, date: '2023-11-10', kind: 'event',      title: 'Science Fair winner',              desc: 'Project: "Water-level alarm" — 1st place, Middle School.' },
    { year: 2024, date: '2024-04-08', kind: 'promotion',  title: 'Promoted to Class 8',              desc: 'Section 8-A assigned. Homeroom: Ms. Priya Singh.', trigger: 'Auto' },
    { year: 2026, date: '2026-03-18', kind: 'exam',       title: 'Mid-term result published',        desc: 'Average 85% — report card emailed to parents.', trigger: 'Auto' },
    { year: 2026, date: '2026-04-24', kind: 'today',      title: 'Today',                             desc: 'Class 8-A · Roll 15 · 92% attendance this year.' },
  ];

  const autoTemplates = [
    { id: 'tpl-welcome',    name: 'Admission welcome',      event: 'Admission confirmed',   channel: 'Email + SMS', lastEdited: 'Mar 2026', active: true },
    { id: 'tpl-birthday',   name: 'Birthday wish',          event: 'Student / teacher birthday', channel: 'Email + WhatsApp', lastEdited: 'Feb 2026', active: true },
    { id: 'tpl-results',    name: 'Report card published',  event: 'Exam results published', channel: 'Email', lastEdited: 'Apr 2026', active: true },
    { id: 'tpl-promotion',  name: 'Annual promotion',       event: 'Class advanced',         channel: 'Email', lastEdited: 'Apr 2026', active: true },
    { id: 'tpl-board',      name: 'Class 10 congratulations', event: 'Board results',       channel: 'Email + SMS', lastEdited: 'Apr 2026', active: true },
    { id: 'tpl-farewell',   name: 'Farewell letter',        event: 'Graduation / leaving',   channel: 'Email (signed PDF)', lastEdited: 'Apr 2026', active: true },
    { id: 'tpl-service',    name: 'Teacher service anniversary', event: 'Employment anniversary', channel: 'Email', lastEdited: 'Jan 2026', active: true },
    { id: 'tpl-ptm',        name: 'PTM reminder',           event: 'PTM scheduled',          channel: 'SMS + WhatsApp', lastEdited: 'Mar 2026', active: false },
  ];

  const auditLog = [
    { time: '09:42 AM', actor: 'Auto-trigger', action: 'Welcome email sent', target: 'Kabir Mehta (admission A001)', kind: 'auto' },
    { time: '09:31 AM', actor: 'Admin (Principal)', action: 'Approved admission', target: 'Yash Bhatia — Class 6', kind: 'admin' },
    { time: '09:14 AM', actor: 'Ms. Priya Singh',  action: 'Published Term 3 results', target: 'Class 8-A (32 students)', kind: 'teacher' },
    { time: '08:52 AM', actor: 'Auto-trigger',      action: 'Birthday wishes sent',    target: '2 students · 1 teacher', kind: 'auto' },
    { time: 'Yesterday', actor: 'Admin (Principal)', action: 'Scheduled farewell batch', target: 'Class 10 · 58 students · send on 2026-05-14', kind: 'admin' },
    { time: 'Yesterday', actor: 'Mr. Ramesh Kumar', action: 'Posted homework', target: 'Class 8-A — Math Ex 4.3', kind: 'teacher' },
    { time: '2 days ago', actor: 'Auto-trigger',    action: 'Class 10 congratulations sent', target: '58 students · 6 teachers', kind: 'auto' },
    { time: '3 days ago', actor: 'Admin (Principal)', action: 'Updated template', target: '"Farewell letter" — added memory hooks', kind: 'admin' },
  ];

  return {
    today, classes, students, teachers, admissions, circulars, feeRows,
    timetable, subjectsFor8, homework, messages, photos,
    studentJourney, autoTemplates, auditLog,
  };
})();

window.VDB = VDB;
