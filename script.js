document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('errorMsg').style.display = 'block';
    document.querySelector('input[name="username"]').value = '';
    document.querySelector('input[name="password"]').value = '';
  });