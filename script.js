const topTabs = document.querySelectorAll('.top-tab');
const groupContent = document.getElementById('group-content');
const exploreContent = document.getElementById('explore-content');
const seatsContent = document.getElementById('seats-content');
const purchaseContent = document.getElementById('purchase-content');

topTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    topTabs.forEach((t) => t.classList.remove('top-tab-active'));
    tab.classList.add('top-tab-active');
    
    if (index === 0) {
      groupContent.style.display = 'block';
      exploreContent.style.display = 'none';
      seatsContent.style.display = 'none';
      purchaseContent.style.display = 'none';
    } else if (index === 1) {
      groupContent.style.display = 'none';
      exploreContent.style.display = 'block';
      seatsContent.style.display = 'none';
      purchaseContent.style.display = 'none';
    } else if (index === 2) {
      groupContent.style.display = 'none';
      exploreContent.style.display = 'none';
      seatsContent.style.display = 'block';
      purchaseContent.style.display = 'none';
    } else if (index === 3) {
      groupContent.style.display = 'none';
      exploreContent.style.display = 'none';
      seatsContent.style.display = 'none';
      purchaseContent.style.display = 'block';
    } else {
      groupContent.style.display = 'none';
      exploreContent.style.display = 'none';
      seatsContent.style.display = 'none';
      purchaseContent.style.display = 'none';
    }
  });
});

const inboxButton = document.querySelector('.inbox-button');
const inboxPopup = document.getElementById('inbox-popup');
const inboxPopupClose = document.getElementById('inbox-popup-close');

inboxButton.addEventListener('click', () => {
  inboxPopup.classList.toggle('show');
});

inboxPopupClose.addEventListener('click', () => {
  inboxPopup.classList.remove('show');
});

document.addEventListener('click', (event) => {
  if (!inboxButton.contains(event.target) && !inboxPopup.contains(event.target)) {
    inboxPopup.classList.remove('show');
  }
});

const searchButton = document.querySelector('.search-button');
const searchResult = document.getElementById('search-result');
const closeResult = document.getElementById('close-result');

searchButton.addEventListener('click', () => {
  const code = inviteInput.value.trim();
  
  if (code) {
    searchResult.classList.add('show');
  }
});

closeResult.addEventListener('click', () => {
  searchResult.classList.remove('show');
});

const shareButton = document.querySelector('.share-code-button');
const inviteInput = document.getElementById('invite-input');
const overlay = document.getElementById('share-overlay');
const overlayClose = document.querySelector('.overlay-close');
const copyLinkButton = document.querySelector('.copy-link-button');
const toast = document.getElementById('copy-toast');

shareButton.addEventListener('click', () => {
  inviteInput.value = '';

  overlay.style.display = 'flex';
});

overlayClose.addEventListener('click', () => {
  overlay.style.display = 'none';
});

copyLinkButton.addEventListener('click', () => {
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
});

overlay.addEventListener('click', (event) => {
  if (event.target === overlay) {
    overlay.style.display = 'none';
  }
});

document.addEventListener('click', (event) => {
  if (event.target.classList.contains('invite-accept-btn')) {
    const inviteItem = event.target.closest('.invite-item');
    inviteItem.remove();
    
    const groupVisualizerMini = document.getElementById('group-visualizer-mini');
    groupVisualizerMini.style.display = 'flex';
    
    const miniMembers = document.querySelector('.mini-members');
    miniMembers.innerHTML = `
      <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="You" class="mini-avatar">
      <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="Member" class="mini-avatar">
      <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="Member" class="mini-avatar">
      <div class="mini-avatar-wrapper">
        <img src="https://icons.veryicon.com/png/o/business/bss-business-support-system/an-crown-26.png" alt="Leader" class="mini-crown">
        <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="Leader" class="mini-avatar">
      </div>
    `;
    
    topTabs[1].click();
    
    setTimeout(() => {
      const leaderToast = document.getElementById('leader-toast');
      leaderToast.classList.add('show');
      setTimeout(() => {
        leaderToast.classList.remove('show');
      }, 2000);
    }, 300);
    
    inboxPopup.classList.remove('show');
  }
  
  if (event.target.classList.contains('invite-decline-btn')) {
    const inviteItem = event.target.closest('.invite-item');
    inviteItem.remove();
  }
});

