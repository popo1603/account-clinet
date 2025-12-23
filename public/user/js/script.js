// ==========================================
// USER SCRIPTS - FIXED VERSION
// ==========================================

// API Base URL
const API_BASE = '/api/client/user';

// Helper: Show notification
function showNotification(message, type = 'success') {
  // Check if using alert or custom notification
  if (typeof Swal !== 'undefined') {
    Swal.fire({
      icon: type,
      title: type === 'success' ? 'Thành công!' : 'Lỗi!',
      text: message,
      timer: 3000,
      showConfirmButton: false
    });
  } else {
    alert(message);
  }
}

// ==========================================
// USER REGISTER FORM
// ==========================================
const userRegisterForm = document.querySelector("#user-register-form");
if (userRegisterForm) {
  userRegisterForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
      fullName: document.getElementById('full-name-input')?.value || e.target.fullName?.value,
      email: document.getElementById('email-input')?.value || e.target.email?.value,
      phone: document.getElementById('phone-input')?.value || e.target.phone?.value,
      password: document.getElementById('password-input')?.value || e.target.password?.value
    };

    // Validation
    if (!formData.fullName || !formData.email || !formData.phone || !formData.password) {
      showNotification('Vui lòng điền đầy đủ thông tin!', 'error');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      showNotification('Email không đúng định dạng!', 'error');
      return;
    }

    // Phone validation
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
    if (!phoneRegex.test(formData.phone)) {
      showNotification('Số điện thoại không đúng định dạng!', 'error');
      return;
    }

    // Password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      showNotification('Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification(data.message || 'Đăng ký thành công!', 'success');
        
        // Save token if provided
        if (data.token) {
          localStorage.setItem('authToken', data.token);
        }
        
        // Redirect after 1.5 seconds
        setTimeout(() => {
          window.location.href = '/user/profile';
        }, 1500);
      } else {
        showNotification(data.message || 'Đăng ký thất bại!', 'error');
      }
    } catch (error) {
      console.error('Register error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// USER LOGIN FORM
// ==========================================
const userLoginForm = document.querySelector("#user-login-form");
if (userLoginForm) {
  userLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
      email: document.getElementById('email-input')?.value || e.target.email?.value,
      password: document.getElementById('password-input')?.value || e.target.password?.value,
      rememberPassword: document.getElementById('remember-password')?.checked || false
    };

    if (!formData.email || !formData.password) {
      showNotification('Vui lòng nhập email và mật khẩu!', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification(data.message || 'Đăng nhập thành công!', 'success');
        
        // Save token
        if (data.token) {
          localStorage.setItem('authToken', data.token);
        }
        
        // Redirect
        setTimeout(() => {
          window.location.href = '/user/profile';
        }, 1000);
      } else {
        showNotification(data.message || 'Đăng nhập thất bại!', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// USER PROFILE FORM
// ==========================================
const userProfileForm = document.querySelector("#user-profile-form");
if (userProfileForm) {
  userProfileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(userProfileForm);
    
    try {
      const response = await fetch(`${API_BASE}/profile/edit`, {
        method: 'PATCH',
        headers: {
          'Authorization': 'Bearer ' + localStorage.getItem('authToken')
        },
        body: formData
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification('Cập nhật thông tin thành công!', 'success');
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } else {
        showNotification(data.message || 'Cập nhật thất bại!', 'error');
      }
    } catch (error) {
      console.error('Profile update error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// USER CHANGE PASSWORD FORM
// ==========================================
const userChangePasswordForm = document.querySelector("#user-change-password-form");
if (userChangePasswordForm) {
  userChangePasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const oldPassword = e.target.oldPassword?.value || document.querySelector('input[name="oldPassword"]')?.value;
    const newPassword = e.target.password?.value || document.querySelector('input[name="password"]')?.value;
    const confirmPassword = e.target.confirmPassword?.value || document.querySelector('input[name="confirmPassword"]')?.value;

    // Validation
    if (!oldPassword || !newPassword || !confirmPassword) {
      showNotification('Vui lòng điền đầy đủ thông tin!', 'error');
      return;
    }

    if (newPassword !== confirmPassword) {
      showNotification('Mật khẩu xác nhận không khớp!', 'error');
      return;
    }

    if (newPassword.length < 8) {
      showNotification('Mật khẩu mới phải có ít nhất 8 ký tự!', 'error');
      return;
    }

    const formData = {
      oldPassword: oldPassword,
      password: newPassword
    };

    try {
      const response = await fetch(`${API_BASE}/change-password`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + localStorage.getItem('authToken')
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification('Đổi mật khẩu thành công!', 'success');
        e.target.reset();
      } else {
        showNotification(data.message || 'Đổi mật khẩu thất bại!', 'error');
      }
    } catch (error) {
      console.error('Change password error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// USER FORGOT PASSWORD FORM
// ==========================================
const userForgotPasswordForm = document.querySelector("#user-forgot-password-form");
if (userForgotPasswordForm) {
  userForgotPasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = e.target.email?.value || document.querySelector('input[name="email"]')?.value;

    if (!email) {
      showNotification('Vui lòng nhập email!', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showNotification('Email không đúng định dạng!', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification(data.message || 'Mã OTP đã được gửi đến email!', 'success');
        
        // Save email for next step
        localStorage.setItem('forgotPasswordEmail', email);
        
        // Redirect to OTP page
        setTimeout(() => {
          window.location.href = '/user/otp-password';
        }, 2000);
      } else {
        showNotification(data.message || 'Có lỗi xảy ra!', 'error');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// USER OTP PASSWORD FORM
// ==========================================
const userOtpPasswordForm = document.querySelector("#user-otp-password-form");
if (userOtpPasswordForm) {
  // Get email from localStorage
  const email = localStorage.getItem('forgotPasswordEmail');
  const emailInput = userOtpPasswordForm.querySelector('input[name="email"]');
  if (emailInput && email) {
    emailInput.value = email;
  }

  userOtpPasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const otp = e.target.otp?.value || document.querySelector('input[name="otp"]')?.value;
    const email = e.target.email?.value || localStorage.getItem('forgotPasswordEmail');

    if (!otp || !email) {
      showNotification('Vui lòng nhập mã OTP!', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/otp-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ otp, email })
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification(data.message || 'Xác thực thành công!', 'success');
        
        // Save reset token
        if (data.token) {
          localStorage.setItem('resetToken', data.token);
        }
        
        // Clear forgot password email
        localStorage.removeItem('forgotPasswordEmail');
        
        // Redirect to reset password
        setTimeout(() => {
          window.location.href = '/user/reset-password';
        }, 1500);
      } else {
        showNotification(data.message || 'Mã OTP không chính xác!', 'error');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// USER RESET PASSWORD FORM
// ==========================================
const userResetPasswordForm = document.querySelector("#user-reset-password-form");
if (userResetPasswordForm) {
  userResetPasswordForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const password = e.target.password?.value || document.querySelector('input[name="password"]')?.value;
    const confirmPassword = e.target.confirmPassword?.value || document.querySelector('input[name="confirmPassword"]')?.value;

    if (!password || !confirmPassword) {
      showNotification('Vui lòng nhập đầy đủ thông tin!', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showNotification('Mật khẩu xác nhận không khớp!', 'error');
      return;
    }

    if (password.length < 8) {
      showNotification('Mật khẩu phải có ít nhất 8 ký tự!', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + localStorage.getItem('resetToken')
        },
        body: JSON.stringify({ password })
      });

      const data = await response.json();

      if (data.code === 'success') {
        showNotification(data.message || 'Đặt lại mật khẩu thành công!', 'success');
        
        // Clear reset token
        localStorage.removeItem('resetToken');
        
        // Redirect to login
        setTimeout(() => {
          window.location.href = '/user/login';
        }, 2000);
      } else {
        showNotification(data.message || 'Đặt lại mật khẩu thất bại!', 'error');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  });
}

// ==========================================
// LOGOUT FUNCTION
// ==========================================
const logoutLink = document.querySelector(".logout-link");
const logoutBtn = document.querySelector(".btn-logout");

function handleLogout() {
  if (confirm('Bạn có chắc muốn đăng xuất?')) {
    fetch(`${API_BASE}/logout`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('authToken')
      }
    })
    .then(res => res.json())
    .then(data => {
      localStorage.removeItem('authToken');
      window.location.href = '/user/login';
    })
    .catch(error => {
      console.error('Logout error:', error);
      localStorage.removeItem('authToken');
      window.location.href = '/user/login';
    });
  }
}

if (logoutLink) {
  logoutLink.addEventListener('click', (e) => {
    e.preventDefault();
    handleLogout();
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleLogout();
  });
}

// ==========================================
// MOVIE TABS (if exists)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  
  if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener('click', function() {
        const targetTab = this.getAttribute('data-tab');
        
        // Remove active class
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class
        this.classList.add('active');
        const targetContent = document.getElementById(targetTab);
        if (targetContent) {
          targetContent.classList.add('active');
        }
      });
    });
  }
});

// ==========================================
// AUTO-CHECK AUTHENTICATION
// ==========================================
function checkAuthForProtectedPages() {
  const protectedPaths = ['/user/profile', '/user/bookings', '/user/change-password'];
  const currentPath = window.location.pathname;
  
  if (protectedPaths.some(path => currentPath.includes(path))) {
    const token = localStorage.getItem('authToken');
    if (!token) {
      window.location.href = '/user/login';
    }
  }
}

// Run on page load
checkAuthForProtectedPages();

// ==========================================
// HELPER: Format currency
// ==========================================
function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND'
  }).format(amount);
}

// ==========================================
// HELPER: Format date
// ==========================================
function formatDate(dateString) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${hours}:${minutes} - ${day}/${month}/${year}`;
}

console.log('✅ User scripts loaded successfully!');