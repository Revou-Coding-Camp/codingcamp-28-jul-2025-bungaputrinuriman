document.addEventListener("DOMContentLoaded", function () {
  const timeElement = document.getElementById("currentTime");
  const now = new Date();
  timeElement.textContent = now.toLocaleString();

  const form = document.getElementById("contactForm");
  if (!form) return; // berhenti kalau form ga ada

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Ambil input
    const nameInput = document.getElementById("name");
    const dobInput = document.getElementById("dob");
    const messageInput = document.getElementById("message");
    const genderInput = document.querySelector('input[name="gender"]:checked');

    // Validasi input kosong
    if (!nameInput || !dobInput || !messageInput) {
      alert("Ada elemen input yang tidak ditemukan di halaman.");
      return;
    }

    if (!genderInput) {
      alert("Silakan pilih jenis kelamin.");
      return;
    }

    const name = nameInput.value.trim();
    const dob = dobInput.value;
    const message = messageInput.value;
    const gender = genderInput.value;

    // Validasi nama hanya huruf dan spasi
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
      alert("Nama hanya boleh berisi huruf dan spasi.");
      return;
    }

    // Output ke layar
    document.getElementById("outName").textContent = name;
    document.getElementById("outDob").textContent = dob;
    document.getElementById("outGender").textContent = gender;
    document.getElementById("outMessage").textContent = message;
  });
});
