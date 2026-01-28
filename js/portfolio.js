// Portfolio with localStorage - No PHP needed
const STORAGE_PREFIX = 'portfolio_';
let currentSection = 'projects';

// Initialize storage with mock data on first run
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_PREFIX + 'initialized')) {
        // Mock Profile
        const mockProfile = {
            firstName: "Sheer Michael",
            middleName: "C.",
            lastName: "Librero",
            title: "Full Stack Developer",
            bio: "Passionate developer with expertise in web technologies. I love building elegant solutions to complex problems.",
            email: "sheer.librero@example.com",
            phone: "+63 123 456 7890",
            github: "https://github.com/yourusername",
            linkedin: "https://linkedin.com/in/yourprofile",
            photo_url: "assets/marcus1.jpeg",
            cv_file_url: "assets/cv.pdf"
        };
        
        // Mock Technologies
        const mockTechnologies = [
            { id: 1, tech_name: "JavaScript", icon_path: "assets/js-icon.png" },
            { id: 2, tech_name: "Python", icon_path: "assets/icons8-python.svg" },
            { id: 3, tech_name: "PHP", icon_path: "assets/php-icon.png" },
            { id: 4, tech_name: "MySQL", icon_path: "assets/mysql-icon.svg" },
            { id: 5, tech_name: "PostgreSQL", icon_path: "assets/postgresql-icon.svg" },
            { id: 6, tech_name: "Tailwind CSS", icon_path: "assets/tailwind-icon.png" },
            { id: 7, tech_name: "Git", icon_path: "assets/git-icon.png" }
        ];
        
        // Mock Projects
        const mockProjects = [
            {
                id: 1,
                project_title: "Portfolio Website",
                project_description: "A responsive portfolio website built with vanilla JavaScript and Tailwind CSS",
                project_link: "https://github.com/yourusername/portfolio",
                project_image: "assets/figma-portfolio.png",
                technologies: [
                    { id: 1, tech_name: "JavaScript", icon_path: "assets/js-icon.png" },
                    { id: 6, tech_name: "Tailwind CSS", icon_path: "assets/tailwind-icon.png" }
                ]
            }
        ];
        
        // Mock Skills
        const mockSkills = [
            { id: 1, skill_name: "Web Development", proficiency_level: "Advanced" },
            { id: 2, skill_name: "Database Design", proficiency_level: "Intermediate" },
            { id: 3, skill_name: "UI/UX Design", proficiency_level: "Intermediate" }
        ];
        
        // Mock Education
        const mockEducation = [
            {
                id: 1,
                degree: "Bachelor of Science in Computer Science",
                institution: "Western Mindanao State University",
                start_date: "August 2021",
                end_date: "Present"
            }
        ];
        
        // Mock Experience
        const mockExperience = [
            {
                id: 1,
                position: "Web Developer Intern",
                company: "Tech Solutions Inc.",
                description: "Developed and maintained web applications using modern technologies",
                start_date: "2024-06",
                end_date: "Present"
            }
        ];
        
        // Mock Certifications
        const mockCertifications = [
            {
                id: 1,
                title: "Responsive Web Design",
                issuer: "FreeCodeCamp",
                issue_date: "Oct 2024",
                credential_url: "https://freecodecamp.org/certification"
            }
        ];
        
        setData('profile', mockProfile);
        setData('technologies', mockTechnologies);
        setData('projects', mockProjects);
        setData('skills', mockSkills);
        setData('education', mockEducation);
        setData('experience', mockExperience);
        setData('certifications', mockCertifications);
        localStorage.setItem(STORAGE_PREFIX + 'initialized', 'true');
    }
}

// Storage helpers
function getData(key) {
    const data = localStorage.getItem(STORAGE_PREFIX + key);
    return data ? JSON.parse(data) : null;
}

function setData(key, value) {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
}

