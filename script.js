// Top segmented nav: move green pill to clicked tab
const topTabs = document.querySelectorAll('.top-tab');

topTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    topTabs.forEach((t) => t.classList.remove('top-tab-active'));
    tab.classList.add('top-tab-active');
  });
});

// Share code overlay behaviour
const shareButton = document.querySelector('.share-code-button');
const inviteInput = document.getElementById('invite-input');
const overlay = document.getElementById('share-overlay');
const overlayClose = document.querySelector('.overlay-close');

shareButton.addEventListener('click', () => {
  // Clear the input when sharing
  inviteInput.value = '';

  // Show the overlay with static example code
  overlay.style.display = 'flex';
});

overlayClose.addEventListener('click', () => {
  overlay.style.display = 'none';
});

// Optional: clicking outside panel closes overlay
overlay.addEventListener('click', (event) => {
  if (event.target === overlay) {
    overlay.style.display = 'none';
  }
});
