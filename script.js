function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username && password) {
    // Hide login page, show diary page
    document.getElementById("login-page").classList.remove("active");
    document.getElementById("diary-page").classList.add("active");

    // Set today’s date
    const today = new Date().toLocaleDateString();
    document.getElementById("today-date").innerText = "Date: " + today;
  } else {
    alert("Please enter username and password");
  }
}

function logout() {
  document.getElementById("diary-page").classList.remove("active");
  document.getElementById("login-page").classList.add("active");
}

function showTab(tabId) {
  const tabs = document.querySelectorAll(".tab-content");
  tabs.forEach(tab => tab.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
}

function saveDiary() {
  const today = new Date().toISOString().split("T")[0];
  const diary = {
    good: document.getElementById("good").value,
    goodReason: document.getElementById("good-reason").value,
    bad: document.getElementById("bad").value,
    badReason: document.getElementById("bad-reason").value,
    content: document.getElementById("content").value
  };
  localStorage.setItem(today, JSON.stringify(diary));
  alert("Diary saved for " + today);
}

function loadDiary() {
  const date = document.getElementById("view-date").value;
  const data = localStorage.getItem(date);
  if (data) {
    const diary = JSON.parse(data);
    document.getElementById("view-result").innerHTML = `
      <p><strong>Good:</strong> ${diary.good}</p>
      <p><strong>Reason:</strong> ${diary.goodReason}</p>
      <p><strong>Bad:</strong> ${diary.bad}</p>
      <p><strong>Reason:</strong> ${diary.badReason}</p>
      <p><strong>Diary:</strong> ${diary.content}</p>
    `;
  } else {
    document.getElementById("view-result").innerHTML = "<p>No diary found for this date.</p>";
  }
}

function toggleAngryMode() {
  document.body.classList.toggle("angry");
}
