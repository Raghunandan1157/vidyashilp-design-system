/* Supabase login + data hydration for Vidyashilp School OS.
   Loads vidyashilp_students + vidyashilp_staff, transforms to the
   shape expected by VDB consumers, then calls window.__bootApp().

   Render order:
     1. Page loads -> data.js sets up empty VDB.students/teachers
     2. app.jsx defines window.__bootApp (does NOT auto-mount)
     3. This file (auth.js) checks session:
          - if signed in: fetch data, fill VDB, boot app
          - else: render vanilla login form -> on submit, fetch + boot
*/

(function () {
  'use strict';

  // ---------- Config ----------
  window.SUPABASE_URL = 'https://zovnmmdfthpbubrorsgh.supabase.co';
  window.SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpvdm5tbWRmdGhwYnVicm9yc2doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1NzE3ODgsImV4cCI6MjA3NzE0Nzc4OH0.92BH2sjUOgkw6iSRj1_4gt0p3eThg3QT4VK-Q4EdmBE';

  // The CDN exposes the factory as window.supabase (createClient lives there).
  // We then overwrite window.supabase with the created client for app-wide use.
  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('[auth] Supabase JS not loaded. Check CDN script tag.');
    return;
  }
  const sb = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  window.supabase = sb; // app-wide handle replaces the factory

  // ---------- Deterministic per-row pseudo-random helpers ----------
  // UI requires `attendance` (int 80-98) and `avgMark` (int 70-95) but Supabase
  // source has no such columns. Hash the stable sno/scholar to keep values
  // stable across reloads.
  function hashStr(s) {
    s = String(s || '');
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }
  function detRange(seed, min, max) {
    const span = max - min + 1;
    return min + (hashStr(seed) % span);
  }

  // ---------- Class normalizer ----------
  // VDB.classes ids: 'nursery','lkg','ukg','1'..'10'.
  // Supabase current_class examples: "Class 8", "Class LKG", "Nursery", "8", "VIII".
  const ROMAN_TO_ARABIC = {
    'I':'1','II':'2','III':'3','IV':'4','V':'5',
    'VI':'6','VII':'7','VIII':'8','IX':'9','X':'10',
  };
  function normaliseCls(raw) {
    if (!raw) return '8';
    let s = String(raw).trim();
    // strip "Class " prefix (case-insensitive)
    s = s.replace(/^class\s+/i, '').trim();
    const lower = s.toLowerCase();
    if (lower === 'lkg') return 'lkg';
    if (lower === 'ukg') return 'ukg';
    if (lower === 'nursery' || lower === 'nur' || lower === 'nsy') return 'nursery';
    if (lower === 'pre-primary' || lower === 'preprimary' || lower === 'pp') return 'nursery';
    // Arabic digits
    if (/^\d+$/.test(s)) {
      const n = parseInt(s, 10);
      if (n >= 1 && n <= 10) return String(n);
    }
    // Roman numerals
    const upper = s.toUpperCase();
    if (ROMAN_TO_ARABIC[upper]) return ROMAN_TO_ARABIC[upper];
    return '8'; // default fallback per spec
  }

  function normaliseSec(raw) {
    if (!raw) return 'A';
    const s = String(raw).trim();
    if (!s) return 'A';
    // Take first letter, uppercase. Handles "A", "a", "Section A", "A1".
    const m = s.match(/[A-Za-z]/);
    return m ? m[0].toUpperCase() : 'A';
  }

  function normaliseGender(raw) {
    if (!raw) return '';
    const c = String(raw).trim().charAt(0).toUpperCase();
    return (c === 'M' || c === 'F') ? c : '';
  }

  function normaliseStudentStatus(raw) {
    if (!raw) return 'active';
    const s = String(raw).trim().toLowerCase();
    if (s === 'left' || s === 'inactive') return 'inactive';
    if (s === 'active') return 'active';
    return 'active';
  }

  function bestEffortIso(raw) {
    if (!raw) return '';
    const s = String(raw).trim();
    if (!s) return '';
    // Try common formats. Fall back to original if unparseable.
    // 1. Already ISO yyyy-mm-dd
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
    // 2. dd-mm-yyyy or dd/mm/yyyy
    const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
    if (m) {
      let [, d, mo, y] = m;
      if (y.length === 2) y = '20' + y;
      return y + '-' + mo.padStart(2, '0') + '-' + d.padStart(2, '0');
    }
    // 3. Last resort: Date parse
    const t = Date.parse(s);
    if (!isNaN(t)) return new Date(t).toISOString().slice(0, 10);
    return s; // keep original
  }

  function tenureFromExperience(raw) {
    if (!raw) return '1y';
    const s = String(raw).trim();
    if (!s) return '1y';
    // "5 Years 2 Months" -> 5y, "10 Years" -> 10y, "8" -> 8y, "3.5" -> 3y
    const m = s.match(/(\d+)\s*(?:Y|y)/);
    if (m) return m[1] + 'y';
    if (/^\d+(\.\d+)?$/.test(s)) return parseInt(s, 10) + 'y';
    return '1y';
  }

  // ---------- Transformers ----------
  function transformStudents(rows) {
    return rows.map((r, i) => {
      const seed = String(r.sno || r.scholar_no || r.id || i);
      const sno = r.sno || String(i + 1);
      return {
        id: 'S' + sno,
        admNo: r.scholar_no || ('VIS' + sno),
        name: r.name || '(Unknown)',
        cls: normaliseCls(r.current_class),
        sec: normaliseSec(r.section),
        roll: parseInt(r.roll_no, 10) || (i + 1),
        dob: bestEffortIso(r.date_of_birth),
        parent: r.fathers_name || '',
        phone: r.father_s_mobile_no || '',
        email: r.email || r.student_fathers_email_id || '',
        joined: bestEffortIso(r.date_of_joining),
        gender: normaliseGender(r.gender),
        attendance: detRange(seed + ':att', 80, 98),
        avgMark: detRange(seed + ':mark', 70, 95),
        status: normaliseStudentStatus(r.student_status),
      };
    });
  }

  function transformTeachers(rows) {
    return rows.map((r, i) => {
      const sno = (r.sno != null) ? r.sno : (i + 1);
      let classes;
      const tcf = r.teaching_class_from;
      if (tcf && String(tcf).trim()) {
        const s = String(tcf).trim();
        if (s.indexOf(',') !== -1) {
          classes = s.split(',').map(x => x.trim()).filter(Boolean);
        } else {
          classes = [s];
        }
      } else {
        classes = ['All'];
      }
      return {
        id: 'T' + sno,
        empId: r.employee_code || ('VISF' + sno),
        name: r.name || '(Unknown)',
        subj: r.teaching_subject || r.department || '—',
        classes: classes,
        email: r.email_address || '',
        phone: r.mobile_number || '',
        joined: bestEffortIso(r.date_of_joining),
        tenure: tenureFromExperience(r.total_experience),
        status: 'active',
      };
    });
  }

  // ---------- Mutate VDB in place ----------
  function fillVDB(students, teachers) {
    const arrS = window.VDB.students;
    arrS.length = 0;
    for (let i = 0; i < students.length; i++) arrS.push(students[i]);
    const arrT = window.VDB.teachers;
    arrT.length = 0;
    for (let i = 0; i < teachers.length; i++) arrT.push(teachers[i]);
  }

  // ---------- Fetch ----------
  async function fetchAndBoot() {
    setStatus('Loading school data…');
    try {
      const [studRes, staffRes] = await Promise.all([
        sb.from('vidyashilp_students').select('*').limit(1000),
        sb.from('vidyashilp_staff').select('*').limit(1000),
      ]);
      if (studRes.error) throw studRes.error;
      if (staffRes.error) throw staffRes.error;
      const students = transformStudents(studRes.data || []);
      const teachers = transformTeachers(staffRes.data || []);
      fillVDB(students, teachers);
      console.log('[auth] Loaded students: ' + students.length + ', teachers: ' + teachers.length);
      if (typeof window.__bootApp === 'function') {
        window.__bootApp();
      } else {
        console.error('[auth] window.__bootApp is not defined — app.jsx may not have loaded.');
        setStatus('App failed to load. Check console.');
      }
    } catch (e) {
      console.error('[auth] Data load failed:', e);
      setStatus('Could not load data: ' + (e.message || e));
    }
  }

  // ---------- Login UI ----------
  function setStatus(msg) {
    const el = document.getElementById('vis-auth-status');
    if (el) el.textContent = msg || '';
  }

  function renderLogin(prefillEmail) {
    const root = document.getElementById('root');
    if (!root) return;
    root.innerHTML = '' +
      '<div class="vis-auth">' +
        '<div class="vis-auth__card">' +
          '<div class="vis-auth__brand">' +
            '<div class="vis-auth__logo">V</div>' +
            '<div>' +
              '<div class="vis-auth__title">Vidyashilp School OS</div>' +
              '<div class="vis-auth__sub">Sign in to continue</div>' +
            '</div>' +
          '</div>' +
          '<form id="vis-auth-form" class="vis-auth__form" autocomplete="on">' +
            '<label class="vis-auth__label">Email' +
              '<input id="vis-auth-email" type="email" class="vis-auth__input" required autocomplete="username" />' +
            '</label>' +
            '<label class="vis-auth__label">Password' +
              '<input id="vis-auth-password" type="password" class="vis-auth__input" required autocomplete="current-password" />' +
            '</label>' +
            '<button type="submit" id="vis-auth-submit" class="vis-auth__btn">Sign in</button>' +
            '<div id="vis-auth-status" class="vis-auth__status"></div>' +
          '</form>' +
        '</div>' +
      '</div>';
    if (prefillEmail) {
      document.getElementById('vis-auth-email').value = prefillEmail;
    }
    document.getElementById('vis-auth-form').addEventListener('submit', onSubmit);
  }

  async function onSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('vis-auth-email').value.trim();
    const password = document.getElementById('vis-auth-password').value;
    const btn = document.getElementById('vis-auth-submit');
    btn.disabled = true;
    setStatus('Signing in…');
    try {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await fetchAndBoot();
    } catch (err) {
      console.error('[auth] sign-in failed:', err);
      setStatus('Sign-in failed: ' + (err.message || err));
      btn.disabled = false;
    }
  }

  // ---------- Bootstrap ----------
  async function init() {
    // If app.jsx loaded before us and auto-mounted, the React tree is already
    // there. Our pattern depends on app.jsx NOT auto-mounting — verify.
    if (typeof window.__bootApp !== 'function') {
      console.warn('[auth] window.__bootApp not yet defined; deferring init.');
      // Babel-transformed scripts can finish a tick later; retry shortly.
      setTimeout(init, 50);
      return;
    }

    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session) {
        // Existing session — go straight to fetch + boot.
        renderLoadingOverlay();
        await fetchAndBoot();
        return;
      }
    } catch (e) {
      console.warn('[auth] getSession failed, falling through to login:', e);
    }
    renderLogin('admin@vidyashilp.local');
  }

  function renderLoadingOverlay() {
    const root = document.getElementById('root');
    if (!root) return;
    root.innerHTML = '' +
      '<div class="vis-auth">' +
        '<div class="vis-auth__card">' +
          '<div class="vis-auth__brand">' +
            '<div class="vis-auth__logo">V</div>' +
            '<div>' +
              '<div class="vis-auth__title">Vidyashilp School OS</div>' +
              '<div id="vis-auth-status" class="vis-auth__sub">Loading school data…</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // Kick off after DOM + scripts are ready. The babel-transformed app.jsx
  // runs asynchronously, so init() polls briefly for window.__bootApp.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
