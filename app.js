const form = document.getElementById('bpForm');
const recordsList = document.getElementById('records');
const clearBtn = document.getElementById('clearBtn');

// Theme management
const themeSwitch = document.getElementById('themeSwitch');
const themeLabel = document.getElementById('themeLabel');

function applyTheme(theme){
  if(theme === 'dark'){
    document.documentElement.setAttribute('data-theme','dark');
    if(themeSwitch) themeSwitch.checked = true;
    if(themeLabel) themeLabel.textContent = '深色';
  } else {
    document.documentElement.removeAttribute('data-theme');
    if(themeSwitch) themeSwitch.checked = false;
    if(themeLabel) themeLabel.textContent = '淺色';
  }
}

function initTheme(){
  const saved = localStorage.getItem('theme');
  if(saved){
    applyTheme(saved);
  } else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches){
    applyTheme('dark');
  } else {
    applyTheme('light');
  }
}

if(themeSwitch){
  themeSwitch.addEventListener('change', e=>{
    const t = e.target.checked ? 'dark' : 'light';
    localStorage.setItem('theme', t);
    applyTheme(t);
  });
}

initTheme();

let records = [];

function nowString(){
  const d = new Date();
  return d.toLocaleString();
}

function render(){
  recordsList.innerHTML = '';
  records.slice().reverse().forEach((r, idx)=>{
    const li = document.createElement('li');
    li.innerHTML = `<strong>${r.sbp}/${r.dbp} mmHg</strong> <span class="pill">脈搏 ${r.pulse||'-'}</span>
      <div class="meta">${r.datetime} · 藥物: ${r.medText}${r.note? ' · 備註: '+r.note : ''}</div>`;
    recordsList.appendChild(li);
  });
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const sbp = document.getElementById('sbp').value.trim();
  const dbp = document.getElementById('dbp').value.trim();
  if(!sbp || !dbp) return;
  const pulse = document.getElementById('pulse').value.trim();
  const medication = document.getElementById('medication').value;
  const medText = ({none:'無',taken:'已服藥',not_taken:'未服藥'})[medication]||medication;
  const note = document.getElementById('note').value.trim();
  const record = {
    sbp, dbp, pulse, medication, medText, note,
    datetime: nowString()
  };
  records.push(record);
  render();
  form.reset();
});

clearBtn.addEventListener('click', ()=>{
  if(!confirm('確定要清除所有紀錄嗎？')) return;
  records = [];
  render();
});

// 初始渲染
render();
