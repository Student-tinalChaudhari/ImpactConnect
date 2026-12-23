
const projectForm = document.getElementById("projectForm");

// Add project to MySQL Database
if (projectForm) {
    projectForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const project = {
            project_name: document.getElementById("projectName").value,
            category: document.getElementById("category").value,
            location: document.getElementById("location").value,
            description: document.getElementById("description").value,
            target_amount: Number(document.getElementById("amount").value)
        };

        const message = document.getElementById("message");

        try {
            const response = await fetch("http://127.0.0.1:5000/projects", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(project)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Project could not be added");
            }

            // Keep existing dashboard compatibility
            let projects = JSON.parse(
                localStorage.getItem("projects") || "[]"
            );

            projects.push({
                name: project.project_name,
                category: project.category,
                location: project.location,
                description: project.description,
                amount: project.target_amount
            });

            localStorage.setItem("projects", JSON.stringify(projects));

            alert("Project Added Successfully to MySQL!");

            window.location.href = "ngo-dashboard.html";

        } catch (error) {
            message.textContent = "Error: " + error.message;
            message.style.color = "red";
        }
    });
}

// Display projects from MySQL on NGO Dashboard
const projectsList = document.getElementById("projectsList");

if (projectsList) {
    async function loadProjects() {
        try {
            const response = await fetch("http://127.0.0.1:5000/projects");

            if (!response.ok) {
                throw new Error("Unable to load projects");
            }

            const projects = await response.json();

            projectsList.innerHTML = "";

            if (projects.length === 0) {
                projectsList.textContent = "No projects added yet.";
                return;
            }

            projects.forEach(function(project) {
                const card = document.createElement("div");
                card.className = "project-box";

                const heading = document.createElement("h3");
                heading.textContent = project.project_name;

                const category = document.createElement("p");
                category.textContent = "Category: " + project.category;

                const location = document.createElement("p");
                location.textContent = "Location: " + project.location;

                const description = document.createElement("p");
                description.textContent = project.description;

                const amount = document.createElement("p");
                amount.textContent = "Target Amount: ₹" + project.target_amount;

                card.append(heading, category, location, description, amount);
                projectsList.appendChild(card);
            });

        } catch (error) {
            projectsList.textContent = "Unable to load projects: " + error.message;
        }
    }

    loadProjects();
}
