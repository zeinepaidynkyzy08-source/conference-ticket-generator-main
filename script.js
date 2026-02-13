document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('ticket-form');
  const avatarInput = document.getElementById('avatar');
  const ticketPreview = document.getElementById('ticket-preview');
  const ticketAvatar = document.querySelector('.ticket-avatar');
  const ticketName = document.getElementById('ticket-name');
  const ticketEmail = document.getElementById('ticket-email');
  const cardName = document.getElementById('card-name');
  const cardGithub = document.getElementById('card-github');
  const githubInput = document.getElementById('github');

  const defaultAvatar = ticketPreview.getAttribute('data-default-avatar');

  function setAvatarSrc(src) {
    ticketPreview.setAttribute('data-avatar', src);
    const v = ticketPreview.getAttribute('data-avatar') || defaultAvatar;
    ticketAvatar.src = v;
  }

  avatarInput.addEventListener('change', () => {
    const file = avatarInput.files && avatarInput.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarSrc(url);
    } else {
      setAvatarSrc(defaultAvatar);
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const github = githubInput.value.trim();

    const prefix = githubInput.getAttribute('data-prefix') || '';
    let githubHandle = github;
    if (github && !github.startsWith(prefix)) githubHandle = prefix + github;

    ticketName.textContent = name || 'Guest';
    ticketEmail.textContent = email || 'no-reply@example.com';
    cardName.textContent = name || 'Guest';
    cardGithub.textContent = githubHandle || prefix + 'yourusername';

    const file = avatarInput.files && avatarInput.files[0];
    if (file) {
      setAvatarSrc(URL.createObjectURL(file));
    } else {
      const imgFromAttr = ticketPreview.getAttribute('data-avatar') || defaultAvatar;
      setAvatarSrc(imgFromAttr);
    }

    const ticketNumberEl = document.getElementById('ticket-number');
    if (ticketNumberEl) {
      const random = Math.floor(10000 + Math.random() * 89999);
      ticketNumberEl.textContent = '#' + random;
      ticketPreview.setAttribute('data-ticket-number', ticketNumberEl.textContent);
    }

    ticketPreview.hidden = false;
    ticketPreview.scrollIntoView({ behavior: 'smooth' });
  });

});
