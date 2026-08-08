// ---------- In-memory "database" ----------
  let records = [
    { id: 1, name: "Ananya Rao", course: "B.Tech CSE", email: "ananya.rao@college.edu", grade: "A+" },
    { id: 2, name: "Rohit Verma", course: "B.Sc IT", email: "rohit.verma@college.edu", grade: "B+" },
    { id: 3, name: "Meera Iyer", course: "BCA", email: "meera.iyer@college.edu", grade: "A" },
    { id: 4, name: "Kabir Singh", course: "B.Tech ECE", email: "kabir.singh@college.edu", grade: "In Progress" },
  ];
  let nextId = 5;
  let editingId = null;   // null = create mode, otherwise = update mode
  let deleteTargetId = null;
  let searchTerm = "";

  const cardGrid = document.getElementById('cardGrid');
  const countLine = document.getElementById('countLine');
  const searchInput = document.getElementById('searchInput');
  const formOverlay = document.getElementById('formOverlay');
  const confirmOverlay = document.getElementById('confirmOverlay');
  const recForm = document.getElementById('recForm');
  const formTitle = document.getElementById('formTitle');
  const formSub = document.getElementById('formSub');
  const toast = document.getElementById('toast');

  const inName = document.getElementById('in-name');
  const inCourse = document.getElementById('in-course');
  const inEmail = document.getElementById('in-email');
  const inGrade = document.getElementById('in-grade');

  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(()=> toast.classList.remove('show'), 2200);
  }

  function gradeClass(){ return ''; } // reserved for future color variants

  // ---------- READ (render) ----------
  function render(){
    const term = searchTerm.trim().toLowerCase();
    const visible = records.filter(r =>
      !term ||
      r.name.toLowerCase().includes(term) ||
      r.course.toLowerCase().includes(term) ||
      r.email.toLowerCase().includes(term)
    );

    countLine.textContent = `${visible.length} of ${records.length} record${records.length===1?'':'s'} shown`;

    if(visible.length === 0){
      cardGrid.innerHTML = `<div class="empty-state"><strong>No matching records</strong>Try a different search, or add a new entry.</div>`;
      return;
    }

    cardGrid.innerHTML = visible.map(r => `
      <div class="rec-card" data-id="${r.id}">
        <div class="rec-id">RECORD #${String(r.id).padStart(4,'0')}</div>
        <h3 class="rec-name">${escapeHtml(r.name)}</h3>
        <div class="rec-row"><span>Course</span><span>${escapeHtml(r.course)}</span></div>
        <div class="rec-row"><span>Email</span><span>${escapeHtml(r.email)}</span></div>
        <div class="rec-row"><span>Grade</span><span><span class="grade-pill">${escapeHtml(r.grade)}</span></span></div>
        <div class="rec-actions">
          <button class="edit-btn" onclick="openEdit(${r.id})">Edit</button>
          <button class="del-btn" onclick="openDeleteConfirm(${r.id})">Delete</button>
        </div>
      </div>
    `).join('');
  }

  function escapeHtml(str){
    return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  // ---------- CREATE / UPDATE (shared form) ----------
  function openCreate(){
    editingId = null;
    formTitle.textContent = "New Record";
    formSub.textContent = "Fill in the card below";
    document.getElementById('saveBtn').textContent = "Save entry";
    recForm.reset();
    clearErrors();
    formOverlay.classList.add('show');
    setTimeout(()=> inName.focus(), 50);
  }

  function openEdit(id){
    const r = records.find(x => x.id === id);
    if(!r) return;
    editingId = id;
    formTitle.textContent = "Edit Record";
    formSub.textContent = `Updating record #${String(id).padStart(4,'0')}`;
    document.getElementById('saveBtn').textContent = "Update entry";
    inName.value = r.name;
    inCourse.value = r.course;
    inEmail.value = r.email;
    inGrade.value = r.grade;
    clearErrors();
    formOverlay.classList.add('show');
    setTimeout(()=> inName.focus(), 50);
  }

  function closeForm(){
    formOverlay.classList.remove('show');
  }

  function clearErrors(){
    ['f-name','f-course','f-email'].forEach(id => document.getElementById(id).classList.remove('invalid'));
  }

  function validate(){
    let ok = true;
    clearErrors();
    const nameOk = /^[a-zA-Z\s.'-]{2,}$/.test(inName.value.trim());
    const courseOk = inCourse.value.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inEmail.value.trim());
    if(!nameOk){ document.getElementById('f-name').classList.add('invalid'); ok = false; }
    if(!courseOk){ document.getElementById('f-course').classList.add('invalid'); ok = false; }
    if(!emailOk){ document.getElementById('f-email').classList.add('invalid'); ok = false; }
    return ok;
  }

  recForm.addEventListener('submit', function(e){
    e.preventDefault();
    if(!validate()) return;

    const payload = {
      name: inName.value.trim(),
      course: inCourse.value.trim(),
      email: inEmail.value.trim(),
      grade: inGrade.value
    };

    if(editingId === null){
      // CREATE
      records.push({ id: nextId++, ...payload });
      showToast(`Created record for ${payload.name}`);
    } else {
      // UPDATE
      const idx = records.findIndex(r => r.id === editingId);
      if(idx !== -1) records[idx] = { id: editingId, ...payload };
      showToast(`Updated record for ${payload.name}`);
    }
    closeForm();
    render();
  });

  document.getElementById('newEntryBtn').addEventListener('click', openCreate);
  document.getElementById('cancelBtn').addEventListener('click', closeForm);
  formOverlay.addEventListener('click', e => { if(e.target === formOverlay) closeForm(); });

  // ---------- DELETE ----------
  function openDeleteConfirm(id){
    const r = records.find(x => x.id === id);
    if(!r) return;
    deleteTargetId = id;
    document.getElementById('confirmName').textContent = `"${r.name}" — record #${String(id).padStart(4,'0')} will be permanently removed.`;
    confirmOverlay.classList.add('show');
  }
  function closeConfirm(){
    confirmOverlay.classList.remove('show');
    deleteTargetId = null;
  }
  document.getElementById('confirmCancel').addEventListener('click', closeConfirm);
  confirmOverlay.addEventListener('click', e => { if(e.target === confirmOverlay) closeConfirm(); });
  document.getElementById('confirmDelete').addEventListener('click', function(){
    if(deleteTargetId === null) return;
    const r = records.find(x => x.id === deleteTargetId);
    records = records.filter(x => x.id !== deleteTargetId);
    showToast(`Deleted record for ${r ? r.name : 'entry'}`);
    closeConfirm();
    render();
  });

  // ---------- SEARCH (part of READ) ----------
  searchInput.addEventListener('input', function(){
    searchTerm = this.value;
    render();
  });

  // Keyboard: Esc closes any open modal
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape'){ closeForm(); closeConfirm(); }
  });

  // expose for inline onclick handlers
  window.openEdit = openEdit;
  window.openDeleteConfirm = openDeleteConfirm;

  render();
