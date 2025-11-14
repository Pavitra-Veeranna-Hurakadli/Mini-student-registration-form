
const form = document.getElementById('registrationForm');
const jsonDisplay = document.getElementById('jsonDisplay');
const outputContainer = document.getElementById('output');


const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');


const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');

// 
function validateName(name) {
    const trimmedName = name.trim();
    if (trimmedName === '') {
        return 'Name is required';
    }
    if (trimmedName.length < 3) {
        return 'Name must be at least 3 characters';
    }
    if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
        return 'Name can only contain letters and spaces';
    }
    return '';
}

function validateEmail(email) {
    const trimmedEmail = email.trim();
    if (trimmedEmail === '') {
        return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validatePhone(phone) {
    const trimmedPhone = phone.trim();
    if (trimmedPhone === '') {
        return 'Phone number is required';
    }
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(trimmedPhone)) {
        return 'Phone number can only contain digits and standard phone characters';
    }
    if (trimmedPhone.replace(/\D/g, '').length < 10) {
        return 'Phone number must have at least 10 digits';
    }
    return '';
}

function clearErrors() {
    nameError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    nameInput.classList.remove('error-input');
    emailInput.classList.remove('error-input');
    phoneInput.classList.remove('error-input');
}


function displayErrors(errors) {
    if (errors.name) {
        nameError.textContent = errors.name;
        nameInput.classList.add('error-input');
    }
    if (errors.email) {
        emailError.textContent = errors.email;
        emailInput.classList.add('error-input');
    }
    if (errors.phone) {
        phoneError.textContent = errors.phone;
        phoneInput.classList.add('error-input');
    }
}


function validateForm() {
    const errors = {};
    
    const nameErr = validateName(nameInput.value);
    if (nameErr) errors.name = nameErr;
    
    const emailErr = validateEmail(emailInput.value);
    if (emailErr) errors.email = emailErr;
    
    const phoneErr = validatePhone(phoneInput.value);
    if (phoneErr) errors.phone = phoneErr;
    
    return errors;
}


function getFormDataAsJSON() {
    const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim()
    };
    return JSON.stringify(formData, null, 2);
}


function displayJSON() {
    const jsonData = getFormDataAsJSON();
    jsonDisplay.textContent = jsonData;
    outputContainer.classList.add('show');
}


form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    clearErrors();
    
    const errors = validateForm();
    
    if (Object.keys(errors).length === 0) {
        
        displayJSON();
        console.log('Form submitted successfully!');
        console.log(JSON.parse(getFormDataAsJSON()));
    } else {
     
        displayErrors(errors);
        outputContainer.classList.remove('show');
    }
});


nameInput.addEventListener('blur', function() {
    const error = validateName(this.value);
    if (error) {
        nameError.textContent = error;
        this.classList.add('error-input');
    } else {
        nameError.textContent = '';
        this.classList.remove('error-input');
    }
});

emailInput.addEventListener('blur', function() {
    const error = validateEmail(this.value);
    if (error) {
        emailError.textContent = error;
        this.classList.add('error-input');
    } else {
        emailError.textContent = '';
        this.classList.remove('error-input');
    }
});

phoneInput.addEventListener('blur', function() {
    const error = validatePhone(this.value);
    if (error) {
        phoneError.textContent = error;
        this.classList.add('error-input');
    } else {
        phoneError.textContent = '';
        this.classList.remove('error-input');
    }
});
