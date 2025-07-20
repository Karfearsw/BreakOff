// Sample data for resources
const sampleResources = [
    {
        id: 1,
        name: "Downtown Shelter",
        type: "shelter",
        address: "123 Main St, Downtown",
        phone: "(555) 123-4567",
        hours: "24/7",
        cost: "Free",
        description: "Emergency shelter with 50 beds, meals provided",
        contact: "John Smith",
        email: "info@downtownshelter.org"
    },
    {
        id: 2,
        name: "Community Food Bank",
        type: "food",
        address: "456 Oak Ave, Midtown",
        phone: "(555) 234-5678",
        hours: "Mon-Fri 9AM-5PM",
        cost: "Free",
        description: "Food pantry and hot meals, no questions asked",
        contact: "Mary Johnson",
        email: "help@communityfoodbank.org"
    },
    {
        id: 3,
        name: "Free Health Clinic",
        type: "medical",
        address: "789 Pine St, Eastside",
        phone: "(555) 345-6789",
        hours: "Tue, Thu 10AM-4PM",
        cost: "Free",
        description: "Basic medical care, mental health services",
        contact: "Dr. Sarah Wilson",
        email: "clinic@freehealth.org"
    },
    {
        id: 4,
        name: "Job Training Center",
        type: "employment",
        address: "321 Elm St, Westside",
        phone: "(555) 456-7890",
        hours: "Mon-Fri 8AM-6PM",
        cost: "Free",
        description: "Job training, resume help, interview prep",
        contact: "Mike Davis",
        email: "jobs@trainingcenter.org"
    },
    {
        id: 5,
        name: "Mental Health Support",
        type: "mental-health",
        address: "654 Maple Ave, Northside",
        phone: "(555) 567-8901",
        hours: "Mon-Fri 9AM-7PM",
        cost: "Free",
        description: "Counseling, support groups, crisis intervention",
        contact: "Lisa Brown",
        email: "support@mentalhealth.org"
    },
    {
        id: 6,
        name: "Legal Aid Society",
        type: "legal",
        address: "987 Cedar St, Central",
        phone: "(555) 678-9012",
        hours: "Mon, Wed, Fri 9AM-3PM",
        cost: "Free",
        description: "Legal assistance, document help, advocacy",
        contact: "Robert Taylor",
        email: "legal@legalaid.org"
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const modal = document.getElementById('formModal');
const formContainer = document.getElementById('formContainer');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    showSection('home');
    setupEventListeners();
    displayResources(sampleResources);
});

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = this.getAttribute('href').substring(1);
            showSection(targetSection);
            closeMobileMenu();
        });
    });

    // Search functionality
    const locationSearch = document.getElementById('locationSearch');
    const resourceType = document.getElementById('resourceType');
    
    if (locationSearch) {
        locationSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchResources();
            }
        });
    }

    if (resourceType) {
        resourceType.addEventListener('change', searchResources);
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Mobile menu functions
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function closeMobileMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Section navigation
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section, .hero').forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });

    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.classList.add('active');
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionName}`) {
            link.classList.add('active');
        }
    });
}

// Search resources
function searchResources() {
    const location = document.getElementById('locationSearch').value.toLowerCase();
    const type = document.getElementById('resourceType').value;
    
    let filteredResources = sampleResources;
    
    // Filter by type
    if (type !== 'all') {
        filteredResources = filteredResources.filter(resource => resource.type === type);
    }
    
    // Filter by location (simple text search)
    if (location) {
        filteredResources = filteredResources.filter(resource => 
            resource.address.toLowerCase().includes(location) ||
            resource.name.toLowerCase().includes(location)
        );
    }
    
    displayResources(filteredResources);
}

// Display resources
function displayResources(resources) {
    const resourceResults = document.getElementById('resourceResults');
    
    if (!resourceResults) return;
    
    if (resources.length === 0) {
        resourceResults.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>No resources found</h3>
                <p>Try adjusting your search criteria or location.</p>
            </div>
        `;
        return;
    }
    
    resourceResults.innerHTML = resources.map(resource => `
        <div class="resource-card">
            <div class="resource-type">${formatResourceType(resource.type)}</div>
            <h3>${resource.name}</h3>
            <div class="resource-info">
                <p><i class="fas fa-map-marker-alt"></i> ${resource.address}</p>
                <p><i class="fas fa-phone"></i> ${resource.phone}</p>
                <p><i class="fas fa-clock"></i> ${resource.hours}</p>
                <p><i class="fas fa-dollar-sign"></i> ${resource.cost}</p>
                <p><i class="fas fa-user"></i> Contact: ${resource.contact}</p>
                <p><i class="fas fa-envelope"></i> ${resource.email}</p>
            </div>
            <p style="margin-top: 1rem; color: #666;">${resource.description}</p>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="contactResource(${resource.id})">
                Get Help
            </button>
        </div>
    `).join('');
}

