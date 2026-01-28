<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Portfolio - Sheer Michael C. Librero</title>
    <link href="src/output.css" rel="stylesheet">
    <style>
        #dynamic-content {
            animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .loading-spinner {
            border: 3px solid rgba(30, 0, 115, 0.3);
            border-top-color: #1E0073;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            animation: spin 0.8s linear infinite;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    </style>
</head>
<body class="bg-black text-white antialiased">
    <div class="flex min-h-screen relative">
        <!-- Fixed Right Sidebar - Contact Information -->
        <aside id="contact-info" role="complementary" aria-label="Contact Information" 
               class="fixed right-6 top-12 hidden lg:flex flex-col gap-3 z-50 text-sm">
            <!-- Contact info will be loaded here via JavaScript -->
        </aside>

        <!-- Main Content Area -->
        <main class="flex-1 max-w-4xl mx-auto px-8 py-12">
            <!-- Header Section -->
            <header class="flex items-center gap-8 mb-12">
                <img id="profile-photo" src="assets/marcus1.jpeg" alt="Profile Photo" 
                     class="w-44 h-52 object-cover rounded-lg shrink-0">
                <div>
                    <p id="profile-title" class="text-primary text-xl font-medium mb-2">Loading...</p>
                    <h1 id="profile-name" class="text-5xl font-bold leading-tight">Loading...</h1>
                </div>
            </header>

                <hr class="border-0 h-px bg-divider my-10" aria-hidden="true">


            <!-- Profile Summary Section -->
            <section class="mb-12" aria-labelledby="profile-summary-heading">
                <h2 id="profile-summary-heading" class="text-3xl font-bold mb-4">Profile Summary</h2>
                <p id="profile-bio" class="text-gray-300 leading-relaxed">Loading...</p>
            </section>

            <hr class="border-0 h-px bg-divider my-10" aria-hidden="true">

            <!-- Current Technologies Section -->
            <section class="mb-12" aria-labelledby="tech-heading">
                <h2 id="tech-heading" class="text-3xl font-bold mb-3">Current Technologies</h2>
                <p class="text-gray-400 text-sm mb-6 leading-relaxed">
                    I'm proficient in a range of modern technologies that empowers me to build highly functional solutions. These are some of my technologies:
                </p>
                
                <div class="bg-nav-bg rounded-xl p-6">
                    <div id="technologies-list" class="flex flex-wrap gap-3">
                        <!-- Technologies will be loaded dynamically from database -->
                        <p class="text-gray-400 text-sm">Loading technologies...</p>
                    </div>
                </div>
            </section>

            <hr class="border-0 h-px bg-divider my-10" aria-hidden="true">

            <!-- Navigation Bar -->
            <nav class="bg-nav-bg sticky top-0 z-40 border-b border-white/10 rounded-lg mb-12" role="navigation" aria-label="Main Navigation">
                <div class="flex gap-6 py-4 px-6 overflow-x-auto">
                    <a href="#projects" data-section="projects" class="nav-link text-white font-medium whitespace-nowrap hover:text-primary transition-colors pb-1 border-b-2 border-primary">Projects</a>
                    <a href="#education" data-section="education" class="nav-link text-white font-medium whitespace-nowrap hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary">Education</a>
                    <a href="#experience" data-section="experience" class="nav-link text-white font-medium whitespace-nowrap hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary">Experience</a>
                    <a href="#certifications" data-section="certifications" class="nav-link text-white font-medium whitespace-nowrap hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary">Certificates</a>
                    <a href="#skills" data-section="skills" class="nav-link text-white font-medium whitespace-nowrap hover:text-primary transition-colors pb-1 border-b-2 border-transparent hover:border-primary">Skills</a>
                </div>
            </nav>

            <!-- Dynamic Content Container -->
            <div id="dynamic-content" class="mb-12">
                <!-- Content will be loaded dynamically here -->
            </div>

            <!-- Hidden Templates for Sections -->
            <template id="projects-template">
            <section id="projects" class="mb-12" aria-labelledby="projects-heading">
                <div class="flex justify-between items-center mb-8">
                    <h2 id="projects-heading" class="text-3xl font-bold">Projects</h2>
                    <div class="flex gap-3">
                        <button onclick="openAddProjectModal()" 
                                class="inline-flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                            </svg>
                            <span>Add Project</span>
                        </button>
                        <a id="download-cv-btn" href="assets/cv.pdf" download 
                           class="inline-flex items-center gap-2 text-white hover:text-primary transition-colors text-sm" 
                           aria-label="Download CV">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                            </svg>
                            <span>Download CV</span>
                        </a>
                    </div>
                </div>

                <div id="projects-grid" class="grid grid-cols-1 gap-8">
                    <!-- Projects will be loaded here via JavaScript -->
                </div>
            </section>
            </template>

            <template id="education-template">
            <section id="education" class="mb-12" aria-labelledby="education-heading">
                <div class="flex justify-between items-center mb-8">
                    <h2 id="education-heading" class="text-3xl font-bold">Education</h2>
                    <button onclick="openAddEducationModal()" class="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg text-sm font-medium transition-colors">
                        + Add Education
                    </button>
                </div>
                <div id="education-list" class="flex flex-col gap-6">
                    <!-- Education records will be loaded here -->
                </div>
            </section>
            </template>

            <template id="experience-template">
            <section id="experience" class="mb-12" aria-labelledby="experience-heading">
                <div class="flex justify-between items-center mb-8">
                    <h2 id="experience-heading" class="text-3xl font-bold">Experience</h2>
                    <button onclick="openAddExperienceModal()" class="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg text-sm font-medium transition-colors">
                        + Add Experience
                    </button>
                </div>
                <div id="experience-list" class="flex flex-col gap-6">
                    <!-- Experience records will be loaded here -->
                </div>
            </section>
            </template>

            <template id="certifications-template">
            <section id="certifications" class="mb-12" aria-labelledby="certifications-heading">
                <div class="flex justify-between items-center mb-8">
                    <h2 id="certifications-heading" class="text-3xl font-bold">Certificates</h2>
                    <button onclick="openAddCertificationModal()" class="px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg text-sm font-medium transition-colors">
                        + Add Certificate
                    </button>
                </div>
                <div id="certifications-list" class="flex flex-col gap-4">
                    <!-- Certifications will be loaded here -->
                </div>
            </section>
            </template>

            <template id="skills-template">
            <section id="skills" class="mb-16 pb-16" aria-labelledby="skills-heading">
                <h2 id="skills-heading" class="text-3xl font-bold mb-8">More About Me - Skills Management</h2>

                <div class="bg-section-bg rounded-xl p-6 mb-6">
                    <table class="w-full text-left">
                        <thead>
                            <tr class="border-b border-gray-700">
                                <th class="py-3 px-4">Skill</th>
                                <th class="py-3 px-4">Proficiency</th>
                                <th class="py-3 px-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="skills-table-body">
                            <!-- Skills will be loaded here -->
                        </tbody>
                    </table>
                </div>

                <!-- Add Skill Form -->
                <div class="bg-section-bg rounded-xl p-6">
                    <h3 class="text-xl font-semibold mb-4">Add a New Skill</h3>
                    <form id="add-skill-form" class="flex flex-col gap-4">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label for="skill-name" class="block text-sm font-medium text-gray-300 mb-2">Skill Name</label>
                                <input type="text" id="skill-name" placeholder="e.g., JavaScript" required 
                                       class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary">
                            </div>
                            <div>
                                <label for="proficiency-level" class="block text-sm font-medium text-gray-300 mb-2">Proficiency</label>
                                <input type="text" id="proficiency-level" placeholder="e.g., Intermediate" required 
                                       class="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary">
                            </div>
                        </div>
                        <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors w-fit">
                            Add Skill
                        </button>
                    </form>
                </div>
            </section>
            </template>
        </main>
    </div>

    <!-- Add Project Modal -->
    <div id="addProjectModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Add New Project</h3>
                <button onclick="closeAddProjectModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <form id="add-project-form" class="p-6 space-y-6">
                <div>
                    <label for="project_title" class="block text-sm font-medium text-gray-300 mb-2">
                        Project Title *
                    </label>
                    <input type="text" id="project_title" name="project_title" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., SchedScan">
                </div>

                <div>
                    <label for="project_description" class="block text-sm font-medium text-gray-300 mb-2">
                        Project Description *
                    </label>
                    <textarea id="project_description" name="project_description" required rows="4"
                              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition resize-none"
                              placeholder="Brief description of your project..."></textarea>
                </div>

                <div>
                    <label for="project_link" class="block text-sm font-medium text-gray-300 mb-2">
                        GitHub Repository URL *
                    </label>
                    <input type="url" id="project_link" name="project_link" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="https://github.com/username/repo">
                </div>

                <div>
                    <label for="project_image" class="block text-sm font-medium text-gray-300 mb-2">
                        Project Image Path (Optional)
                    </label>
                    <input type="text" id="project_image" name="project_image"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="assets/project-image.jpg">
                    <p class="text-gray-500 text-xs mt-1">Upload image to /assets/ folder first, then enter the path here</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">
                        Technologies Used <span class="text-red-400">*</span>
                    </label>
                    <div id="technologies-checkboxes" class="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-60 overflow-y-auto p-4 bg-gray-900 border border-gray-700 rounded-lg">
                        <!-- Technologies will be loaded here via JavaScript -->
                        <p class="text-gray-500 text-sm col-span-full text-center py-4">Loading technologies...</p>
                    </div>
                    <p class="text-gray-500 text-xs mt-1">Select at least one technology used in this project</p>
                </div>

                <div id="project-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Add Project
                    </button>
                    <button type="button" onclick="closeAddProjectModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Edit Project Modal -->
    <div id="editProjectModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Edit Project</h3>
                <button onclick="closeEditProjectModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <form id="edit-project-form" class="p-6 space-y-6">
                <input type="hidden" id="edit_project_id" name="edit_project_id">
                
                <div>
                    <label for="edit_project_title" class="block text-sm font-medium text-gray-300 mb-2">
                        Project Title *
                    </label>
                    <input type="text" id="edit_project_title" name="edit_project_title" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., SchedScan">
                </div>

                <div>
                    <label for="edit_project_description" class="block text-sm font-medium text-gray-300 mb-2">
                        Project Description *
                    </label>
                    <textarea id="edit_project_description" name="edit_project_description" required rows="4"
                              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition resize-none"
                              placeholder="Brief description of your project..."></textarea>
                </div>

                <div>
                    <label for="edit_project_link" class="block text-sm font-medium text-gray-300 mb-2">
                        GitHub Repository URL *
                    </label>
                    <input type="url" id="edit_project_link" name="edit_project_link" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="https://github.com/username/repo">
                </div>

                <div>
                    <label for="edit_project_image" class="block text-sm font-medium text-gray-300 mb-2">
                        Project Image Path (Optional)
                    </label>
                    <input type="text" id="edit_project_image" name="edit_project_image"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="assets/project-image.jpg">
                    <p class="text-gray-500 text-xs mt-1">Upload image to /assets/ folder first, then enter the path here</p>
                </div>

                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">
                        Technologies Used <span class="text-red-400">*</span>
                    </label>
                    <div id="edit-technologies-checkboxes" class="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-60 overflow-y-auto p-4 bg-gray-900 border border-gray-700 rounded-lg">
                        <!-- Technologies will be loaded here via JavaScript -->
                        <p class="text-gray-500 text-sm col-span-full text-center py-4">Loading technologies...</p>
                    </div>
                    <p class="text-gray-500 text-xs mt-1">Select at least one technology used in this project</p>
                </div>

                <div id="edit-project-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Update Project
                    </button>
                    <button type="button" onclick="closeEditProjectModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Add Education Modal -->
    <div id="addEducationModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Add Education</h3>
                <button onclick="closeAddEducationModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <form id="addEducationForm" onsubmit="addEducation(event)" class="p-6 space-y-6">
                <div>
                    <label for="edu_degree" class="block text-sm font-medium text-gray-300 mb-2">
                        Degree/Program *
                    </label>
                    <input type="text" id="edu_degree" name="degree" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Bachelor of Science in Computer Science">
                </div>

                <div>
                    <label for="edu_institution" class="block text-sm font-medium text-gray-300 mb-2">
                        Institution *
                    </label>
                    <input type="text" id="edu_institution" name="institution" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Western Mindanao State University">
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label for="edu_start_date" class="block text-sm font-medium text-gray-300 mb-2">
                            Start Date *
                        </label>
                        <input type="text" id="edu_start_date" name="start_date" required
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                               placeholder="August 2021">
                    </div>
                    <div>
                        <label for="edu_end_date" class="block text-sm font-medium text-gray-300 mb-2">
                            End Date
                        </label>
                        <input type="text" id="edu_end_date" name="end_date"
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                               placeholder="Present or May 2025">
                    </div>
                </div>

                <div id="education-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Add Education
                    </button>
                    <button type="button" onclick="closeAddEducationModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Edit Education Modal -->
    <div id="editEducationModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Edit Education</h3>
                <button onclick="closeEditEducationModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <form id="editEducationForm" onsubmit="updateEducation(event)" class="p-6 space-y-6">
                <input type="hidden" id="edit_edu_id" name="id">
                
                <div>
                    <label for="edit_edu_degree" class="block text-sm font-medium text-gray-300 mb-2">
                        Degree/Program *
                    </label>
                    <input type="text" id="edit_edu_degree" name="degree" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Bachelor of Science in Computer Science">
                </div>

                <div>
                    <label for="edit_edu_institution" class="block text-sm font-medium text-gray-300 mb-2">
                        Institution *
                    </label>
                    <input type="text" id="edit_edu_institution" name="institution" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Western Mindanao State University">
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label for="edit_edu_start_date" class="block text-sm font-medium text-gray-300 mb-2">
                            Start Date *
                        </label>
                        <input type="text" id="edit_edu_start_date" name="start_date" required
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                               placeholder="August 2021">
                    </div>
                    <div>
                        <label for="edit_edu_end_date" class="block text-sm font-medium text-gray-300 mb-2">
                            End Date
                        </label>
                        <input type="text" id="edit_edu_end_date" name="end_date"
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                               placeholder="Present or May 2025">
                    </div>
                </div>

                <div id="edit-education-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Update Education
                    </button>
                    <button type="button" onclick="closeEditEducationModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Add Experience Modal -->
    <div id="addExperienceModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Add Experience</h3>
                <button onclick="closeAddExperienceModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <form id="addExperienceForm" onsubmit="addExperience(event)" class="p-6 space-y-6">
                <div>
                    <label for="exp_position" class="block text-sm font-medium text-gray-300 mb-2">
                        Position/Title *
                    </label>
                    <input type="text" id="exp_position" name="position" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Google Developers Groups on Campus - Community Management Officer">
                </div>

                <div>
                    <label for="exp_company" class="block text-sm font-medium text-gray-300 mb-2">
                        Company/Organization
                    </label>
                    <input type="text" id="exp_company" name="company"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Company Name">
                </div>

                <div>
                    <label for="exp_description" class="block text-sm font-medium text-gray-300 mb-2">
                        Description
                    </label>
                    <textarea id="exp_description" name="description" rows="4"
                              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition resize-none"
                              placeholder="Describe your responsibilities and achievements..."></textarea>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label for="exp_start_date" class="block text-sm font-medium text-gray-300 mb-2">
                            Start Date *
                        </label>
                        <input type="month" id="exp_start_date" name="start_date" required
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition">
                    </div>
                    <div>
                        <label for="exp_end_date" class="block text-sm font-medium text-gray-300 mb-2">
                            End Date
                        </label>
                        <input type="month" id="exp_end_date" name="end_date"
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition">
                        <div class="flex items-center gap-2 mt-2">
                            <input type="checkbox" id="exp_end_date_present" onchange="toggleEndDate('exp')"
                                   class="w-4 h-4 rounded border-gray-700 bg-gray-900 text-primary focus:ring-2 focus:ring-primary">
                            <label for="exp_end_date_present" class="text-sm text-gray-300">Currently working here (Present)</label>
                        </div>
                    </div>
                </div>

                <div id="experience-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Add Experience
                    </button>
                    <button type="button" onclick="closeAddExperienceModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Edit Experience Modal -->
    <div id="editExperienceModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Edit Experience</h3>
                <button onclick="closeEditExperienceModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <form id="editExperienceForm" onsubmit="updateExperience(event)" class="p-6 space-y-6">
                <input type="hidden" id="edit_exp_id" name="id">
                
                <div>
                    <label for="edit_exp_position" class="block text-sm font-medium text-gray-300 mb-2">
                        Position/Title *
                    </label>
                    <input type="text" id="edit_exp_position" name="position" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Google Developers Groups on Campus - Community Management Officer">
                </div>

                <div>
                    <label for="edit_exp_company" class="block text-sm font-medium text-gray-300 mb-2">
                        Company/Organization
                    </label>
                    <input type="text" id="edit_exp_company" name="company"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="Company Name">
                </div>

                <div>
                    <label for="edit_exp_description" class="block text-sm font-medium text-gray-300 mb-2">
                        Description
                    </label>
                    <textarea id="edit_exp_description" name="description" rows="4"
                              class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition resize-none"
                              placeholder="Describe your responsibilities and achievements..."></textarea>
                </div>

                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label for="edit_exp_start_date" class="block text-sm font-medium text-gray-300 mb-2">
                            Start Date *
                        </label>
                        <input type="month" id="edit_exp_start_date" name="start_date" required
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition">
                    </div>
                    <div>
                        <label for="edit_exp_end_date" class="block text-sm font-medium text-gray-300 mb-2">
                            End Date
                        </label>
                        <input type="month" id="edit_exp_end_date" name="end_date"
                               class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition">
                        <div class="flex items-center gap-2 mt-2">
                            <input type="checkbox" id="edit_exp_end_date_present" onchange="toggleEndDate('edit_exp')"
                                   class="w-4 h-4 rounded border-gray-700 bg-gray-900 text-primary focus:ring-2 focus:ring-primary">
                            <label for="edit_exp_end_date_present" class="text-sm text-gray-300">Currently working here (Present)</label>
                        </div>
                    </div>
                </div>

                <div id="edit-experience-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Update Experience
                    </button>
                    <button type="button" onclick="closeEditExperienceModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Add Certification Modal -->
    <div id="addCertificationModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Add New Certificate</h3>
                <button onclick="closeAddCertificationModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <form id="addCertificationForm" onsubmit="addCertification(event)" class="p-6 space-y-6">
                <div>
                    <label for="cert_title" class="block text-sm font-medium text-gray-300 mb-2">
                        Certificate Title *
                    </label>
                    <input type="text" id="cert_title" name="title" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., Legacy Responsive Web Design V8">
                </div>

                <div>
                    <label for="cert_issuer" class="block text-sm font-medium text-gray-300 mb-2">
                        Issuing Organization *
                    </label>
                    <input type="text" id="cert_issuer" name="issuer" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., FreeCodeCamp Developer Certification">
                </div>

                <div>
                    <label for="cert_issue_date" class="block text-sm font-medium text-gray-300 mb-2">
                        Issue Date
                    </label>
                    <input type="text" id="cert_issue_date" name="issue_date"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., Oct 2025 - PRESENT">
                </div>

                <div>
                    <label for="cert_credential_url" class="block text-sm font-medium text-gray-300 mb-2">
                        Credential URL
                    </label>
                    <input type="url" id="cert_credential_url" name="credential_url"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="https://...">
                </div>

                <div id="certification-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Add Certificate
                    </button>
                    <button type="button" onclick="closeAddCertificationModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Edit Certification Modal -->
    <div id="editCertificationModal" class="hidden fixed inset-0 bg-black/80 backdrop-blur-sm z-50 items-center justify-center p-4" style="display: none;">
        <div class="bg-section-bg rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div class="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-section-bg">
                <h3 class="text-2xl font-bold">Edit Certificate</h3>
                <button onclick="closeEditCertificationModal()" class="text-gray-400 hover:text-white transition-colors">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <form id="editCertificationForm" onsubmit="updateCertification(event)" class="p-6 space-y-6">
                <input type="hidden" id="edit_cert_id" name="id">
                
                <div>
                    <label for="edit_cert_title" class="block text-sm font-medium text-gray-300 mb-2">
                        Certificate Title *
                    </label>
                    <input type="text" id="edit_cert_title" name="title" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., Legacy Responsive Web Design V8">
                </div>

                <div>
                    <label for="edit_cert_issuer" class="block text-sm font-medium text-gray-300 mb-2">
                        Issuing Organization *
                    </label>
                    <input type="text" id="edit_cert_issuer" name="issuer" required
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., FreeCodeCamp Developer Certification">
                </div>

                <div>
                    <label for="edit_cert_issue_date" class="block text-sm font-medium text-gray-300 mb-2">
                        Issue Date
                    </label>
                    <input type="text" id="edit_cert_issue_date" name="issue_date"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="e.g., Oct 2025 - PRESENT">
                </div>

                <div>
                    <label for="edit_cert_credential_url" class="block text-sm font-medium text-gray-300 mb-2">
                        Credential URL
                    </label>
                    <input type="url" id="edit_cert_credential_url" name="credential_url"
                           class="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary transition"
                           placeholder="https://...">
                </div>

                <div id="edit-certification-message" class="hidden"></div>

                <div class="flex gap-4">
                    <button type="submit" 
                            class="flex-1 bg-primary hover:bg-primary/80 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Update Certificate
                    </button>
                    <button type="button" onclick="closeEditCertificationModal()" 
                            class="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    </div>

    <script src="js/portfolio.js"></script>
</body>
</html>
