// Flip the 3D card when clicked
function flipCard() {
  const card = document.getElementById('id-card');
  if (card) {
    card.classList.toggle('flipped');
  }
}

// Initialize Lucide icons when the page loads
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
