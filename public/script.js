const BASE_URL = "https://login-otp-auth-2.onrender.com";

async function sendOtp() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  try {
    await fetch(`${BASE_URL}/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    alert("OTP sent!");
  } catch (err) {
    alert("Failed to send OTP. Please try again.");
  }
}

async function verifyOtp() {
  const email = document.getElementById("signupEmail").value;
  const otp = document.getElementById("otp").value;
  try {
    const res = await fetch(`${BASE_URL}/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp })
    });
    const data = await res.json();
    if (data.success) alert("Signup successful!");
    else alert(data.message || "Invalid OTP");
  } catch (err) {
    alert("Server error. Try again later.");
  }
}

async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  try {
    const res = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.success) window.location.href = data.redirect;
    else alert(data.message || "Login failed");
  } catch (err) {
    alert("Server error. Try again later.");
  }
}
