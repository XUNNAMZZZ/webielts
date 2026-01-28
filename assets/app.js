const toggleButtons = document.querySelectorAll('.toggle-btn');
const forms = document.querySelectorAll('.auth-form');
const roleSelect = document.getElementById('roleSelect');
const teacherSchool = document.getElementById('teacherSchool');
const loginForm = document.getElementById('login');
const registerForm = document.getElementById('register');

const getStoredRole = () => localStorage.getItem('ielts-role') || 'student';
const setStoredRole = (role) => localStorage.setItem('ielts-role', role);

const updateNavVisibility = () => {
  const role = getStoredRole();
  document.querySelectorAll('[data-role="teacher"]').forEach((item) => {
    item.classList.toggle('hidden', role !== 'teacher');
  });
};

toggleButtons.forEach((button) => {
  button.addEventListener('click', () => {
    toggleButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const target = button.dataset.target;
    forms.forEach((form) => {
      form.classList.toggle('hidden', form.id !== target);
    });
  });
});

if (roleSelect) {
  const syncTeacherField = (value) => {
    const isTeacher = value === 'teacher';
    teacherSchool?.classList.toggle('hidden', !isTeacher);
  };

  roleSelect.addEventListener('change', (event) => {
    syncTeacherField(event.target.value);
  });
  syncTeacherField(roleSelect.value);
}

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    window.location.href = 'home.html';
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const role = roleSelect?.value || 'student';
    setStoredRole(role);
    window.location.href = 'home.html';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateNavVisibility();
});

updateNavVisibility();
