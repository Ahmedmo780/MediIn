// دالة مساعدة للتحقق من صحة البريد الإلكتروني باستخدام تعبير قياسي أساسي
function isValidEmail(email) {
    // تعبير قياسي للتحقق من تنسيق البريد الإلكتروني (مثال: user@domain.com)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to update the signup form fields dynamically based on account type
function updateSignupForm() {
    const accountType = document.getElementById('accountType').value;
    const dynamicFields = document.getElementById('dynamicFields');
    let fieldsHTML = '';

    // Build form fields based on the selected account type
    switch (accountType) {
        case 'patient':
            fieldsHTML = `
                <div class="mb-3">
                    <label for="patientAddress" class="form-label">Address (Used for Medical Record Management)</label>
                    <input type="text" class="form-control" id="patientAddress" name="address" required>
                </div>
            `;
            break;
        case 'doctor':
            fieldsHTML = `
                <div class="mb-3">
                    <label for="doctorSpecialty" class="form-label">Specialization</label>
                    <input type="text" class="form-control" id="doctorSpecialty" name="specialty" required>
                </div>
                <div class="mb-3">
                    <label for="licenseNumber" class="form-label">License Number</label>
                    <input type="text" class="form-control" id="licenseNumber" name="license" required>
                </div>
                <div class="mb-3">
                    <label for="workingPlace" class="form-label">Place of Work</label>
                    <input type="text" class="form-control" id="workingPlace" name="workplace" required>
                </div>
                <div class="mb-3">
                    <label for="uploadCertificates" class="form-label">Upload Certificates & Documents</label>
                    <input type="file" class="form-control" id="uploadCertificates" name="certificates" multiple>
                </div>
            `;
            break;
        case 'hospital':
            fieldsHTML = `
                <div class="mb-3">
                    <label for="hospitalName" class="form-label">Hospital Name</label>
                    <input type="text" class="form-control" id="hospitalName" name="hospitalName" required>
                </div>
                <div class="mb-3">
                    <label for="departments" class="form-label">Departments (e.g., Surgery, ER, Pediatrics)</label>
                    <input type="text" class="form-control" id="departments" name="departments" required>
                </div>
                 <div class="mb-3">
                    <label for="officialDocs" class="form-label">Official Documentation</label>
                    <input type="file" class="form-control" id="officialDocs" name="officialDocs" multiple>
                </div>
            `;
            break;
        case 'pharma':
            fieldsHTML = `
                <div class="mb-3">
                    <label for="companyName" class="form-label">Pharma Company Name</label>
                    <input type="text" class="form-control" id="companyName" name="companyName" required>
                </div>
                <div class="mb-3">
                    <label for="companyAddress" class="form-label">Company Address</label>
                    <input type="text" class="form-control" id="companyAddress" name="companyAddress" required>
                </div>
                <div class="mb-3">
                    <label for="accountManager" class="form-label">Account Manager Name</label>
                    <input type="text" class="form-control" id="accountManager" name="accountManager" required>
                </div>
            `;
            break;
        default:
            fieldsHTML = '';
    }

    dynamicFields.innerHTML = fieldsHTML;
}

// Validation Function for Signup Form
function validateSignupForm(event) {
    event.preventDefault(); // Stop default form submission initially

    const form = event.target;
    // Check core fields first
    const fullName = form.querySelector('#fullName').value;
    const emailOrPhone = form.querySelector('#emailOrPhone').value;
    const signupPassword = form.querySelector('#signupPassword').value;
    
    if (!fullName || !emailOrPhone || !signupPassword) {
        alert("Please fill out all mandatory core fields (Name, Email/Phone, Password).");
        return;
    }
    
    // 🛑 NEW: Email Format Validation for Signup
    if (!isValidEmail(emailOrPhone)) {
        alert("Invalid email format for Email or Phone field. Please use a valid email address (e.g., user@domain.com).");
        return;
    }

    // Check dynamic fields (only check 'required' inputs)
    const requiredInputs = form.querySelectorAll('#dynamicFields input[required], #dynamicFields select[required], #dynamicFields textarea[required]');
    let allDynamicFieldsFilled = true;

    requiredInputs.forEach(input => {
        if (!input.value) {
            allDynamicFieldsFilled = false;
        }
    });

    if (!allDynamicFieldsFilled) {
        alert("Please fill out all mandatory fields specific to your account type.");
        return;
    }

    // If validation passes (in a real app, send data to the backend here)
    alert("Account creation successful! Redirecting to homepage/login.");
    
    // Close modal and redirect (Placeholder for successful API call)
    const signupModal = bootstrap.Modal.getInstance(document.getElementById('signupModal'));
    if (signupModal) {
        signupModal.hide();
    }
}


// Validation and Redirection for Login Form
function handleLogin(event) {
    event.preventDefault(); // منع إعادة تحميل الصفحة

    // 1. Get field values
    const userRole = document.getElementById('loginRole').value;
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // 2. Validation Check
    if (!userRole) {
        alert('Please select your role from the dropdown list.');
        return;
    }
    if (!email || !password) {
        alert('Please enter your Email/Phone and Password.');
        return;
    }

    // 🛑 NEW: Email Format Validation for Login
    if (!isValidEmail(email)) {
        alert("Invalid email format for Email or Phone field. Please use a valid email address (e.g., user@domain.com).");
        return;
    }

    // --- (Here, in a real application, you would send credentials to the server) ---
    // If successful:
    
    // 3. Close modal
    const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
    if (loginModal) {
        loginModal.hide();
    }
    
    // 4. Redirection based on role (Mock Redirection)
    switch (userRole) {
        case 'patient':
            window.location.href = 'patient_dashboard.html';
            break;
        case 'doctor':
            window.location.href = 'doctor_dashboard.html';
            break;
        case 'admin':
            window.location.href = 'admin_dashboard.html';
            break;
        case 'hospital': 
            window.location.href = 'hospital_dashboard.html';
            break;
        case 'pharma': 
            window.location.href = 'pharma_dashboard.html';
            break;
        default:
            alert('Login successful, but role not defined for redirection. Returning to homepage.');
            window.location.href = 'index.html';
    }
}

// Intersection Observer for Scroll Animations
document.addEventListener('DOMContentLoaded', () => {
    // Initialize default fields
    updateSignupForm();

    // Add event listeners for Login and Signup forms
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const signupModal = document.getElementById('signupModal');
    if (signupModal) {
        const signupForm = signupModal.querySelector('form');
        if(signupForm) {
             signupForm.addEventListener('submit', validateSignupForm);
        }
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // إضافة فئة 'animated' لتشغيل الرسوم المتحركة
                entry.target.classList.add('animated');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.2 // 20% of the element must be visible
    });

    // مراقبة جميع العناصر التي تحمل فئات الرسوم المتحركة
    document.querySelectorAll('.animate-slide-left, .animate-slide-right, .animate-up, .animate-fade').forEach(element => {
        // تشغيل الرسوم المتحركة لعناصر الـ Hero مباشرة عند التحميل
        if (element.closest('.hero-section')) {
            element.classList.add('animated');
        } else {
            // مراقبة العناصر الأخرى في الأقسام السفلية
            observer.observe(element);
        }
    });

    // Navbar scroll effect
    const navbar = document.getElementById('mainNavbar');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.backgroundColor = 'var(--white-clean)';
                navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.backgroundColor = 'transparent';
                navbar.style.boxShadow = 'none';
            }
        });
    }
});