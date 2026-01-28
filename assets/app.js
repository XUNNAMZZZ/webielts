const toggleButtons = document.querySelectorAll('.toggle-btn');
const forms = document.querySelectorAll('.auth-form');
const roleSelect = document.getElementById('roleSelect');
const teacherSchool = document.getElementById('teacherSchool');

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
  roleSelect.addEventListener('change', (event) => {
    const isTeacher = event.target.value === 'teacher';
    teacherSchool?.classList.toggle('hidden', !isTeacher);
  });
}
