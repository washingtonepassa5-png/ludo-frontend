let users = [];
let currentUser = null;

function toggleAuth() {
  document.getElementById("signup-section").style.display =
    document.getElementById("signup-section").style.display === "none" ? "block" : "none";
  document.getElementById("login-section").style.display =
    document.getElementById("login-section").style.display === "none" ? "block" : "none";
}

function signUp() {
  const username = document.getElementById("signup-username").value;
  const email = document.getElementById("signup-email").value;
  const phone = document.getElementById("signup-phone").value;
  const password = document.getElementById("signup-password").value;
  if(username && email && phone && password) {
    users.push({username, email, phone, password, points: 0});
    currentUser = {username, email, phone, password, points: 0};
    showDashboard();
  } else {
    alert("Please fill all fields");
  }
}

function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;
  const user = users.find(u => u.username === username && u.password === password);
  if(user) {
    currentUser = user;
    showDashboard();
  } else {
    alert("Invalid credentials");
  }
}

function showDashboard() {
  document.getElementById("auth-container").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("user-name").textContent = currentUser.username;
  document.getElementById("profile-username").textContent = currentUser.username;
  document.getElementById("profile-email").textContent = currentUser.email;
  document.getElementById("profile-phone").textContent = currentUser.phone;
  document.getElementById("points-value").textContent = currentUser.points;
}

function logout() {
  currentUser = null;
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("auth-container").style.display = "block";
}

function closePanels() {
  document.querySelectorAll('.panel').forEach(p => p.style.display = "none");
}

function toggleProfile() { closePanels(); document.getElementById("profile-panel").style.display = "block"; }
function toggleRanking() { closePanels(); document.getElementById("ranking-panel").style.display = "block"; loadRanking(); }
function toggleInstructions() { closePanels(); document.getElementById("instructions-panel").style.display = "block"; }
function toggleWallet() { closePanels(); document.getElementById("wallet-panel").style.display = "block"; }
function toggleDeposit() { closePanels(); document.getElementById("deposit-panel").style.display = "block"; }
function toggleWithdraw() { closePanels(); document.getElementById("withdraw-panel").style.display = "block"; }
function togglePoints() { closePanels(); document.getElementById("points-panel").style.display = "block"; }
function togglePair() { alert("Pairing feature coming soon!"); }

function loadRanking() {
  const list = document.getElementById("ranking-list");
  list.innerHTML = "";
  users.sort((a,b)=>b.points-a.points).slice(0,10).forEach((u,i)=>{
    const li = document.createElement("li");
    li.textContent = `${i+1}. ${u.username} - ${u.points} pts`;
    list.appendChild(li);
  });
}
