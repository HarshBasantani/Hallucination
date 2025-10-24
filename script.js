// Basic form handling and page interactions
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in (simple session check)
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    // Protect dashboard and other pages - redirect to login if not authenticated
    if (window.location.pathname.includes('dashboard.html') || 
        window.location.pathname.includes('detection.html') ||
        window.location.pathname.includes('analysis.html') ||
        window.location.pathname.includes('report.html')) {
        
        if (!isLoggedIn) {
            window.location.href = 'login.html';
            return;
        }
    }

    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple login validation
            const username = this.querySelector('input[type="text"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            if (username && password) {
                // Set login status
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('username', username);
                
                // Redirect to detection page
                window.location.href = 'detection.html';
            } else {
                alert('Please enter both username and password.');
            }
        });
    }

    // Logout functionality
    const logoutLinks = document.querySelectorAll('a[href="login.html"]');
    logoutLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('username');
            window.location.href = 'login.html';
        });
    });

    // Form submissions (other forms)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        if (form.id !== 'loginForm') {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Form submitted! (This is a demo)');
            });
        }
    });

    // Detection button functionality
    const detectButtons = document.querySelectorAll('.detect-button');
    detectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const textarea = this.closest('.input-section').querySelector('textarea');
            if (textarea.value.trim() === '') {
                alert('Please enter some text to analyze.');
                return;
            }
            // Simulate detection process
            this.textContent = 'Analyzing...';
            this.disabled = true;
            
            setTimeout(() => {
                alert('Analysis complete!');
                this.textContent = 'DETECT HALLUCINATION';
                this.disabled = false;
            }, 2000);
        });
    });

    // Report download simulation
    const downloadButtons = document.querySelectorAll('.report-button');
    downloadButtons.forEach(button => {
        if (button.textContent.includes('DOWNLOAD')) {
            button.addEventListener('click', function() {
                alert('Report download started! (This is a demo)');
            });
        }
    });
});