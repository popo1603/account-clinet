// ==========================================
// ADMIN ACCOUNT SCRIPTS - FIXED VERSION
// ==========================================

// Config
const pathAdmin = 'admin';
const API_BASE = '/api/admin/account';

// Helper: Show notification
function showNotification(message, type = 'success') {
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
// LOGIN FORM
// ==========================================
const loginForm = document.querySelector("#login-form");
if (loginForm) {
  // JustValidate validation
  if (typeof JustValidate !== 'undefined') {
    const validation = new JustValidate('#login-form');

    validation
      .addField('#email', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập email của bạn!',
        },
        {
          rule: 'email',
          errorMessage: 'Email không đúng định dạng!',
        },
      ])
      .addField('#password', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập mật khẩu!',
        },
        {
          validator: (value) => value.length >= 8,
          errorMessage: 'Mật khẩu phải chứa ít nhất 8 ký tự!',
        },
        {
          validator: (value) => /[A-Z]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ cái in hoa!',
        },
        {
          validator: (value) => /[a-z]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ cái thường!',
        },
        {
          validator: (value) => /\d/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ số!',
        },
        {
          validator: (value) => /[@$!%*?&]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một ký tự đặc biệt!',
        },
      ])
      .onSuccess(handleLoginSubmit);
  } else {
    // Fallback without validation library
    loginForm.addEventListener('submit', handleLoginSubmit);
  }

  async function handleLoginSubmit(event) {
    event.preventDefault();
    
    const formData = {
      email: document.getElementById('email')?.value || event.target.email.value,
      password: document.getElementById('password')?.value || event.target.password.value,
      rememberPassword: document.getElementById('rememberPassword')?.checked || false
    };

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.code === "success") {
        showNotification(data.message || 'Đăng nhập thành công!', 'success');
        
        // Save token to localStorage
        if (data.token) {
          localStorage.setItem('adminToken', data.token);
        }
        
        // Redirect to admin dashboard
        setTimeout(() => {
          window.location.href = `/${pathAdmin}/user/list`;
        }, 1000);
      } else {
        showNotification(data.message || 'Đăng nhập thất bại!', 'error');
      }
    } catch (error) {
      console.error('Login error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  }
}

// ==========================================
// REGISTER FORM
// ==========================================
const registerForm = document.querySelector("#register-form");
if (registerForm) {
  if (typeof JustValidate !== 'undefined') {
    const validation = new JustValidate('#register-form');

    validation
      .addField('#fullName', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập họ tên!'
        },
        {
          rule: 'minLength',
          value: 5,
          errorMessage: 'Họ tên phải có ít nhất 5 ký tự!',
        },
        {
          rule: 'maxLength',
          value: 50,
          errorMessage: 'Họ tên không được vượt quá 50 ký tự!',
        },
      ])
      .addField('#email', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập email của bạn!',
        },
        {
          rule: 'email',
          errorMessage: 'Email không đúng định dạng!',
        },
      ])
      .addField('#password', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập mật khẩu!',
        },
        {
          validator: (value) => value.length >= 8,
          errorMessage: 'Mật khẩu phải chứa ít nhất 8 ký tự!',
        },
        {
          validator: (value) => /[A-Z]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ cái in hoa!',
        },
        {
          validator: (value) => /[a-z]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ cái thường!',
        },
        {
          validator: (value) => /\d/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ số!',
        },
        {
          validator: (value) => /[@$!%*?&]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một ký tự đặc biệt!',
        },
      ])
      .addField('#agree', [
        {
          rule: 'required',
          errorMessage: 'Bạn phải đồng ý với các điều khoản và điều kiện!',
        },
      ])
      .onSuccess(handleRegisterSubmit);
  } else {
    registerForm.addEventListener('submit', handleRegisterSubmit);
  }

  async function handleRegisterSubmit(event) {
    event.preventDefault();
    
    const formData = {
      fullName: document.getElementById('fullName')?.value || event.target.fullName.value,
      email: document.getElementById('email')?.value || event.target.email.value,
      password: document.getElementById('password')?.value || event.target.password.value
    };

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.code === "success") {
        showNotification(data.message || 'Đăng ký thành công!', 'success');
        
        setTimeout(() => {
          window.location.href = `/${pathAdmin}/account/login`;
        }, 1500);
      } else {
        showNotification(data.message || 'Đăng ký thất bại!', 'error');
      }
    } catch (error) {
      console.error('Register error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  }
}

// ==========================================
// FORGOT PASSWORD FORM
// ==========================================
const forgotPasswordForm = document.querySelector("#forgot-password-form");
if (forgotPasswordForm) {
  if (typeof JustValidate !== 'undefined') {
    const validation = new JustValidate('#forgot-password-form');

    validation
      .addField('#email', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập email của bạn!',
        },
        {
          rule: 'email',
          errorMessage: 'Email không đúng định dạng!',
        },
      ])
      .onSuccess(handleForgotPasswordSubmit);
  } else {
    forgotPasswordForm.addEventListener('submit', handleForgotPasswordSubmit);
  }

  async function handleForgotPasswordSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('email')?.value || event.target.email.value;

    try {
      const response = await fetch(`${API_BASE}/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.code === "success") {
        showNotification(data.message || 'Mã OTP đã được gửi!', 'success');
        
        setTimeout(() => {
          window.location.href = `/${pathAdmin}/account/otp-password?email=${email}`;
        }, 1500);
      } else {
        showNotification(data.message || 'Có lỗi xảy ra!', 'error');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  }
}

// ==========================================
// OTP PASSWORD FORM
// ==========================================
const otpPasswordForm = document.querySelector("#otp-password-form");
if (otpPasswordForm) {
  if (typeof JustValidate !== 'undefined') {
    const validation = new JustValidate('#otp-password-form');

    validation
      .addField('#otp', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập mã OTP!',
        },
      ])
      .onSuccess(handleOtpSubmit);
  } else {
    otpPasswordForm.addEventListener('submit', handleOtpSubmit);
  }

  async function handleOtpSubmit(event) {
    event.preventDefault();
    
    const otp = document.getElementById('otp')?.value || event.target.otp.value;
    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get("email");

    if (!email) {
      showNotification('Email không hợp lệ!', 'error');
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/otp-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ otp, email }),
      });

      const data = await response.json();

      if (data.code === "success") {
        showNotification(data.message || 'Xác thực thành công!', 'success');
        
        // Save reset token
        if (data.token) {
          localStorage.setItem('adminResetToken', data.token);
        }
        
        setTimeout(() => {
          window.location.href = `/${pathAdmin}/account/reset-password`;
        }, 1000);
      } else {
        showNotification(data.message || 'Mã OTP không chính xác!', 'error');
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  }
}

// ==========================================
// RESET PASSWORD FORM
// ==========================================
const resetPasswordForm = document.querySelector("#reset-password-form");
if (resetPasswordForm) {
  if (typeof JustValidate !== 'undefined') {
    const validation = new JustValidate('#reset-password-form');

    validation
      .addField('#password', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng nhập mật khẩu!',
        },
        {
          validator: (value) => value.length >= 8,
          errorMessage: 'Mật khẩu phải chứa ít nhất 8 ký tự!',
        },
        {
          validator: (value) => /[A-Z]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ cái in hoa!',
        },
        {
          validator: (value) => /[a-z]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ cái thường!',
        },
        {
          validator: (value) => /\d/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một chữ số!',
        },
        {
          validator: (value) => /[@$!%*?&]/.test(value),
          errorMessage: 'Mật khẩu phải chứa ít nhất một ký tự đặc biệt!',
        },
      ])
      .addField('#confirm-password', [
        {
          rule: 'required',
          errorMessage: 'Vui lòng xác nhận mật khẩu!',
        },
        {
          validator: (value, fields) => {
            const password = fields['#password'].elem.value;
            return value === password;
          },
          errorMessage: 'Mật khẩu xác nhận không khớp!',
        }
      ])
      .onSuccess(handleResetPasswordSubmit);
  } else {
    resetPasswordForm.addEventListener('submit', handleResetPasswordSubmit);
  }

  async function handleResetPasswordSubmit(event) {
    event.preventDefault();
    
    const password = document.getElementById('password')?.value || event.target.password.value;
    const resetToken = localStorage.getItem('adminResetToken');

    if (!resetToken) {
      showNotification('Phiên làm việc đã hết hạn!', 'error');
      setTimeout(() => {
        window.location.href = `/${pathAdmin}/account/forgot-password`;
      }, 2000);
      return;
    }

    try {
      const response = await fetch(`${API_BASE}/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + resetToken
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (data.code === "success") {
        showNotification(data.message || 'Đổi mật khẩu thành công!', 'success');
        
        // Clear reset token
        localStorage.removeItem('adminResetToken');
        
        setTimeout(() => {
          window.location.href = `/${pathAdmin}/account/login`;
        }, 1500);
      } else {
        showNotification(data.message || 'Đổi mật khẩu thất bại!', 'error');
      }
    } catch (error) {
      console.error('Reset password error:', error);
      showNotification('Không thể kết nối đến máy chủ!', 'error');
    }
  }
}

console.log('✅ Admin account scripts loaded successfully!');