const joinButton = document.querySelector('.join-button');
const groupVisualizerMini = document.getElementById('group-visualizer-mini');

if (joinButton) {
  joinButton.addEventListener('click', () => {
    const searchResult = document.getElementById('search-result');
    if (searchResult) {
      searchResult.style.display = 'none';
    }
    
    const miniMembers = document.querySelector('.mini-members');
    miniMembers.innerHTML = `
      <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="You" class="mini-avatar">
      <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="Member" class="mini-avatar">
      <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="Member" class="mini-avatar">
      <div class="mini-avatar-wrapper">
        <img src="https://icons.veryicon.com/png/o/business/bss-business-support-system/an-crown-26.png" alt="Leader" class="mini-crown">
        <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="Leader" class="mini-avatar">
      </div>
    `;
    
    const exploreTab = topTabs[1];
    exploreTab.click();
    
    setTimeout(() => {
      const leaderToast = document.getElementById('leader-toast');
      leaderToast.classList.add('show');
      setTimeout(() => {
        leaderToast.classList.remove('show');
      }, 2000);
    }, 300);
  });
}

const queuePopup = document.getElementById('queue-popup');

document.addEventListener('click', (event) => {
  if (event.target.classList.contains('event-ticket-btn')) {
    queuePopup.classList.add('show');
    
    setTimeout(() => {
      queuePopup.classList.remove('show');
      topTabs[2].click();
    }, 5000);
  }
});

const arenaView = document.getElementById('arena-view');
const sectionView = document.getElementById('section-view');
const pricingView = document.getElementById('pricing-view');
const backToArena = document.getElementById('back-to-arena');
const backToSection = document.getElementById('back-to-section');

document.addEventListener('click', (event) => {
  if (event.target.classList.contains('arena-section')) {
    arenaView.style.display = 'none';
    sectionView.style.display = 'block';
  }
});

document.addEventListener('click', (event) => {
  if (event.target.closest('.section-row.available')) {
    const row = event.target.closest('.section-row.available');
    const rowNum = row.dataset.row;
    document.getElementById('selected-row').textContent = rowNum;
    sectionView.style.display = 'none';
    pricingView.style.display = 'block';
  }
});

backToArena.addEventListener('click', () => {
  sectionView.style.display = 'none';
  arenaView.style.display = 'block';
});

backToSection.addEventListener('click', () => {
  pricingView.style.display = 'none';
  sectionView.style.display = 'block';
});

document.querySelector('.confirm-seats-btn').addEventListener('click', () => {
  topTabs[3].click();
});

const groupPaymentBtn = document.getElementById('group-payment');
const splitPaymentBtn = document.getElementById('split-payment');
const paymentAmount = document.getElementById('payment-amount');

groupPaymentBtn.addEventListener('click', () => {
  groupPaymentBtn.classList.add('active');
  splitPaymentBtn.classList.remove('active');
  paymentAmount.textContent = '$600';
});

splitPaymentBtn.addEventListener('click', () => {
  splitPaymentBtn.classList.add('active');
  groupPaymentBtn.classList.remove('active');
  paymentAmount.textContent = '$150';
});

const paymentForm = document.getElementById('payment-form');
const confirmationPopup = document.getElementById('confirmation-popup');
const confirmationClose = document.getElementById('confirmation-close');

paymentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const cardName = document.getElementById('card-name').value.trim();
  const cardNumber = document.getElementById('card-number').value.trim();
  const cardExpiry = document.getElementById('card-expiry').value.trim();
  const cardCVV = document.getElementById('card-cvv').value.trim();
  
  if (cardName && cardNumber && cardExpiry && cardCVV) {
    confirmationPopup.classList.add('show');
  }
});

confirmationClose.addEventListener('click', () => {
  confirmationPopup.classList.remove('show');
  
  paymentForm.reset();
  
  const groupVisualizerMini = document.getElementById('group-visualizer-mini');
  groupVisualizerMini.style.display = 'none';
  
  const miniMembers = document.querySelector('.mini-members');
  miniMembers.innerHTML = `
    <img src="https://img.freepik.com/premium-vector/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-vector-illustration_561158-3408.jpg" alt="You" class="mini-avatar">
  `;
  
  topTabs[0].click();
});
