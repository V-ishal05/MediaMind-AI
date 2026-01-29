/* =========================================================
   MediaMind AI - script.js
   Handles LOGIN only (signup untouched)
   Session-based authentication
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ script.js loaded');

  /* =========================
     LOGIN HANDLER
     ========================= */
  const loginForm = document.getElementById('loginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      console.log('➡️ Login form submitted');

      const usernameInput = document.getElementById('loginEmail');
      const passwordInput = document.getElementById('loginPassword');

      if (!usernameInput || !passwordInput) {
        alert('Login inputs not found');
        return;
      }

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      if (!username || !password) {
        alert('Please enter email/phone and password');
        return;
      }

      try {
        const response = await fetch('/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'same-origin', // 🔥 REQUIRED for session cookie
          body: JSON.stringify({ username, password })
        });

        if (!response.ok) {
          alert('Server error during login');
          return;
        }

        const data = await response.json();
        console.log('Login response:', data);

        if (data.success === true) {
          console.log('✅ Login success, redirecting...');
          window.location.href = '/home';
        } else {
          alert('Invalid login credentials');
        }

      } catch (err) {
        console.error('Login error:', err);
        alert('Unable to login. Try again.');
      }
    });
  }

  /* =========================
     SIGNUP (NO CHANGES MADE)
     Your existing signup JS
     will continue to work
     ========================= */
});

app.post('/api/image', async (req, res) => {
  const { prompt } = req.body;

  // Example response (replace with real image API)
  res.json({
    imageUrl: `https://via.placeholder.com/512?text=${encodeURIComponent(prompt)}`
  });
});
