document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const travelType = document.getElementById("travelType").value;
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const date = document.getElementById("date").value;

    if (!travelType || !from || !to || !date) {
        alert("Please fill all fields!");
        return;
    }

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `
        <p>🎉 <strong>${travelType} ticket booked!</strong></p>
        <p>From: ${from} &nbsp; | &nbsp; To: ${to}</p>
        <p>Date: ${date}</p>
    `;

    // Clear form
    this.reset();
});