// Format resource type for display
function formatResourceType(type) {
    const types = {
        'shelter': 'Shelter',
        'food': 'Food',
        'medical': 'Medical Care',
        'employment': 'Employment',
        'mental-health': 'Mental Health',
        'legal': 'Legal Aid'
    };
    return types[type] || type;
}

// Contact resource
function contactResource(resourceId) {
    const resource = sampleResources.find(r => r.id === resourceId);
    if (resource) {
        alert(`Contacting ${resource.name}\n\nPhone: ${resource.phone}\nEmail: ${resource.email}\n\nYou can call them directly or visit their location at:\n${resource.address}`);
    }
}

// Show forms
function showForm(formType) {
    let formHTML = '';
    
    switch(formType) {
        case 'organization':
            formHTML = getOrganizationForm();
            break;
        case 'individual':
            formHTML = getIndividualForm();
            break;
        case 'business':
            formHTML = getBusinessForm();
            break;
    }
    
    formContainer.innerHTML = formHTML;
    modal.style.display = 'block';
}

// Organization form
function getOrganizationForm() {
    return `
        <h2>Register Your Organization</h2>
        <form id="organizationForm" onsubmit="submitForm(event, 'organization')">
            <div class="form-group">
                <label for="orgName">Organization Name *</label>
                <input type="text" id="orgName" name="orgName" required>
            </div>
            <div class="form-group">
                <label for="orgType">Service Type *</label>
                <select id="orgType" name="orgType" required>
                    <option value="">Select service type</option>
                    <option value="shelter">Shelter</option>
                    <option value="food">Food Services</option>
                    <option value="medical">Medical Care</option>
                    <option value="employment">Employment Services</option>
                    <option value="mental-health">Mental Health</option>
                    <option value="legal">Legal Aid</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="orgAddress">Address *</label>
                <input type="text" id="orgAddress" name="orgAddress" required>
            </div>
            <div class="form-group">
                <label for="orgPhone">Phone Number *</label>
                <input type="tel" id="orgPhone" name="orgPhone" required>
            </div>
            <div class="form-group">
                <label for="orgEmail">Email *</label>
                <input type="email" id="orgEmail" name="orgEmail" required>
            </div>
            <div class="form-group">
                <label for="orgHours">Operating Hours *</label>
                <input type="text" id="orgHours" name="orgHours" placeholder="e.g., Mon-Fri 9AM-5PM" required>
            </div>
            <div class="form-group">
                <label for="orgCost">Cost Information *</label>
                <input type="text" id="orgCost" name="orgCost" placeholder="e.g., Free, $10/night, Sliding scale" required>
            </div>
            <div class="form-group">
                <label for="orgDescription">Service Description *</label>
                <textarea id="orgDescription" name="orgDescription" rows="4" required></textarea>
            </div>
            <div class="form-group">
                <label for="orgContact">Primary Contact Person *</label>
                <input type="text" id="orgContact" name="orgContact" required>
            </div>
            <button type="submit" class="btn btn-primary">Register Organization</button>
        </form>
    `;
}

