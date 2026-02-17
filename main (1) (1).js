/* ============================================
   SPORTS FANTASY DASHBOARD - MAIN JAVASCRIPT
   ============================================ */

// Authentication Modal Functions
const loginContainer = document.getElementById('loginContainer');
const signupContainer = document.getElementById('signupContainer');
const openLogin = document.getElementById('openLogin');
const openSignup = document.getElementById('openSignup');
const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');

// Open Login Modal
if (openLogin) {
  openLogin.addEventListener('click', () => {
    loginContainer.style.display = 'flex';
  });
}

// Open Signup Modal
if (openSignup) {
  openSignup.addEventListener('click', () => {
    signupContainer.style.display = 'flex';
  });
}

// Close Login Modal
if (closeLogin) {
  closeLogin.addEventListener('click', () => {
    loginContainer.style.display = 'none';
  });
}

// Close Signup Modal
if (closeSignup) {
  closeSignup.addEventListener('click', () => {
    signupContainer.style.display = 'none';
  });
}

// Show Signup from Login
if (showSignup) {
  showSignup.addEventListener('click', () => {
    loginContainer.style.display = 'none';
    signupContainer.style.display = 'flex';
  });
}

// Show Login from Signup
if (showLogin) {
  showLogin.addEventListener('click', () => {
    signupContainer.style.display = 'none';
    loginContainer.style.display = 'flex';
  });
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
  if (event.target === loginContainer) {
    loginContainer.style.display = 'none';
  }
  if (event.target === signupContainer) {
    signupContainer.style.display = 'none';
  }
});

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Close mobile menu when link is clicked
if (navLinks) {
  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Sport Selector Toggle
const sportBtns = document.querySelectorAll('.sport-btn');

sportBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    sportBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const sport = btn.getAttribute('data-sport');
    toggleSportContent(sport);
  });
});

// Toggle Sport Content
function toggleSportContent(sport) {
  const footballContent = document.getElementById('footballContent');
  const cricketContent = document.getElementById('cricketContent');
  
  if (footballContent && cricketContent) {
    if (sport === 'football') {
      footballContent.style.display = 'block';
      cricketContent.style.display = 'none';
    } else {
      footballContent.style.display = 'none';
      cricketContent.style.display = 'block';
    }
  }
}

// Player Search & Filter
const playerSearch = document.getElementById('playerSearch');
const filterBtns = document.querySelectorAll('.filter-btn');

if (playerSearch) {
  playerSearch.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const playerCards = document.querySelectorAll('.player-card');
    
    playerCards.forEach(card => {
      const playerName = card.querySelector('.player-name')?.textContent.toLowerCase() || '';
      if (playerName.includes(searchTerm)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

// Filter by Role
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const role = btn.getAttribute('data-role');
    filterPlayersByRole(role);
  });
});

