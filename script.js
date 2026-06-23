// Programmatic Sound Effects using Web Audio API
class AudioHelper {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playClick() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(500, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playSuccess() {
    this.init();
    if (!this.ctx) return;
    const notes = [293.66, 349.23, 440.00, 587.33]; // D4, F4, A4, D5 arpeggio
    const now = this.ctx.currentTime;

    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);

      gain.gain.setValueAtTime(0, now + index * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + index * 0.08 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.4);
    });
  }
}

const sound = new AudioHelper();

// Tab switching logic
function switchTab(tabId) {
  sound.playClick();
  
  // Hide all tab contents
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(c => c.classList.add('hidden'));

  // Show selected content
  const activeContent = document.getElementById(`content-${tabId}`);
  if (activeContent) {
    activeContent.classList.remove('hidden');
  }

  // Update active state on nav buttons
  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(b => b.classList.remove('active'));

  const activeButton = document.getElementById(`tab-${tabId}`);
  if (activeButton) {
    activeButton.classList.add('active');
  }
}

// Multi-step Complaint Form Wizard logic
let currentStep = 1;

function goToStep(stepNum) {
  sound.playClick();

  // Validate step 1 fields before going to step 2
  if (currentStep === 1 && stepNum === 2) {
    const name = document.getElementById('comp-name').value.trim();
    const phone = document.getElementById('comp-phone').value.trim();
    const email = document.getElementById('comp-email').value.trim();
    const district = document.getElementById('comp-district').value.trim();

    if (!name || !phone || !email || !district) {
      alert('Please fill out all personal details before proceeding! 📑');
      return;
    }
  }

  // Validate step 2 fields before going to step 3
  if (currentStep === 2 && stepNum === 3) {
    const desc = document.getElementById('comp-desc').value.trim();
    if (!desc) {
      alert('Please explain your issue in the text area! 📝');
      return;
    }
  }

  // Transition steps
  document.getElementById(`step-${currentStep}`).classList.add('hidden');
  document.getElementById(`step-${stepNum}`).classList.remove('hidden');
  
  currentStep = stepNum;
  document.getElementById('wizard-step-label').textContent = `STEP ${stepNum} OF 3`;
}

// Submit Complaint logic
function submitComplaint() {
  const declare = document.getElementById('comp-declare').checked;
  if (!declare) {
    alert('Please click the checkbox to declare that details are correct! ⚠️');
    return;
  }

  sound.playSuccess();

  // Retrieve values
  const name = document.getElementById('comp-name').value;
  const phone = document.getElementById('comp-phone').value;
  const district = document.getElementById('comp-district').value;
  const category = document.getElementById('comp-category').value;
  const desc = document.getElementById('comp-desc').value;

  // Format date
  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, '0')}-${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()}`;

  // Generate reference ID
  const refNum = `IRPO/COMP/${Math.floor(100000 + Math.random() * 900000)}`;

  // Populate Receipt Sheet
  document.getElementById('rec-name').textContent = name;
  document.getElementById('rec-phone').textContent = phone;
  document.getElementById('rec-district').textContent = district;
  document.getElementById('rec-category').textContent = category;
  document.getElementById('rec-desc').textContent = desc;
  document.getElementById('receipt-date').textContent = dateStr;
  document.getElementById('rec-ref').textContent = refNum;

  // Swap Form Wizard for Success Receipt
  document.getElementById('complaint-wizard').classList.add('hidden');
  document.getElementById('complaint-receipt').classList.remove('hidden');
}

// Reset Form fields
function resetComplaintForm() {
  sound.playClick();

  document.getElementById('comp-name').value = '';
  document.getElementById('comp-phone').value = '';
  document.getElementById('comp-email').value = '';
  document.getElementById('comp-district').value = '';
  document.getElementById('comp-desc').value = '';
  document.getElementById('comp-declare').checked = false;

  // Return to wizard step 1
  document.getElementById('step-1').classList.remove('hidden');
  document.getElementById('step-2').classList.add('hidden');
  document.getElementById('step-3').classList.add('hidden');
  currentStep = 1;
  document.getElementById('wizard-step-label').textContent = 'STEP 1 OF 3';

  // Toggle visible elements
  document.getElementById('complaint-wizard').classList.remove('hidden');
  document.getElementById('complaint-receipt').classList.add('hidden');
}

// Print Receipt logic
function printReceipt() {
  sound.playClick();
  window.print();
}

// Stats Animation (simple count up on page load)
function animateStats() {
  const config = [
    { id: 'stat-cases', end: 12480, speed: 20 },
    { id: 'stat-resolved', end: 11890, speed: 20 },
    { id: 'stat-districts', end: 38, speed: 50 },
    { id: 'stat-members', end: 2500, speed: 20 }
  ];

  config.forEach(item => {
    const el = document.getElementById(item.id);
    if (!el) return;

    let start = 0;
    const step = Math.ceil(item.end / 50);

    const timer = setInterval(() => {
      start += step;
      if (start >= item.end) {
        start = item.end;
        clearInterval(timer);
      }
      el.textContent = start.toLocaleString();
    }, item.speed);
  });
}

// Initialize Lucide icons & trigger stats animation on page load
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
  animateStats();
});
