function showLogin(){document.getElementById('loginModal').classList.remove('hidden')}function hideLogin(){document.getElementById('loginModal').classList.add('hidden')}
function toggleMenu(){document.getElementById('mainNav').classList.toggle('open')}
function scrollToSection(id){document.getElementById(id).scrollIntoView({behavior:'smooth'})}
function login(){const e=document.getElementById('loginEmail').value.trim().toLowerCase(),p=document.getElementById('loginPassword').value;let role=null;
if(e==='admin@straders.local'&&p==='Admin!123')role='admin';
const clients=JSON.parse(localStorage.getItem('stradersClients')||'[]');
if((e==='client@straders.local'||clients.some(client=>String(client.email).toLowerCase()===e))&&p==='Client123!')role='client';
if(!role){document.getElementById('loginError').textContent='Invalid demo login.';return}sessionStorage.setItem('stradersRole',role);sessionStorage.setItem('stradersClientEmail',e);location.href='dashboard.html'}