document.addEventListener('DOMContentLoaded', function() {
    
    // YOUR CODE GOES HERE
    document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "admin" && pass === "gold123") {
        localStorage.setItem('isLoggedIn', 'true');
        showDashboard();
    } else {
        document.getElementById('error-message').style.display = 'block';
        document.getElementById('password').value = '';
    }
function showDashboard() {
    document.getElementById('login-card').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    document.body.style.display = 'block';
    document.body.style.height = 'auto';
}



});
function logout() {
    localStorage.removeItem('isLoggedIn');
    location.reload(); }
});