// Individual form
function getIndividualForm() {
    return `
        <h2>Offer Individual Help</h2>
        <form id="individualForm" onsubmit="submitForm(event, 'individual')">
            <div class="form-group">
                <label for="indName">Your Name *</label>
                <input type="text" id="indName" name="indName" required>
            </div>
            <div class="form-group">
                <label for="indEmail">Email *</label>
                <input type="email" id="indEmail" name="indEmail" required>
            </div>
            <div class="form-group">
                <label for="indPhone">Phone Number</label>
                <input type="tel" id="indPhone" name="indPhone">
            </div>
            <div class="form-group">
                <label for="indLocation">Your Location/Area *</label>
                <input type="text" id="indLocation" name="indLocation" required>
            </div>
            <div class="form-group">
                <label for="indHelpType">Type of Help You Can Offer *</label>
                <select id="indHelpType" name="indHelpType" required>
                    <option value="">Select help type</option>
                    <option value="food">Food/Meals</option>
                    <option value="clothing">Clothing</option>
                    <option value="transportation">Transportation</option>
                    <option value="temporary-shelter">Temporary Shelter</option>
                    <option value="job-assistance">Job Assistance</option>
                    <option value="mentoring">Mentoring/Support</option>
                    <option value="donations">Monetary Donations</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="indAvailability">Availability *</label>
                <input type="text" id="indAvailability" name="indAvailability" placeholder="e.g., Weekends, Evenings, Flexible" required>
            </div>
            <div class="form-group">
                <label for="indDescription">Description of Help Offered *</label>
                <textarea id="indDescription" name="indDescription" rows="4" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Offer Help</button>
        </form>
    `;
}

// Business form
function getBusinessForm() {
    return `
        <h2>Business Partnership</h2>
        <form id="businessForm" onsubmit="submitForm(event, 'business')">
            <div class="form-group">
                <label for="bizName">Business Name *</label>
                <input type="text" id="bizName" name="bizName" required>
            </div>
            <div class="form-group">
                <label for="bizType">Business Type *</label>
                <input type="text" id="bizType" name="bizType" placeholder="e.g., Restaurant, Retail, Construction" required>
            </div>
            <div class="form-group">
                <label for="bizContact">Contact Person *</label>
                <input type="text" id="bizContact" name="bizContact" required>
            </div>
            <div class="form-group">
                <label for="bizEmail">Email *</label>
                <input type="email" id="bizEmail" name="bizEmail" required>
            </div>
            <div class="form-group">
                <label for="bizPhone">Phone Number *</label>
                <input type="tel" id="bizPhone" name="bizPhone" required>
            </div>
            <div class="form-group">
                <label for="bizAddress">Business Address *</label>
                <input type="text" id="bizAddress" name="bizAddress" required>
            </div>
            <div class="form-group">
                <label for="bizPartnership">Partnership Type *</label>
                <select id="bizPartnership" name="bizPartnership" required>
                    <option value="">Select partnership type</option>
                    <option value="employment">Job Opportunities</option>
                    <option value="services">Services Donation</option>
                    <option value="space">Space/Facility Sharing</option>
                    <option value="sponsorship">Financial Sponsorship</option>
                    <option value="volunteer">Employee Volunteer Programs</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div class="form-group">
                <label for="bizDescription">Partnership Description *</label>
                <textarea id="bizDescription" name="bizDescription" rows="4" placeholder="Describe what your business can offer and how you'd like to help" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Partner With Us</button>
        </form>
    `;
}

// Submit form
function submitForm(event, formType) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    
    // In a real application, this would send data to a server
    console.log(`${formType} form submitted:`, data);
    
    // Show success message
    let message = '';
    switch(formType) {
        case 'organization':
            message = `Thank you for registering ${data.orgName}! We'll review your information and add your organization to our resource directory within 24 hours.`;
            break;
        case 'individual':
            message = `Thank you ${data.indName} for offering to help! We'll connect you with people in need in your area.`;
            break;
        case 'business':
            message = `Thank you ${data.bizName} for your interest in partnering with us! We'll contact you within 2 business days to discuss partnership opportunities.`;
            break;
    }
    
    alert(message);
    closeModal();
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    formContainer.innerHTML = '';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some interactive features
function addInteractiveFeatures() {
    // Add loading animation for search
    const searchButton = document.querySelector('.search-box .btn');
    if (searchButton) {
        searchButton.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
            setTimeout(() => {
                this.innerHTML = 'Search';
            }, 1000);
        });
    }
    
    // Add hover effects to resource cards
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.resource-card')) {
            e.target.closest('.resource-card').style.transform = 'translateY(-5px)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.resource-card')) {
            e.target.closest('.resource-card').style.transform = 'translateY(0)';
        }
    });
}

// Initialize interactive features
addInteractiveFeatures();