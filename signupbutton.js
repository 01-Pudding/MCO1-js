const signupBtn = document.getElementById('signupBtn');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const message = document.getElementById('message');

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

signupBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return showMessage('Please enter a valid email.', 'error');
  }
  if (password.length < 8) {
    return showMessage('Password must be at least 8 characters.', 'error');
  }

  // Loading state
  signupBtn.disabled = true;
  signupBtn.textContent = 'Signing up...';
  showMessage('', '');

  try {
    // Replace with your real backend endpoint
    const response = await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(data.message || 'Sign up failed.');
    }

    showMessage('Account created successfully!', 'success');
    emailInput.value = '';
    passwordInput.value = '';
  } catch (err) {
    showMessage(err.message, 'error');
  } finally {
    signupBtn.disabled = false;
    signupBtn.textContent = 'Sign Up';
  }
});