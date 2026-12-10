let statusBadge = document.getElementById('status-badge');
let statusButton = document.getElementById("status-btn");

function changeStatus() {
    if ( statusBadge.textContent ==='Available for work') {
        statusBadge.textContent = "Currently busy";
        statusButton.textContent = "Switch status to available";
    } else {
        statusBadge.textContent = "Available for work";
        statusButton.textContent = "Switch status to busy";
    }
}

statusButton.addEventListener('click', changeStatus);