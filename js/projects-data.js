// Enhanced Projects data with more details
const projects = [
    {
        id: 1,
        title: "E-Commerce Platform",
        description: "Full-featured e-commerce website with shopping cart, payment integration, and admin dashboard.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: true,
        year: "2023",
        color: "primary"
    },
    {
        id: 2,
        title: "Health & Fitness App",
        description: "Mobile application for tracking workouts, nutrition, and health metrics with personalized recommendations.",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["React Native", "Firebase", "Redux", "TypeScript"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: true,
        year: "2023",
        color: "blue"
    },
    {
        id: 3,
        title: "Travel Agency Website",
        description: "Responsive website for a travel agency with booking system, destination guides, and customer reviews.",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["HTML/CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: true,
        year: "2022",
        color: "green"
    },
    {
        id: 4,
        title: "Task Management Dashboard",
        description: "Web-based task management application with drag-and-drop functionality, team collaboration, and analytics.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["Vue.js", "Express", "Socket.io", "MongoDB", "D3.js"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: true,
        year: "2023",
        color: "purple"
    },
    {
        id: 5,
        title: "Food Delivery App UI",
        description: "UI/UX design for a food delivery mobile application with intuitive navigation and seamless ordering process.",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["Figma", "UI/UX", "Prototyping", "Adobe XD", "Wireframing"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: true,
        year: "2023",
        color: "orange"
    },
    {
        id: 6,
        title: "Portfolio Website Template",
        description: "Modern portfolio website template for creatives and developers with customizable sections and dark mode.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["HTML/CSS", "JavaScript", "Responsive", "Tailwind CSS", "GSAP"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: true,
        year: "2023",
        color: "pink"
    },
    {
        id: 7,
        title: "Real Estate Platform",
        description: "Property listing platform with advanced search filters, virtual tours, and agent management system.",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Mapbox"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: false,
        year: "2023",
        color: "indigo"
    },
    {
        id: 8,
        title: "Learning Management System",
        description: "Online education platform with course management, video streaming, and progress tracking.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tags: ["Laravel", "Vue.js", "MySQL", "WebRTC", "Redis"],
        liveLink: "https://example.com",
        githubLink: "https://github.com",
        featured: false,
        year: "2022",
        color: "teal"
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = projects;
} else {
    window.projects = projects;
}