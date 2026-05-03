const API = "http://localhost:5000/api/entries";


// GET SYSTEM TIME (INDIA)
function getTime(){
  return new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: true
  });
}


// LOAD DATA
async function loadData() {
  const res = await fetch(API);
  const data = await res.json();
  render(data);
}


// RENDER TABLE
function render(data) {
  const table = document.getElementById("tableBody");
  table.innerHTML = "";

  data.forEach((item, i) => {
    table.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${item.name}</td>
        <td>${item.phone}</td>
        <td>${item.aadhar}</td>
        <td>${item.reason}</td>

        <td>
          ${item.checkin ? new Date(item.checkin).toLocaleString("en-IN") : "-"}
        </td>

        <td>
          ${item.checkout ? new Date(item.checkout).toLocaleString("en-IN") : "-"}
        </td>

        <td>${item.status}</td>

        <td>
          ${
            item.status === "in"
              ? `<button class="out-btn" onclick="handleCheckout('${item._id}')">Check Out</button>`
              : `<span class="done">Done</span>`
          }
        </td>
      </tr>
    `;
  });
}

loadData();


// ✔ CHECK-IN
async function handleCheckin() {

  const name = document.getElementById("nameInput").value.trim();
  const phone = document.getElementById("phoneInput").value.trim();
  const aadhar = document.getElementById("aadharInput").value.trim();
  const reason = document.getElementById("reasonInput").value;

  console.log("PHONE:", phone);

  if (!name || !phone || !aadhar || !reason) {
    document.getElementById("msg").innerText = "❌ All fields required!";
    return;
  }

  const entry = {
    name: name,
    phone: phone,
    aadhar: aadhar,
    reason: reason,
    checkin: getTime(),
    checkout: "",
    status: "in"
  };

  console.log("ENTRY:", entry); // 🔥 MUST SHOW DATA

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry)
  });

  const data = await res.json();
  console.log("SERVER RESPONSE:", data);

  document.getElementById("msg").innerText = "✅ Check-in successful!";

  loadData();

  document.getElementById("nameInput").value = "";
  document.getElementById("phoneInput").value = "";
  document.getElementById("aadharInput").value = "";
  document.getElementById("reasonInput").value = "";
}


// ✔ CHECK-OUT
async function handleCheckout(id) {

  const checkoutTime = getTime();

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      checkout: checkoutTime,
      status: "out"
    })
  });

  document.getElementById("msg").innerText = "🚪 Check-out successful!";

  loadData();
}
