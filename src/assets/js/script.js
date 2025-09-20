// script.js - handles forms, modals and small UX features
document.addEventListener('DOMContentLoaded', () => {
  // Team modal content population (about page)
  const teamModalEl = document.getElementById('teamModal');
  if (teamModalEl) {
    teamModalEl.addEventListener('show.bs.modal', (evt) => {
      const button = evt.relatedTarget;
      const name = button.getAttribute('data-name') || 'Member';
      const role = button.getAttribute('data-role') || '';
      const desc = button.getAttribute('data-desc') || '';
      teamModalEl.querySelector('.modal-title').textContent = name;
      const roleEl = document.getElementById('teamModalRole');
      const descEl = document.getElementById('teamModalDesc');
      if (roleEl) roleEl.innerHTML = 'Role: ' + role;
      if (descEl) descEl.textContent = desc;
    });
  }

  // Subscribe form (in index)
  const subscribeForm = document.getElementById('subscribeForm');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = subscribeForm.querySelector('[name="subEmail"]').value.trim();
      if (!email) return;
      // Store in localStorage as demo
      const subs = JSON.parse(localStorage.getItem('bootstrap_task_subs') || '[]');
      subs.push({ email, date: new Date().toISOString() });
      localStorage.setItem('bootstrap_task_subs', JSON.stringify(subs));
      // close modal and show thanks
      const modal = bootstrap.Modal.getInstance(document.getElementById('newsletterModal'));
      if (modal) modal.hide();
      const tmodal = new bootstrap.Modal(document.getElementById('thanksModal'));
      tmodal.show();
      subscribeForm.reset();
    });
  }

  // CONTACT FORM (save to localStorage and show modal)
  const contactForm = document.getElementById('contactForm');
  const saveLocalBtn = document.getElementById('saveLocalBtn');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        return;
      }
      saveSubmissionFromContactForm();
      contactForm.reset();
      contactForm.classList.remove('was-validated');
      const tmodal = new bootstrap.Modal(document.getElementById('thanksModal'));
      tmodal.show();
    });
  }
  if (saveLocalBtn) {
    saveLocalBtn.addEventListener('click', () => {
      // validate quickly
      const contactFormLocal = document.getElementById('contactForm');
      if (!contactFormLocal.checkValidity()) {
        contactFormLocal.classList.add('was-validated');
        return;
      }
      saveSubmissionFromContactForm();
      contactFormLocal.reset();
      const tmodal = new bootstrap.Modal(document.getElementById('thanksModal'));
      tmodal.show();
    });
  }

  // View saved submissions button
  const viewSubBtn = document.getElementById('viewSubmissionsBtn');
  if (viewSubBtn) {
    viewSubBtn.addEventListener('click', () => {
      const submissions = JSON.parse(localStorage.getItem('bootstrap_task_submissions') || '[]');
      const pre = document.getElementById('submissionsPre');
      pre.textContent = submissions.length ? JSON.stringify(submissions, null, 2) : 'No saved submissions';
      const modal = new bootstrap.Modal(document.getElementById('submissionsModal'));
      modal.show();
    });
  }

  const clearBtn = document.getElementById('clearSubmissionsBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      localStorage.removeItem('bootstrap_task_submissions');
      document.getElementById('submissionsPre').textContent = 'Cleared';
    });
  }

  // Utility - save submission
  function saveSubmissionFromContactForm() {
    const name = document.getElementById('name')?.value?.trim() || '';
    const email = document.getElementById('email')?.value?.trim() || '';
    const subject = document.getElementById('subject')?.value?.trim() || '';
    const message = document.getElementById('message')?.value?.trim() || '';
    const submissions = JSON.parse(localStorage.getItem('bootstrap_task_submissions') || '[]');
    submissions.push({ id: Date.now(), name, email, subject, message, savedAt: new Date().toISOString() });
    localStorage.setItem('bootstrap_task_submissions', JSON.stringify(submissions));
  }
});