function filterPlayersByRole(role) {
  const playerCards = document.querySelectorAll('.player-card');
  
  playerCards.forEach(card => {
    const playerRole = card.getAttribute('data-role') || '';
    
    if (role === 'all' || playerRole === role) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

// Simulate Live Match Updates
function updateLiveMatch() {
  const matchTime = document.getElementById('matchTime');
  const argentinaScore = document.getElementById('argentinaScore');
  const portugalScore = document.getElementById('portugalScore');
  const totalGoals = document.getElementById('totalGoals');
  const timelineText = document.getElementById('timelineText');
  const timeProgress = document.getElementById('timeProgress');
  
  if (matchTime) {
    // Simulate time update
    let minutes = parseInt(matchTime.textContent) || 0;
    minutes += 1;
    
    if (minutes <= 45) {
      matchTime.textContent = minutes + ':00';
      timelineText.textContent = `First Half - ${minutes}:00`;
      timeProgress.style.width = (minutes / 45) * 100 + '%';
    } else if (minutes <= 90) {
      matchTime.textContent = (minutes - 45) + ':00';
      timelineText.textContent = `Second Half - ${minutes - 45}:00`;
      timeProgress.style.width = (minutes / 90) * 100 + '%';
    }
    
    // Reset after 90 minutes
    if (minutes > 90) {
      minutes = 0;
    }
  }
}

// Simulate Cricket Match Updates
function updateCricketMatch() {
  const cricketOvers = document.getElementById('cricketOvers');
  const indiaScore = document.getElementById('indiaScore');
  const runRate = document.getElementById('runRate');
  
  if (cricketOvers) {
    let overs = parseFloat(cricketOvers.textContent) || 0;
    overs += 0.1;
    
    if (overs.toString().split('.')[1].length > 1) {
      overs = Math.floor(overs) + 1 + 0.0;
    }
    
    if (overs >= 20) {
      overs = 0;
    }
    
    cricketOvers.textContent = overs.toFixed(1);
  }
}

// Form Validation
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (validateEmail(email) && password.length >= 6) {
      alert('Login successful!');
      loginContainer.style.display = 'none';
      loginForm.reset();
      updateAuthUI();
    } else {
      alert('Please enter valid credentials');
    }
  });
}

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const username = document.getElementById('signupUsername').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (name && validateEmail(email) && username.length >= 4 && password === confirmPassword && password.length >= 6) {
      alert('Account created successfully!');
      signupContainer.style.display = 'none';
      signupForm.reset();
      updateAuthUI();
    } else {
      alert('Please fill all fields correctly');
    }
  });
}

// Email Validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Update Auth UI (show profile after login)
function updateAuthUI() {
  const authButtons = document.getElementById('authButtons');
  const userProfile = document.getElementById('userProfile');
  
  if (authButtons && userProfile) {
    authButtons.style.display = 'none';
    userProfile.style.display = 'flex';
  }
}

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    const authButtons = document.getElementById('authButtons');
    const userProfile = document.getElementById('userProfile');
    
    if (authButtons && userProfile) {
      userProfile.style.display = 'none';
      authButtons.style.display = 'flex';
    }
  });
}

// Sample Players Data
const playersData = [
  { name: 'Cristiano Ronaldo', role: 'forward', team: 'Al Nassr', points: 850 },
  { name: 'Lionel Messi', role: 'forward', team: 'Inter Miami', points: 820 },
  { name: 'Neymar Jr', role: 'midfielder', team: 'Al Hilal', points: 780 },
  { name: 'Kevin De Bruyne', role: 'midfielder', team: 'Manchester City', points: 900 },
  { name: 'Robert Lewandowski', role: 'forward', team: 'Barcelona', points: 810 },
  { name: 'Virgil van Dijk', role: 'defender', team: 'Liverpool', points: 720 },
  { name: 'Sergio Gómez', role: 'defender', team: 'Manchester City', points: 650 },
  { name: 'Manuel Neuer', role: 'goalkeeper', team: 'Bayern Munich', points: 700 },
];

// Populate Players Grid
function populatePlayersGrid() {
  const playersGrid = document.getElementById('playersGrid');
  
  if (playersGrid) {
    playersGrid.innerHTML = '';
    
    playersData.forEach((player, index) => {
      const playerCard = document.createElement('div');
      playerCard.className = 'player-card';
      playerCard.setAttribute('data-role', player.role);
      
      // Generate SVG image with player initials
      const initials = player.name.split(' ').map(n => n[0]).join('');
      const colors = ['#0077be', '#ff6b35', '#4caf50', '#ffc107', '#e91e63', '#9c27b0'];
      const bgColor = colors[index % colors.length];
      
      playerCard.innerHTML = `
        <svg width="100%" height="200" xmlns="http://www.w3.org/2000/svg">
          <rect width="100%" height="100%" fill="${bgColor}"/>
          <text x="50%" y="50%" font-size="60" fill="white" text-anchor="middle" dominant-baseline="central" font-weight="bold">${initials}</text>
          <text x="50%" y="80%" font-size="18" fill="rgba(255,255,255,0.8)" text-anchor="middle" font-weight="600">${player.role.toUpperCase()}</text>
        </svg>
        <div class="player-info">
          <div class="player-name">${player.name}</div>
          <div class="player-role">${player.role.toUpperCase()} • ${player.team}</div>
          <div class="player-stats">
            <div class="stat">
              <div class="stat-number">${player.points}</div>
              <div class="stat-name">Points</div>
            </div>
            <div class="stat">
              <div class="stat-number">${Math.floor(Math.random() * 20)}</div>
              <div class="stat-name">Goals</div>
            </div>
          </div>
        </div>
      `;
      
      playersGrid.appendChild(playerCard);
    });
  }
}