function generateId(items) {
    return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

// Initialize on load
document.addEventListener("DOMContentLoaded", function() {
    initializeStorage();
    loadProfile();
    loadTechnologiesForModal();
    loadCurrentTechnologies();
    setupNavigation();
    loadSection('projects');
    
    const projectForm = document.getElementById("add-project-form");
    if (projectForm) {
        projectForm.addEventListener("submit", function(e) {
            e.preventDefault();
            addProject();
        });
    }
    
    const editProjectForm = document.getElementById("edit-project-form");
    if (editProjectForm) {
        editProjectForm.addEventListener("submit", function(e) {
            e.preventDefault();
            updateProject();
        });
    }
});

// Modal functions
function openAddProjectModal() {
    const modal = document.getElementById('addProjectModal');
    modal.style.display = 'flex';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAddProjectModal() {
    const modal = document.getElementById('addProjectModal');
    modal.style.display = 'none';
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    document.getElementById('add-project-form').reset();
    document.getElementById('project-message').classList.add('hidden');
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            navLinks.forEach(l => l.classList.remove('border-primary'));
            navLinks.forEach(l => l.classList.add('border-transparent'));
            this.classList.remove('border-transparent');
            this.classList.add('border-primary');
            loadSection(section);
        });
    });
}

function loadSection(sectionName) {
    currentSection = sectionName;
    const contentContainer = document.getElementById('dynamic-content');
    const template = document.getElementById(sectionName + '-template');
    
    if (!template) {
        contentContainer.innerHTML = '<p class="text-gray-400">Section not found.</p>';
        return;
    }
    
    contentContainer.innerHTML = '<div class="flex justify-center items-center py-20"><div class="loading-spinner"></div></div>';
    
    setTimeout(() => {
        const content = template.content.cloneNode(true);
        contentContainer.innerHTML = '';
        contentContainer.appendChild(content);
        
        switch(sectionName) {
            case 'projects': loadProjects(); break;
            case 'education': loadEducation(); break;
            case 'experience': loadExperience(); break;
            case 'certifications': loadCertifications(); break;
            case 'skills':
                loadSkills();
                const skillForm = document.getElementById("add-skill-form");
                if (skillForm) {
                    skillForm.addEventListener("submit", function(e) {
                        e.preventDefault();
                        addSkill();
                    });
                }
                break;
        }
    }, 200);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Profile
function loadProfile() {
    const profile = getData('profile');
    if (!profile) return;
    
    const fullName = profile.firstName + (profile.middleName ? ' ' + profile.middleName + ' ' : ' ') + profile.lastName;
    document.getElementById('profile-name').textContent = fullName;
    document.getElementById('profile-title').textContent = profile.title || 'Software Engineer';
    document.getElementById('profile-bio').textContent = profile.bio;
    
    if (profile.photo_url) {
        document.getElementById('profile-photo').src = profile.photo_url;
    }
    
    const cvBtn = document.getElementById('download-cv-btn');
    if (cvBtn && profile.cv_file_url) {
        cvBtn.href = profile.cv_file_url;
    }
    
    displayContactInfo(profile);
}

function displayContactInfo(profile) {
    const contactInfo = document.getElementById('contact-info');
    const linkClass = 'flex items-center gap-2 text-gray-400 hover:text-primary transition-colors text-sm no-underline';
    const svgClass = 'w-5 h-5 shrink-0';
    
    let contactHTML = `<a href="#" class="${linkClass}" aria-label="Location"><svg class="${svgClass}" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg><span>Zamboanga City, 7000, Philippines</span></a>`;
    
    if (profile.email) {
        contactHTML += `<a href="mailto:${profile.email}" class="${linkClass}"><svg class="${svgClass}" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg><span>${profile.email}</span></a>`;
    }
    
    if (profile.github) {
        const githubUsername = profile.github.split('/').pop() || 'GitHub';
        contactHTML += `<a href="${profile.github}" target="_blank" rel="noopener noreferrer" class="${linkClass}"><svg class="${svgClass}" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clip-rule="evenodd"></path></svg><span>${githubUsername}</span></a>`;
    }
    
    if (profile.phone) {
        contactHTML += `<a href="tel:${profile.phone}" class="${linkClass}"><svg class="${svgClass}" fill="currentColor" viewBox="0 0 20 20"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path></svg><span>${profile.phone}</span></a>`;
    }
    
    contactInfo.innerHTML = contactHTML;
}

// Skills
function loadSkills() {
    const skills = getData('skills') || [];
    const tableBody = document.getElementById('skills-table-body');
    tableBody.innerHTML = '';
    
    if (skills.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="3" class="py-4 px-4 text-center text-gray-400">No skills added yet.</td></tr>';
    } else {
        skills.forEach(skill => {
            const row = `<tr class="border-b border-gray-700 hover:bg-gray-800"><td class="py-3 px-4">${skill.skill_name}</td><td class="py-3 px-4">${skill.proficiency_level}</td><td class="py-3 px-4"><button onclick="deleteSkill(${skill.id})" class="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md transition text-sm">Delete</button></td></tr>`;
            tableBody.innerHTML += row;
        });
    }
}

function addSkill() {
    const skills = getData('skills') || [];
    const newSkill = {
        id: generateId(skills),
        skill_name: document.getElementById('skill-name').value,
        proficiency_level: document.getElementById('proficiency-level').value
    };
    
    skills.push(newSkill);
    setData('skills', skills);
    document.getElementById('add-skill-form').reset();
    loadSkills();
    alert('Skill added successfully!');
}

function deleteSkill(id) {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    
    let skills = getData('skills') || [];
    skills = skills.filter(s => s.id !== id);
    setData('skills', skills);
    loadSkills();
    alert('Skill deleted successfully!');
}

// Projects
function loadProjects() {
    const projects = getData('projects') || [];
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    
    if (projects.length === 0) {
        projectsGrid.innerHTML = '<p style="color: #9CA3AF;">No projects yet.</p>';
        return;
    }
    
    projects.forEach(project => {
        const card = document.createElement('article');
        card.className = 'bg-section-bg rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(30,0,115,0.4)] relative';
        
        const img = document.createElement('img');
        img.src = project.project_image || 'assets/project-placeholder.jpg';
        img.alt = project.project_title;
        img.className = 'w-full h-60 object-cover';
        
        const content = document.createElement('div');
        content.className = 'p-6';
        
        const titleRow = document.createElement('div');
        titleRow.className = 'flex justify-between items-start mb-3';
        
        const title = document.createElement('h3');
        title.className = 'text-lg font-semibold flex-1';
        title.textContent = project.project_title;
        
        const actions = document.createElement('div');
        actions.className = 'flex gap-2 ml-4';
        
        const editBtn = document.createElement('button');
        editBtn.onclick = function() { openEditProjectModal(project.id); };
        editBtn.className = 'text-blue-400 hover:text-blue-300 transition-colors p-1';
        editBtn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.onclick = function() { deleteProject(project.id); };
        deleteBtn.className = 'text-red-400 hover:text-red-300 transition-colors p-1';
        deleteBtn.innerHTML = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>';
        
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        titleRow.appendChild(title);
        titleRow.appendChild(actions);
        
        const description = document.createElement('p');
        description.className = 'text-gray-300 text-sm leading-relaxed mb-4';
        description.textContent = project.project_description;
        
        const techBadges = document.createElement('div');
        techBadges.className = 'flex flex-wrap gap-2 mb-4';
        if (project.technologies && project.technologies.length > 0) {
            project.technologies.forEach(tech => {
                const badge = document.createElement('span');
                badge.className = 'inline-flex items-center gap-1.5 px-3 py-1 bg-primary/40 rounded-md text-xs font-medium';
                
                if (tech.icon_path) {
                    const icon = document.createElement('img');
                    icon.src = tech.icon_path;
                    icon.alt = tech.tech_name;
                    icon.className = 'w-4 h-4 object-contain';
                    badge.appendChild(icon);
                }
                
                const text = document.createElement('span');
                text.textContent = tech.tech_name;
                badge.appendChild(text);
                techBadges.appendChild(badge);
            });
        }
        
        const link = document.createElement('a');
        link.href = project.project_link;
        link.target = '_blank';
        link.className = 'inline-flex items-center gap-2 text-white hover:text-primary transition-colors';
        link.innerHTML = '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clip-rule="evenodd"></path></svg>';
        
        content.appendChild(titleRow);
        content.appendChild(description);
        content.appendChild(techBadges);
        content.appendChild(link);
        card.appendChild(img);
        card.appendChild(content);
        projectsGrid.appendChild(card);
    });
}

function loadCurrentTechnologies() {
    const technologies = getData('technologies') || [];
    const container = document.getElementById('technologies-list');
    container.innerHTML = '';
    
    if (technologies.length === 0) {
        container.innerHTML = '<p class="text-gray-400 text-sm">No technologies available</p>';
        return;
    }
    
    technologies.forEach(tech => {
        const badge = document.createElement('span');
        badge.className = 'inline-flex items-center gap-2 px-4 py-2 bg-primary/40 hover:bg-primary/60 rounded-lg text-sm font-medium transition-all hover:-translate-y-1 cursor-default';
        
        if (tech.icon_path) {
            const icon = document.createElement('img');
            icon.src = tech.icon_path;
            icon.alt = tech.tech_name;
            icon.className = 'w-5 h-5 object-contain';
            badge.appendChild(icon);
        }
        
        const text = document.createElement('span');
        text.textContent = tech.tech_name;
        badge.appendChild(text);
        container.appendChild(badge);
    });
}

function loadTechnologiesForModal() {
    const technologies = getData('technologies') || [];
    const addContainer = document.getElementById('technologies-checkboxes');
    const editContainer = document.getElementById('edit-technologies-checkboxes');
    
    if (!addContainer || !editContainer) return;
    
    addContainer.innerHTML = '';
    editContainer.innerHTML = '';
    
    if (technologies.length === 0) {
        addContainer.innerHTML = '<p class="text-gray-500 text-sm col-span-full text-center">No technologies available</p>';
        editContainer.innerHTML = '<p class="text-gray-500 text-sm col-span-full text-center">No technologies available</p>';
        return;
    }
    
    technologies.forEach(tech => {
        // Add modal checkbox
        const addLabel = document.createElement('label');
        addLabel.className = 'flex items-center gap-2 text-sm text-gray-300 cursor-pointer hover:text-white transition-colors';
        const addCheckbox = document.createElement('input');
        addCheckbox.type = 'checkbox';
        addCheckbox.name = 'technologies[]';
        addCheckbox.value = tech.id;
        addCheckbox.className = 'w-4 h-4 rounded border-gray-600 text-primary focus:ring-primary focus:ring-offset-0 bg-gray-800';
        addLabel.appendChild(addCheckbox);
        
        if (tech.icon_path) {
            const addIcon = document.createElement('img');
            addIcon.src = tech.icon_path;
            addIcon.alt = tech.tech_name;
            addIcon.className = 'w-5 h-5 object-contain';
            addLabel.appendChild(addIcon);
        }
        
        const addSpan = document.createElement('span');
        addSpan.textContent = tech.tech_name;
        addLabel.appendChild(addSpan);
        addContainer.appendChild(addLabel);
        
        // Edit modal checkbox (same structure)
        const editLabel = addLabel.cloneNode(true);
        editLabel.querySelector('input').name = 'edit_technologies[]';
        editContainer.appendChild(editLabel);
    });
}

function addProject() {
    const messageDiv = document.getElementById('project-message');
    const selectedTechs = [];
    const techCheckboxes = document.querySelectorAll('input[name="technologies[]"]:checked');
    
    techCheckboxes.forEach(checkbox => selectedTechs.push(parseInt(checkbox.value)));
    
    if (selectedTechs.length === 0) {
        messageDiv.classList.remove('hidden');
        messageDiv.className = 'p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-300';
        messageDiv.textContent = '✗ Please select at least one technology';
        return;
    }
    
    const projects = getData('projects') || [];
    const technologies = getData('technologies') || [];
    const selectedTechObjects = technologies.filter(t => selectedTechs.includes(t.id));
    
    const newProject = {
        id: generateId(projects),
        project_title: document.getElementById('project_title').value,
        project_description: document.getElementById('project_description').value,
        project_link: document.getElementById('project_link').value,
        project_image: document.getElementById('project_image').value || 'assets/project-placeholder.jpg',
        technologies: selectedTechObjects
    };
    
    projects.push(newProject);
    setData('projects', projects);
    
    messageDiv.classList.remove('hidden');
    messageDiv.className = 'p-4 bg-green-900/50 border border-green-700 rounded-lg text-green-300';
    messageDiv.textContent = '✓ Project added successfully!';
    document.getElementById('add-project-form').reset();
    loadProjects();
    
    setTimeout(() => closeAddProjectModal(), 2000);
}

function openEditProjectModal(projectId) {
    const projects = getData('projects') || [];
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
        alert('Project not found');
        return;
    }
    
    document.getElementById('edit_project_id').value = project.id;
    document.getElementById('edit_project_title').value = project.project_title;
    document.getElementById('edit_project_description').value = project.project_description;
    document.getElementById('edit_project_link').value = project.project_link;
    document.getElementById('edit_project_image').value = project.project_image;
    
    const techCheckboxes = document.querySelectorAll('input[name="edit_technologies[]"]');
    techCheckboxes.forEach(checkbox => {
        checkbox.checked = project.technologies.some(t => t.id == checkbox.value);
    });
    
    const modal = document.getElementById('editProjectModal');
    modal.style.display = 'flex';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeEditProjectModal() {
    const modal = document.getElementById('editProjectModal');
    modal.style.display = 'none';
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    document.getElementById('edit-project-form').reset();
    document.getElementById('edit-project-message').classList.add('hidden');
}

function updateProject() {
    const messageDiv = document.getElementById('edit-project-message');
    const selectedTechs = [];
    const techCheckboxes = document.querySelectorAll('input[name="edit_technologies[]"]:checked');
    
    techCheckboxes.forEach(checkbox => selectedTechs.push(parseInt(checkbox.value)));
    
    if (selectedTechs.length === 0) {
        messageDiv.classList.remove('hidden');
        messageDiv.className = 'p-4 bg-red-900/50 border border-red-700 rounded-lg text-red-300';
        messageDiv.textContent = '✗ Please select at least one technology';
        return;
    }
    
    const projects = getData('projects') || [];
    const technologies = getData('technologies') || [];
    const projectId = parseInt(document.getElementById('edit_project_id').value);
    const projectIndex = projects.findIndex(p => p.id === projectId);
    
    if (projectIndex === -1) {
        alert('Project not found');
        return;
    }
    
    const selectedTechObjects = technologies.filter(t => selectedTechs.includes(t.id));
    
    projects[projectIndex] = {
        id: projectId,
        project_title: document.getElementById('edit_project_title').value,
        project_description: document.getElementById('edit_project_description').value,
        project_link: document.getElementById('edit_project_link').value,
        project_image: document.getElementById('edit_project_image').value || 'assets/project-placeholder.jpg',
        technologies: selectedTechObjects
    };
    
    setData('projects', projects);
    
    messageDiv.classList.remove('hidden');
    messageDiv.className = 'p-4 bg-green-900/50 border border-green-700 rounded-lg text-green-300';
    messageDiv.textContent = '✓ Project updated successfully!';
    loadProjects();
    
    setTimeout(() => closeEditProjectModal(), 2000);
}

function deleteProject(projectId) {
    if (!confirm('Are you sure you want to delete this project? This action cannot be undone.')) return;
    
    let projects = getData('projects') || [];
    projects = projects.filter(p => p.id !== projectId);
    setData('projects', projects);
    loadProjects();
    alert('✓ Project deleted successfully!');
}

// Education
function loadEducation() {
    const education = getData('education') || [];
    const educationList = document.getElementById('education-list');
    educationList.innerHTML = '';
    
    if (education.length === 0) {
        educationList.innerHTML = '<p class="text-gray-400">No education records yet.</p>';
        return;
    }
    
    const reversedData = [...education].reverse();
    reversedData.forEach((edu, index) => {
        const dateRange = (edu.start_date || '') + (edu.start_date && edu.end_date ? ' - ' : '') + (edu.end_date || '');
        
        const eduCard = document.createElement('div');
        eduCard.className = 'pb-6 group relative' + (index < reversedData.length - 1 ? ' border-b border-gray-800' : '');
        
        eduCard.innerHTML = `
            <div class="flex justify-between items-start mb-2">
                <h3 class="text-base font-normal text-white uppercase tracking-wide">${edu.degree}</h3>
                <div class="flex items-center gap-3">
                    <div class="flex items-center gap-2 text-gray-400 text-sm">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        <span>${dateRange}</span>
                    </div>
                    <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onclick='openEditEducationModal(${JSON.stringify(edu)})' class="text-blue-400 hover:text-blue-300"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button>
                        <button onclick="deleteEducation(${edu.id})" class="text-red-400 hover:text-red-300"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                    </div>
                </div>
            </div>
            <div class="flex items-center gap-2 text-gray-400 text-sm">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
                <span>${edu.institution}</span>
            </div>
        `;
        
        educationList.appendChild(eduCard);
    });
}

function openAddEducationModal() {
    document.getElementById('addEducationModal').style.display = 'flex';
    document.getElementById('addEducationForm').reset();
    document.getElementById('education-message').classList.add('hidden');
}

function closeAddEducationModal() {
    document.getElementById('addEducationModal').style.display = 'none';
}

function openEditEducationModal(edu) {
    document.getElementById('editEducationModal').style.display = 'flex';
    document.getElementById('edit_edu_id').value = edu.id;
    document.getElementById('edit_edu_degree').value = edu.degree;
    document.getElementById('edit_edu_institution').value = edu.institution;
    document.getElementById('edit_edu_start_date').value = edu.start_date;
    document.getElementById('edit_edu_end_date').value = edu.end_date || '';
    document.getElementById('edit-education-message').classList.add('hidden');
}

function closeEditEducationModal() {
    document.getElementById('editEducationModal').style.display = 'none';
}

function addEducation(event) {
    event.preventDefault();
    const form = event.target;
    const messageDiv = document.getElementById('education-message');
    
    const education = getData('education') || [];
    const newEdu = {
        id: generateId(education),
        degree: form.degree.value,
        institution: form.institution.value,
        start_date: form.start_date.value,
        end_date: form.end_date.value
    };
    
    education.push(newEdu);
    setData('education', education);
    
    messageDiv.textContent = 'Education added successfully!';
    messageDiv.className = 'p-3 bg-green-600/20 border border-green-600 text-green-400 rounded-lg text-sm';
    messageDiv.classList.remove('hidden');
    
    form.reset();
    setTimeout(() => {
        closeAddEducationModal();
        loadEducation();
    }, 1000);
}

function updateEducation(event) {
    event.preventDefault();
    const form = event.target;
    const messageDiv = document.getElementById('edit-education-message');
    const id = parseInt(document.getElementById('edit_edu_id').value);
    
    const education = getData('education') || [];
    const eduIndex = education.findIndex(e => e.id === id);
    
    if (eduIndex === -1) {
        alert('Education entry not found');
        return;
    }
    
    education[eduIndex] = {
        id: id,
        degree: form.degree.value,
        institution: form.institution.value,
        start_date: form.start_date.value,
        end_date: form.end_date.value
    };
    
    setData('education', education);
    
    messageDiv.textContent = 'Education updated successfully!';
    messageDiv.className = 'p-3 bg-green-600/20 border border-green-600 text-green-400 rounded-lg text-sm';
    messageDiv.classList.remove('hidden');
    
    setTimeout(() => {
        closeEditEducationModal();
        loadEducation();
    }, 1000);
}

function deleteEducation(id) {
    if (!confirm('Are you sure you want to delete this education entry?')) return;
    
    let education = getData('education') || [];
    education = education.filter(e => e.id !== id);
    setData('education', education);
    loadEducation();
}

// Experience
function loadExperience() {
    const experience = getData('experience') || [];
    const experienceList = document.getElementById('experience-list');
    experienceList.innerHTML = '';
    
    if (experience.length === 0) {
        experienceList.innerHTML = '<p class="text-gray-400">No experience records yet.</p>';
        return;
    }
    
    const timeline = document.createElement('div');
    timeline.className = 'relative';
    
    const reversedData = [...experience].reverse();
    reversedData.forEach((exp, index) => {
        const dateRange = (exp.start_date || '') + (exp.start_date && exp.end_date ? ' - ' : '') + (exp.end_date || '');
        
        const expItem = document.createElement('div');
        expItem.className = 'relative pl-12 pb-12 group';
        
        expItem.innerHTML = `
            <div class="absolute left-0 top-0 w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0120 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clip-rule="evenodd"></path><path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"></path></svg>
            </div>
            ${index < reversedData.length - 1 ? '<div class="absolute left-4 top-8 bottom-0 w-px bg-primary/30"></div>' : ''}
            <div class="flex justify-between items-start gap-4">
                <div class="flex-1">
                    <h3 class="text-base font-medium text-white">${exp.position}</h3>
                    <p class="text-xs text-gray-500 uppercase tracking-wide mt-1">${dateRange}</p>
                    ${exp.description ? `<p class="text-sm text-gray-400 leading-relaxed mt-2">${exp.description}</p>` : ''}
                </div>
                <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick='openEditExperienceModal(${JSON.stringify(exp)})' class="text-blue-400 hover:text-blue-300"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button>
                    <button onclick="deleteExperience(${exp.id})" class="text-red-400 hover:text-red-300"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                </div>
            </div>
        `;
        
        timeline.appendChild(expItem);
    });
    
    // Add dinosaur end message
    const endMessage = document.createElement('div');
    endMessage.className = 'relative pl-12 flex items-start gap-4 mt-8';
    endMessage.innerHTML = `
        <div class="absolute left-0 top-0 w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clip-rule="evenodd"></path><path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"></path></svg>
        </div>
        <div class="flex items-center gap-3">
            <img src="assets/dinosaur2-icoon.png" alt="Dinosaur" class="w-12 h-12 object-contain">
            <div>
                <p class="text-white font-medium text-sm">Looks like you dug too deep!</p>
                <p class="text-gray-500 text-xs">You've seen all of the available data.</p>
            </div>
        </div>
    `;
    timeline.appendChild(endMessage);
    
    experienceList.appendChild(timeline);
}

function openAddExperienceModal() {
    document.getElementById('addExperienceModal').style.display = 'flex';
    document.getElementById('addExperienceForm').reset();
    document.getElementById('experience-message').classList.add('hidden');
}

function closeAddExperienceModal() {
    document.getElementById('addExperienceModal').style.display = 'none';
}

function openEditExperienceModal(exp) {
    document.getElementById('editExperienceModal').style.display = 'flex';
    document.getElementById('edit_exp_id').value = exp.id;
    document.getElementById('edit_exp_position').value = exp.position;
    document.getElementById('edit_exp_company').value = exp.company || '';
    document.getElementById('edit_exp_description').value = exp.description || '';
    document.getElementById('edit_exp_start_date').value = exp.start_date;
    document.getElementById('edit_exp_end_date').value = exp.end_date || '';
    document.getElementById('edit-experience-message').classList.add('hidden');
}

function closeEditExperienceModal() {
    document.getElementById('editExperienceModal').style.display = 'none';
}

function addExperience(event) {
    event.preventDefault();
    const form = event.target;
    const messageDiv = document.getElementById('experience-message');
    
    const experience = getData('experience') || [];
    const newExp = {
        id: generateId(experience),
        position: form.position.value,
        company: form.company.value,
        description: form.description.value,
        start_date: form.start_date.value,
        end_date: form.end_date.value
    };
    
    experience.push(newExp);
    setData('experience', experience);
    
    messageDiv.textContent = 'Experience added successfully!';
    messageDiv.className = 'p-3 bg-green-600/20 border border-green-600 text-green-400 rounded-lg text-sm';
    messageDiv.classList.remove('hidden');
    
    form.reset();
    setTimeout(() => {
        closeAddExperienceModal();
        loadExperience();
    }, 1000);
}

function updateExperience(event) {
    event.preventDefault();
    const form = event.target;
    const messageDiv = document.getElementById('edit-experience-message');
    const id = parseInt(document.getElementById('edit_exp_id').value);
    
    const experience = getData('experience') || [];
    const expIndex = experience.findIndex(e => e.id === id);
    
    if (expIndex === -1) {
        alert('Experience entry not found');
        return;
    }
    
    experience[expIndex] = {
        id: id,
        position: form.position.value,
        company: form.company.value,
        description: form.description.value,
        start_date: form.start_date.value,
        end_date: form.end_date.value
    };
    
    setData('experience', experience);
    
    messageDiv.textContent = 'Experience updated successfully!';
    messageDiv.className = 'p-3 bg-green-600/20 border border-green-600 text-green-400 rounded-lg text-sm';
    messageDiv.classList.remove('hidden');
    
    setTimeout(() => {
        closeEditExperienceModal();
        loadExperience();
    }, 1000);
}

function deleteExperience(id) {
    if (!confirm('Are you sure you want to delete this experience entry?')) return;
    
    let experience = getData('experience') || [];
    experience = experience.filter(e => e.id !== id);
    setData('experience', experience);
    loadExperience();
}

// Certifications
function loadCertifications() {
    const certifications = getData('certifications') || [];
    const certificationsList = document.getElementById('certifications-list');
    certificationsList.innerHTML = '';
    
    if (certifications.length === 0) {
        certificationsList.innerHTML = '<p class="text-gray-400">No certifications yet.</p>';
        return;
    }
    
    certifications.forEach(cert => {
        const item = `
            <div class="bg-section-bg rounded-lg p-6 relative group">
                <div class="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onclick='openEditCertificationModal(${JSON.stringify(cert)})' class="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors" title="Edit">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                    </button>
                    <button onclick="deleteCertification(${cert.id})" class="p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors" title="Delete">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                </div>
                <div class="pr-20">
                    <h3 class="text-xl font-semibold mb-2">${cert.title}</h3>
                    <p class="text-gray-400 text-sm mb-3">${cert.issue_date || ''}</p>
                    <p class="text-gray-300">${cert.issuer}</p>
                    ${cert.credential_url ? `<a href="${cert.credential_url}" target="_blank" class="text-primary hover:text-primary/80 text-sm mt-2 inline-block">View Credential →</a>` : ''}
                </div>
            </div>
        `;
        certificationsList.innerHTML += item;
    });
}

function openAddCertificationModal() {
    document.getElementById('addCertificationModal').style.display = 'flex';
    document.getElementById('addCertificationForm').reset();
    document.getElementById('certification-message').classList.add('hidden');
}

function closeAddCertificationModal() {
    document.getElementById('addCertificationModal').style.display = 'none';
}

function openEditCertificationModal(cert) {
    document.getElementById('editCertificationModal').style.display = 'flex';
    document.getElementById('edit_cert_id').value = cert.id;
    document.getElementById('edit_cert_title').value = cert.title;
    document.getElementById('edit_cert_issuer').value = cert.issuer;
    document.getElementById('edit_cert_issue_date').value = cert.issue_date || '';
    document.getElementById('edit_cert_credential_url').value = cert.credential_url || '';
    document.getElementById('edit-certification-message').classList.add('hidden');
}

function closeEditCertificationModal() {
    document.getElementById('editCertificationModal').style.display = 'none';
}

function addCertification(event) {
    event.preventDefault();
    const form = event.target;
    const messageDiv = document.getElementById('certification-message');
    
    const certifications = getData('certifications') || [];
    const newCert = {
        id: generateId(certifications),
        title: form.title.value,
        issuer: form.issuer.value,
        issue_date: form.issue_date.value,
        credential_url: form.credential_url.value
    };
    
    certifications.push(newCert);
    setData('certifications', certifications);
    
    messageDiv.textContent = 'Certificate added successfully!';
    messageDiv.className = 'p-3 bg-green-600/20 border border-green-600 text-green-400 rounded-lg text-sm';
    messageDiv.classList.remove('hidden');
    
    setTimeout(() => {
        closeAddCertificationModal();
        loadCertifications();
    }, 1000);
}

function updateCertification(event) {
    event.preventDefault();
    const form = event.target;
    const messageDiv = document.getElementById('edit-certification-message');
    const id = parseInt(document.getElementById('edit_cert_id').value);
    
    const certifications = getData('certifications') || [];
    const certIndex = certifications.findIndex(c => c.id === id);
    
    if (certIndex === -1) {
        alert('Certificate not found');
        return;
    }
    
    certifications[certIndex] = {
        id: id,
        title: form.title.value,
        issuer: form.issuer.value,
        issue_date: form.issue_date.value,
        credential_url: form.credential_url.value
    };
    
    setData('certifications', certifications);
    
    messageDiv.textContent = 'Certificate updated successfully!';
    messageDiv.className = 'p-3 bg-green-600/20 border border-green-600 text-green-400 rounded-lg text-sm';
    messageDiv.classList.remove('hidden');
    
    setTimeout(() => {
        closeEditCertificationModal();
        loadCertifications();
    }, 1000);
}

function deleteCertification(id) {
    if (!confirm('Are you sure you want to delete this certificate?')) return;
    
    let certifications = getData('certifications') || [];
    certifications = certifications.filter(c => c.id !== id);
    setData('certifications', certifications);
    loadCertifications();
}

// Helper for toggling end date based on "Present" checkbox
function toggleEndDate(prefix) {
    const checkbox = document.getElementById(prefix + '_end_date_present');
    const endDateInput = document.getElementById(prefix + '_end_date');
    if (checkbox && checkbox.checked) {
        endDateInput.disabled = true;
        endDateInput.value = '';
    } else if (endDateInput) {
        endDateInput.disabled = false;
    }
}
