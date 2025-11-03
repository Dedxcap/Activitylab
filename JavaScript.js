// Lame Animate title if other dont work
// let title = document.getElementById("title");
// let position = 0;
// function animateTitle() {
//     position += 1;
//     title.style.transform = `translateX(${position}px)`;
//     if (position < 300) requestAnimationFrame(animateTitle);
// }
// window.onload = animateTitle;

// 1. Animate title with bounce effect
// Select the title element
const title = document.getElementById("title");

// Set initial horizontal position and direction
let position = 0;
let direction = 1; // 1 is right, -1 is left
// How far the text moves before changing direction
const maxDistance = 150;
const speed = .5;

function bounceTitle() {
    // Update position based on direction
    position += direction * speed;
    // Apply the transform to move the title
    title.style.transform = `translateX(${position}px)`;
    // Reverse direction if a max is reached(150 px in each direction
    if (position >= maxDistance || position <= -maxDistance) {
        direction *= -1;
    }
    // repeat the animation
    requestAnimationFrame(bounceTitle);
}
// Start the animation
window.addEventListener("DOMContentLoaded", bounceTitle);

// 2. Change div background on click
document.querySelectorAll(".divparent").forEach(div => {
    div.addEventListener("click", () => {
        event.currentTarget.style.backgroundColor = "rgba(161,236,218,0.39)";
    });
});
document.querySelectorAll(".divchild").forEach(div => {
    div.addEventListener("click", () => {
        event.currentTarget.style.backgroundColor = "rgba(229,220,161,0.52)";
    });
});

// 3. Alphabetize list function
function alphabetizeList() {
    let list = document.getElementById("component-list");
    let items = Array.from(list.children);
    items.sort((a, b) => a.textContent.localeCompare(b.textContent));
    items.forEach(item => list.appendChild(item));
}

// 6. Alert before leaving
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", (e) => {
        if (!confirm("Are you sure you want to leave this page?")) {
            e.preventDefault();
        }
    });
});

// 7. Hover image swap
let img = document.getElementById("mainImage");
img.addEventListener("mouseover", () => {
    img.src = "images/pc-master.gif";
});
img.addEventListener("mouseout", () => {
    img.src = "images/pc.png";
});

// 11. Sort table by column
document.querySelectorAll("th").forEach((header, index) => {
    header.addEventListener("click", () => {
        const table = header.closest("table");
        const tbody = table.querySelector("tbody");
        const rows = Array.from(tbody.querySelectorAll("tr"));
        rows.sort((a, b) => {
            const cellA = a.children[index].textContent.trim();
            const cellB = b.children[index].textContent.trim();
            return cellA.localeCompare(cellB);
        });
        rows.forEach(row => tbody.appendChild(row));
    });
});

// 12. Toggle table visibility
let toggleBtn = document.getElementById("toggleTable");
let table = document.getElementById("component-table");
toggleBtn.addEventListener("click", () => {
    table.style.display = (table.style.display === "none") ? "table" : "none";
});

// 9./10. Comment box
function submitComment() {
    const input = document.getElementById("commentInput").value;
    const display = document.getElementById("commentDisplay");

    if (input.trim() !== "") {
        const newComment = document.createElement("p");
        newComment.textContent = input;
        newComment.classList.add("comment-entry");
        display.appendChild(newComment);
        display.scrollTop = display.scrollHeight
        // clear comment entry box after a submission
        document.getElementById("commentInput").value = "";
    }
}

// Attach the function to the button
document.getElementById("commentBtn").addEventListener("click", submitComment);

// 8. Function for date update
function updateModifiedDate() {
    const now = new Date();
    const formatted = now.toLocaleString();
    const modifiedSpan = document.getElementById("modified");
    if (modifiedSpan) {
        modifiedSpan.textContent = formatted;
    }
}
window.addEventListener("DOMContentLoaded", updateModifiedDate);