// Sample Leaderboard Data
const leaderboardData = [
  { rank: 1, name: 'Kevin De Bruyne', team: 'Manchester City', role: 'MID', points: 900, form: '⭐⭐⭐⭐⭐' },
  { rank: 2, name: 'Cristiano Ronaldo', team: 'Al Nassr', role: 'FWD', points: 850, form: '⭐⭐⭐⭐' },
  { rank: 3, name: 'Lionel Messi', team: 'Inter Miami', role: 'FWD', points: 820, form: '⭐⭐⭐⭐' },
  { rank: 4, name: 'Robert Lewandowski', team: 'Barcelona', role: 'FWD', points: 810, form: '⭐⭐⭐⭐' },
  { rank: 5, name: 'Neymar Jr', team: 'Al Hilal', role: 'MID', points: 780, form: '⭐⭐⭐' },
  { rank: 6, name: 'Virgil van Dijk', team: 'Liverpool', role: 'DEF', points: 720, form: '⭐⭐⭐' },
  { rank: 7, name: 'Manuel Neuer', team: 'Bayern Munich', role: 'GK', points: 700, form: '⭐⭐⭐' },
  { rank: 8, name: 'Sergio Gómez', team: 'Manchester City', role: 'DEF', points: 650, form: '⭐⭐' },
];

// Populate Leaderboard
function populateLeaderboard() {
  const leaderboardBody = document.getElementById('leaderboardBody');
  
  if (leaderboardBody) {
    leaderboardBody.innerHTML = '';
    
    leaderboardData.forEach(player => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${player.rank}</td>
        <td>${player.name}</td>
        <td>${player.team}</td>
        <td>${player.role}</td>
        <td><strong>${player.points}</strong></td>
        <td>${player.form}</td>
      `;
      
      leaderboardBody.appendChild(row);
    });
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  populatePlayersGrid();
  populateLeaderboard();
  
  // Update live matches every 10 seconds
  setInterval(updateLiveMatch, 10000);
  setInterval(updateCricketMatch, 5000);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Add confetti animation on special events
function triggerConfetti() {
  const confettiContainer = document.getElementById('confettiContainer');
  if (!confettiContainer) return;
  
  for (let i = 0; i < 50; i++) {
    const confetto = document.createElement('div');
    confetto.style.position = 'fixed';
    confetto.style.width = '10px';
    confetto.style.height = '10px';
    confetto.style.backgroundColor = ['#0077be', '#ff6b35', '#ffc107', '#4caf50'][Math.floor(Math.random() * 4)];
    confetto.style.left = Math.random() * window.innerWidth + 'px';
    confetto.style.top = '-10px';
    confetto.style.opacity = Math.random();
    confetto.style.borderRadius = '50%';
    confetto.style.pointerEvents = 'none';
    confetto.style.zIndex = '999';
    
    confettiContainer.appendChild(confetto);
    
    let top = 0;
    const duration = 3000 + Math.random() * 2000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;
      
      if (progress < 1) {
        top = progress * window.innerHeight;
        confetto.style.top = top + 'px';
        confetto.style.opacity = 1 - progress;
        requestAnimationFrame(animate);
      } else {
        confetto.remove();
      }
    };
    
    animate();
  }
}

// Export functions for use in HTML
window.triggerConfetti = triggerConfetti;
window.updateAuthUI = updateAuthUI;
