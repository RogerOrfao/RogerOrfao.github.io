// COP 3835 Final Project - Roger Orfao
// Part 6: JavaScript and DOM manipulation

/* Part 6A / 6G: const array of project objects */
const projects = [
    {
        title: "YT-CHAT FC",
        type: "Game",
        image: "images/project1.jpg",
        alt: "Screenshot of a soccer penalty shootout game with a goal divided into voting zones and a live chat panel.",
        description: "A penalty shootout game controlled by YouTube Live chat. Viewers vote where to shoot, and the game runs as an automatic daily live stream.",
        tech: ["JavaScript", "HTML5 Canvas", "Python", "Docker", "FFmpeg"]
    },
    {
        title: "Repuestos Pagamenos Inventory Site",
        type: "Web",
        image: "images/project2.jpg",
        alt: "Mockup of an auto parts inventory web page with a search bar, product table and stock levels.",
        description: "A website I'm building for my family's auto parts business in Caracas to track inventory and orders. (Work in progress.)",
        tech: ["HTML", "CSS", "JavaScript"]
    },
    {
        title: "Riverbend Community Garden",
        type: "Web",
        image: "images/project3.jpg",
        alt: "Screenshot of the Riverbend Community Garden website showing the header, introduction and garden image.",
        description: "Class project for COP 3835: an accessible website for a fictional community garden with captioned video, a volunteer table and a validated form.",
        tech: ["HTML5", "CSS3", "JavaScript", "WCAG"]
    }
];

/* Part 6H: JSON.stringify() and JSON.parse() with the project data.
   The projects are saved as a JSON string in localStorage, then read back and parsed before rendering. */
const STORAGE_KEY = "rogerPortfolioProjects";

function saveProjects(list) {
    const jsonText = JSON.stringify(list);
    try {
        localStorage.setItem(STORAGE_KEY, jsonText);
    } catch (error) {
        // Storage can be blocked in private windows; the site still works without it.
    }
    return jsonText;
}

function loadProjects(fallbackText) {
    let jsonText = fallbackText;
    try {
        jsonText = localStorage.getItem(STORAGE_KEY) || fallbackText;
    } catch (error) {
        jsonText = fallbackText;
    }
    return JSON.parse(jsonText);
}

const projectJson = saveProjects(projects);
const projectData = loadProjects(projectJson);

/* Part 6B / 6D / 6G: reusable function with a parameter that renders cards with a loop */
const projectGrid = document.getElementById("project-grid");
const projectCount = document.getElementById("project-count");

function renderProjects(filterType) {
    projectGrid.textContent = "";
    let shown = 0;

    for (const project of projectData) {
        if (filterType !== "all" && project.type !== filterType) {
            continue;
        }

        const item = document.createElement("li");
        item.className = "project-card";

        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.alt;
        img.width = 640;
        img.height = 400;
        img.loading = "lazy"; // Part 8B: lazy-load below-the-fold images
        img.decoding = "async";

        const body = document.createElement("div");
        body.className = "project-body";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = project.type;

        const heading = document.createElement("h3");
        heading.textContent = project.title;

        const text = document.createElement("p");
        text.textContent = project.description;

        const techList = document.createElement("ul");
        techList.className = "tech-list";
        techList.setAttribute("aria-label", "Technologies used");
        project.tech.forEach(function (name) {
            const techItem = document.createElement("li");
            techItem.textContent = name;
            techList.appendChild(techItem);
        });

        body.append(tag, heading, text, techList);
        item.append(img, body);
        projectGrid.appendChild(item);
        shown++;
    }

    projectCount.textContent = "Showing " + shown + " of " + projectData.length + " projects";
}

renderProjects("all");

/* Part 6C: event listeners on the filter buttons */
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterButtons.forEach(function (other) {
            other.classList.remove("is-active");
            other.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");
        renderProjects(button.dataset.filter);
    });
});

/* Part 2C / 3C: mobile dropdown navigation (works with touch, mouse and keyboard) */
const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("primary-nav");

