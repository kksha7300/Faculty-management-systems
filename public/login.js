// if already logged in, go to dashboard
if (localStorage.getItem("token")) {
  window.location.href = "dashboard.html";
}

function showRegister() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "block";
}

function showLogin() {
  document.getElementById("registerBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("loginMsg");

  try {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      // save token in browser
      localStorage.setItem("token", data.token);
      window.location.href = "dashboard.html";
    } else {
      msg.innerText = data.message;
    }
  } catch (err) {
    msg.innerText = "Server not responding";
  }
}

async function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("regRole").value;
  const msg = document.getElementById("regMsg");

  try {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registered successfully, now login");
      showLogin();
    } else {
      msg.innerText = data.message;
    }
  } catch (err) {
    msg.innerText = "Server not responding";
  }
}