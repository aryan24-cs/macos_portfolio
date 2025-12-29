const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Projects",
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills",
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "about",
        name: "About Me",
        icon: "/icons/info.svg",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact Me",
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "resume",
        name: "Resume",
        icon: "/icons/file.svg", // Use file icon or generic
        canOpen: true,
    },
    {
        id: "notes",
        name: "Notes",
        icon: "notes.png",
        canOpen: true,
    },
    {
        id: "home",
        name: "Home Page",
        icon: "safari.png",
        canOpen: true,
    },
];

const blogPosts = [];

// Skills for Wallpaper and Notes App
const techStack = [
    {
        category: "Programming",
        items: ["React", "Node.js", "Express", "MongoDB", "Python", "Java", "C"],
    },
    {
        category: "Marketing",
        items: ["Digital Marketing", "SEO Ads"],
    },
];

// Flattened skills for the wallpaper
const allSkills = [
    "React", "Node.js", "Express", "MongoDB", "Python", "Java", "C", "Digital Marketing", "SEO Ads"
];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/aryan-nda", // Placeholder based on name
    },
    {
        id: 2,
        text: "Mail",
        icon: "/icons/gmail.svg", // Assuming existence or need to add
        bg: "#ea4335",
        link: "mailto:aryan.nda.2163@gmail.com",
    },
    {
        id: 3,
        text: "Phone",
        icon: "/icons/phone.svg", // Assuming existence
        bg: "#4bcb63",
        link: "tel:8510882886",
    },
];

const photosLinks = [];
const gallery = [];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    allSkills,
    socials,
    photosLinks,
    gallery,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Projects",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Skill Shastra",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[5vh] left-5",
            children: [
                {
                    id: 1,
                    name: "Project Details.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Skill Shastra is a comprehensive educational platform.",
                        "Features include course management, student tracking, and interactive learning modules.",
                    ],
                },
                {
                    id: 2,
                    name: "Github",
                    icon: "/images/github.png", // Need to ensure this icon exists or use generic
                    kind: "file",
                    fileType: "url",
                    href: "https://github.com",
                    position: "top-10 right-20",
                },
                {
                    id: 3,
                    name: "Preview",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://google.com", // Placeholder
                    position: "top-32 right-20",
                },
            ],
        },
        // Placeholders 3-4 more
        {
            id: 2,
            name: "Project Alpha",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-40",
            windowPosition: "top-[10vh] left-10",
            children: [],
        },
        {
            id: 3,
            name: "Project Beta",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            children: [],
        },
        {
            id: 4,
            name: "Project Gamma",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-40 left-5",
            children: [],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About Me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "about.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-5 left-5",
            subtitle: "About Aryan",
            description: [
                "I am a passionate developer skilled in MERN stack, Python, Java, and C.",
                "I also have expertise in Digital Marketing and SEO Ads.",
                "Contact me at: aryan.nda.2163@gmail.com",
                "Phone: 8510882886"
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };