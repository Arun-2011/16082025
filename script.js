document.getElementById("feedbackForm").addEventListener("submit", function(event) {
    let name = document.getElementById("name").value.trim();
    let date = document.getElementById("date").value;

    if (!name || !date) {
    alert("Please fill in all required fields!");
    event.preventDefault();
    }
});