function setMenu(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
});

// Close the menu after choosing a link on a phone
nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A" && window.innerWidth < 768) {
        setMenu(false);
    }
});

// Escape closes the menu and returns focus to the button (no keyboard trap)
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
    }
});

/* Part 6E: dark/light theme toggle, remembered between visits */
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    themeButton.textContent = isDark ? "Light" : "Dark";
    themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    try {
        localStorage.setItem("rogerPortfolioTheme", theme);
    } catch (error) {
        // ignore storage errors
    }
}

let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("rogerPortfolioTheme") || "light";
} catch (error) {
    savedTheme = "light";
}
applyTheme(savedTheme);

themeButton.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

/* Part 6F: JavaScript form validation with visible error and success messages */
const form = document.getElementById("contact-form");
const statusBox = document.getElementById("form-status");
const messageBox = document.getElementById("message");
const messageCount = document.getElementById("message-count");

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorText = document.getElementById(fieldId + "-error");
    if (field) {
        field.classList.toggle("is-invalid", message !== "");
        field.setAttribute("aria-invalid", message !== "" ? "true" : "false");
    }
    if (errorText) {
        errorText.textContent = message;
    }
}

function validateForm() {
    let errors = 0;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const reason = document.getElementById("reason").value;
    const phone = document.getElementById("phone").value.trim();
    const reply = form.querySelector('input[name="reply"]:checked');
    const message = messageBox.value.trim();
    const consent = document.getElementById("consent").checked;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    showError("name", name.length < 2 ? "Please enter your name (at least 2 characters)." : "");
    if (name.length < 2) errors++;

    showError("email", emailPattern.test(email) ? "" : "Please enter a valid email, like name@example.com.");
    if (!emailPattern.test(email)) errors++;

    showError("reason", reason === "" ? "Please choose a reason for contacting me." : "");
    if (reason === "") errors++;

    const phoneOk = phone === "" || /^[0-9]{10}$/.test(phone);
    showError("phone", phoneOk ? "" : "Phone must be exactly 10 digits, or leave it empty.");
    if (!phoneOk) errors++;

    let replyMessage = "";
    if (!reply) {
        replyMessage = "Please choose how you want me to reply.";
        errors++;
    } else if (reply.value === "Phone" && phone === "") {
        replyMessage = "Add a phone number if you want a phone call.";
        errors++;
    }
    document.getElementById("reply-error").textContent = replyMessage;

    showError("message", message.length < 10 ? "Your message should be at least 10 characters." : "");
    if (message.length < 10) errors++;

    document.getElementById("consent-error").textContent = consent ? "" : "Please check this box before sending.";
    if (!consent) errors++;

    return { errors: errors, name: name, reason: reason };
}

form.addEventListener("submit", function (event) {
    event.preventDefault(); // nothing is sent to a server
    const result = validateForm();

    statusBox.hidden = false;
    if (result.errors > 0) {
        statusBox.className = "form-status error-summary";
        statusBox.textContent = "Please fix " + result.errors + " " + (result.errors === 1 ? "problem" : "problems") + " in the form above.";
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) {
            firstInvalid.focus();
        }
        return;
    }

    statusBox.className = "form-status success";
    statusBox.textContent = "Thank you, " + result.name + "! Your message about \"" + result.reason.toLowerCase() + "\" passed validation. (This is a class project, so no email was sent.)";
    statusBox.focus();
    form.reset();
    messageCount.textContent = "0 / 500 characters";
});

form.addEventListener("reset", function () {
    ["name", "email", "reason", "phone", "message"].forEach(function (id) {
        showError(id, "");
    });
    document.getElementById("reply-error").textContent = "";
    document.getElementById("consent-error").textContent = "";
    messageCount.textContent = "0 / 500 characters";
});

messageBox.addEventListener("input", function () {
    messageCount.textContent = messageBox.value.length + " / 500 characters";
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
