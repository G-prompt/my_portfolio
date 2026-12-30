import { useState } from 'react';
import type React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

type Project = {
    title: string;
    subtitle: string;
    description: string;
    tools: string;
    category: string;
    live: boolean;
    image: string;
    url: string;
    repository?: string;
    relatedRepositories?: { label: string; url: string }[];
    status?: string;
    forked?: boolean;
};

const projects: Project[] = [
    {
        title: 'Vuyar',
        subtitle: 'AI academic companion',
        description: 'Designed an intelligent study assistant that delivers research resources, learning tools, and academic guidance for students.',
        tools: 'React · AI UX · Education design',
        category: 'Education',
        live: true,
        image: 'vuyar.png',
        url: 'https://vuyar-mvp.vercel.app'
    },
    {
        title: 'Excel In School',
        subtitle: 'Academic growth platform',
        description: 'Delivered a live education platform that helps students access curriculum updates, study resources, and tutoring support.',
        tools: 'React · Responsive design · Content management',
        category: 'Education',
        live: true,
        image: 'excel-in-school.png',
        url: 'https://excelinschool.com'
    },
    {
        title: 'Virally',
        subtitle: 'AI content studio for creators',
        description: 'Built an AI-powered content studio that generates platform-ready ideas, hooks, short-form video scripts, captions, and hashtags for creators across TikTok, Instagram, YouTube, Facebook, and Snapchat.',
        tools: 'React · AI content workflows · SaaS UX',
        category: 'Social',
        live: true,
        image: 'virally.png',
        url: 'https://virally-orpin.vercel.app'
    },
    {
        title: 'Sentrix',
        subtitle: 'AI fraud detection',
        description: 'An AI fraud-monitoring concept for financial workflows; the public link currently opens the sign-in screen.',
        tools: 'React · AI · Fintech design',
        category: 'Fintech',
        live: true,
        image: 'sentrix.png',
        url: 'https://silvalino2-sentrix.vercel.app',
        repository: 'https://github.com/G-prompt/sentrix-backend'
    },
    {
        title: 'The Foundry',
        subtitle: 'Open-source builder community',
        description: 'Designed a community hub where people share ideas, collaborate on open projects, learn together, and discover hackathons, seminars, resources, and stories from the wider community.',
        tools: 'React · Community UX · Events and content systems',
        category: 'Community',
        live: true,
        image: 'the-foundry.png',
        url: 'https://the-foundry-kohl.vercel.app',
        repository: 'https://github.com/G-prompt/The_Foundry'
    },
    {
        title: 'CampusMart',
        subtitle: 'Student-first campus marketplace',
        description: 'Created a calm, dependable marketplace for students to buy and sell nearby essentials, from books and study materials to events, food, and technology, with trusted sellers and simple campus pickup.',
        tools: 'React · Marketplace UX · Local commerce flows',
        category: 'Commerce',
        live: true,
        image: 'campusmart.png',
        url: 'https://campusmart-sigma.vercel.app',
        repository: 'https://github.com/G-prompt/CampusMart'
    },
    {
        title: 'RSU Campus Map',
        subtitle: 'Interactive campus navigation',
        description: 'Built an interactive map for Rivers State University with campus locations, building details, route guidance, course markers, event highlights, and real-time update concepts.',
        tools: 'React · Vite · Map UX · Campus navigation',
        category: 'Education',
        live: true,
        image: 'rsu-campus-map.svg',
        url: 'https://rsu-campus-map-five.vercel.app',
        repository: 'https://github.com/G-prompt/rsu_campus_map'
    },
    {
        title: 'ORDO',
        subtitle: 'Student success ecosystem',
        description: 'Designed an AI-powered platform that connects learning, project experience, skill verification, portfolio building, opportunities, and employer connections in one student-focused ecosystem.',
        tools: 'JavaScript · React · Full-stack systems · AI workflows',
        category: 'Education',
        live: false,
        image: 'ordo.svg',
        url: 'https://github.com/G-prompt/Ordo-New',
        repository: 'https://github.com/G-prompt/Ordo-New',
        relatedRepositories: [
            { label: 'ORDO earlier repo', url: 'https://github.com/G-prompt/Ordo' }
        ]
    },
    {
        title: 'Cybersecurity Journey',
        subtitle: 'Labs, OSINT, and threat intelligence',
        description: 'Documented practical networking assignments, Packet Tracer exercises, passive OSINT investigations, threat intelligence reports, and ATT&CK research in a structured technical portfolio.',
        tools: 'Networking · Packet Tracer · OSINT · Threat intelligence',
        category: 'Security',
        live: false,
        image: 'cybersecurity-journey.svg',
        url: 'https://github.com/G-prompt/My-Cybersecurity-Journey',
        repository: 'https://github.com/G-prompt/My-Cybersecurity-Journey'
    },
    {
        title: 'Deplogram',
        subtitle: 'Legal adviser · Startup advisory',
        description: 'Supporting the startup as legal adviser, helping align product, operations, and business decisions with legal and compliance considerations.',
        tools: 'Legal advisory · Startup compliance · Risk review',
        category: 'Legal',
        live: true,
        image: 'deplogram.svg',
        url: 'https://deplogram.app'
    },
    {
        title: 'Online Complaint & Incident Reporting',
        subtitle: 'Role-based reporting API',
        description: 'Built an API for secure report submission and review, including authenticated reporter workflows, ownership checks, admin review, status history, validation, and filtered report lists.',
        tools: 'Node.js · Express 5 · MongoDB · JWT · Zod',
        category: 'Backend',
        live: false,
        image: 'complaint-reporting.svg',
        url: 'https://github.com/G-prompt/backend-tutorial-/tree/main/online-complaint-reporting',
        repository: 'https://github.com/G-prompt/backend-tutorial-/tree/main/online-complaint-reporting'
    },
    {
        title: 'Authentication API',
        subtitle: 'Signup and login service',
        description: 'Implemented a focused authentication backend with signup and login endpoints, password hashing, PostgreSQL persistence, and signed JWT sessions.',
        tools: 'Node.js · Express · PostgreSQL · bcrypt · JWT',
        category: 'Backend',
        live: false,
        image: 'authentication-api.svg',
        url: 'https://github.com/G-prompt/backend-tutorial-',
        repository: 'https://github.com/G-prompt/backend-tutorial-'
    },
    {
        title: 'Student Record API',
        subtitle: 'Student data CRUD service',
        description: 'Created REST endpoints to add student records, list and retrieve students, update details, and remove records.',
        tools: 'Node.js · Express · REST API',
        category: 'Backend',
        live: false,
        image: 'student-record-api.svg',
        url: 'https://github.com/G-prompt/student-record-api/tree/main/student-record-api',
        repository: 'https://github.com/G-prompt/student-record-api/tree/main/student-record-api'
    },
    {
        title: 'To-do REST API',
        subtitle: 'Three CRUD API implementations',
        description: 'Explored task management through three small Express API implementations, covering task creation, listing, updates, completion filtering, validation, and deletion.',
        tools: 'Node.js · Express · REST · CRUD',
        category: 'Backend',
        live: false,
        image: 'todo-api.svg',
        url: 'https://github.com/G-prompt/student-record-api/tree/main/todo-api-simple',
        repository: 'https://github.com/G-prompt/student-record-api/tree/main/todo-api-simple',
        relatedRepositories: [
            { label: 'BeTechified · Assignment 1', url: 'https://github.com/G-prompt/BeTechified-Assgn-1' },
            { label: 'BeTechified · Week 4', url: 'https://github.com/G-prompt/BeTechified-Assign-Week4' }
        ]
    },
    {
        title: 'Python at Work',
        subtitle: 'Beginner Python course and workbook',
        description: 'Created runnable teaching sessions and course materials covering Python fundamentals, collections, CSV processing, testing, and a practical order-summary capstone.',
        tools: 'Python · CSV · Testing · Technical education',
        category: 'Learning',
        live: false,
        image: 'python-at-work.svg',
        url: 'https://github.com/G-prompt/Python-Tutorial',
        repository: 'https://github.com/G-prompt/Python-Tutorial'
    },
    {
        title: 'Android 8x8 Block Game AI Bot',
        subtitle: 'Computer-vision automation prototype',
        description: 'An in-progress exploration of reading an Android puzzle board over ADB and planning block placements. The public repository currently documents the design and setup; core gameplay automation is still under development.',
        tools: 'Python · ADB · OpenCV · Heuristic search',
        category: 'AI',
        live: false,
        image: 'block-game-bot.svg',
        url: 'https://github.com/G-prompt/Playoff-game-bot',
        repository: 'https://github.com/G-prompt/Playoff-game-bot',
        status: 'In progress'
    },
    {
        title: 'My First HTML Site',
        subtitle: 'Early web development project',
        description: 'A small introductory HTML project from the beginning of the web development journey, kept here as part of the complete project archive.',
        tools: 'HTML · Web fundamentals',
        category: 'Learning',
        live: false,
        image: 'first-html-site.svg',
        url: 'https://github.com/G-prompt/My_first_repo',
        repository: 'https://github.com/G-prompt/My_first_repo'
    },
    {
        title: 'Vercel Project Transfer',
        subtitle: 'Hosted fork · project and domain migration',
        description: 'A hosted fork of learnwithjacksun/vercel-transfer, a utility for moving Vercel projects or domains between teams. The original project credits Gift Jacksun; the tool handles Vercel access tokens, so review its source and use care.',
        tools: 'React · TypeScript · Express · Vercel API',
        category: 'Tools',
        live: true,
        image: 'vercel-project-transfer.png',
        url: 'https://vercel-transfer-gift.vercel.app',
        repository: 'https://github.com/G-prompt/vercel_team',
        status: 'Forked repository',
        forked: true
    },
];

const filters = ['All', 'Live', 'Products', 'Backend', 'AI & Security', 'Learning', 'Forked'];
const productCategories = new Set(['Education', 'Fintech', 'Social', 'Community', 'Commerce', 'Legal', 'Product']);
const featuredOrder = ['CampusMart', 'Vuyar', 'Virally', 'RSU Campus Map', 'The Foundry', 'Excel In School', 'Sentrix', 'Deplogram', 'Vercel Project Transfer'];

const matchesFilter = (project: Project, filter: string) => {
    switch (filter) {
        case 'Live':
            return project.live;
        case 'Products':
            return productCategories.has(project.category);
        case 'Backend':
            return project.category === 'Backend';
        case 'AI & Security':
            return project.category === 'AI' || project.category === 'Security';
        case 'Learning':
            return project.category === 'Learning';
        case 'Forked':
            return project.forked === true;
        default:
            return true;
    }
};

const ProjectPreview: React.FC<{ title: string; url: string; live: boolean; image: string }> = ({ title, url, live, image }) => {
    const [failed, setFailed] = useState(false);

    if (failed) {
        return (
            <div className="project-preview project-preview-placeholder" role="img" aria-label={`${title} preview unavailable`}>
                <span>Preview unavailable</span>
                <strong>{title}</strong>
            </div>
        );
    }

    return (
        <a
            className="project-preview"
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={live ? `Open ${title} live site` : `View ${title} repository`}
        >
            <img
                src={`/project-previews/${image}`}
                alt={`${title} project preview`}
                loading="lazy"
                onError={() => setFailed(true)}
            />
        </a>
    );
};

const Projects: React.FC = () => {
    const [filter, setFilter] = useState('All');

    const liveProjects = projects
        .filter(project => project.live)
        .sort((a, b) => featuredOrder.indexOf(a.title) - featuredOrder.indexOf(b.title));
    const otherProjects = projects.filter(project => !project.live);
    const filteredProjects = projects.filter(project => matchesFilter(project, filter));

    const renderProjects = (items: Project[]) => (
        <div className="projects-grid">
            <AnimatePresence initial={false}>
                {items.map((project, index) => (
                    <motion.article
                        key={project.title}
                        className="project-card"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ delay: index * 0.035, duration: 0.35 }}
                    >
                        <ProjectPreview title={project.title} url={project.url} live={project.live} image={project.image} />
                        <div className="project-card-content">
                            <div className="project-meta">
                                <span className="project-tag">{project.category}</span>
                                <span className={`project-status ${project.live ? 'is-live' : ''}`}>
                                    {project.live ? (project.forked ? 'Live · Fork' : 'Live site') : project.status ?? 'Source available'}
                                </span>
                            </div>
                            <h3>{project.title}</h3>
                            <p className="project-subtitle">{project.subtitle}</p>
                            <p className="project-description">{project.description}</p>
                            <p className="project-tools">{project.tools}</p>
                            <div className="project-actions">
                                {project.live ? (
                                    <a href={project.url} target="_blank" rel="noreferrer" className="project-action project-action-primary">
                                        Visit site <span aria-hidden="true">↗</span>
                                    </a>
                                ) : (
                                    <a href={project.repository ?? project.url} target="_blank" rel="noreferrer" className="project-action">
                                        Source code <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                                {project.live && project.repository && (
                                    <a href={project.repository} target="_blank" rel="noreferrer" className="project-action">
                                        Repository <span aria-hidden="true">↗</span>
                                    </a>
                                )}
                                {project.relatedRepositories?.map(repository => (
                                    <a key={repository.url} href={repository.url} target="_blank" rel="noreferrer" className="project-action">
                                        {repository.label} <span aria-hidden="true">↗</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.article>
                ))}
            </AnimatePresence>
        </div>
    );

    return (
        <motion.div
            className="projects"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <header className="projects-header">
                <div className="projects-heading-copy">
                    <p className="projects-eyebrow">Selected work · Product · Engineering</p>
                    <h1 id="projects-title">Projects<span>.</span></h1>
                    <p className="projects-intro">
                        A collection of shipped products, practical systems, and experiments — organized so you can explore what matters to you.
                    </p>
                </div>
                <div className="project-stats" aria-label="Portfolio project summary">
                    <div><strong>{projects.length}</strong><span>Projects</span></div>
                    <div><strong>{projects.filter(project => project.live).length}</strong><span>Live sites</span></div>
                </div>
            </header>

            <div className="projects-toolbar">
                <div className="filters" role="group" aria-label="Filter projects">
                    {filters.map(option => (
                        <button
                            key={option}
                            type="button"
                            className={filter === option ? 'active' : ''}
                            aria-pressed={filter === option}
                            onClick={() => setFilter(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>
                <p className="projects-count" aria-live="polite">
                    {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                </p>
            </div>

            {filter === 'All' ? (
                <>
                    <section className="projects-section" aria-labelledby="live-work-title">
                        <div className="projects-section-heading">
                            <div>
                                <p className="projects-section-kicker">01 / Selected work</p>
                                <h2 id="live-work-title">Live projects</h2>
                            </div>
                            <span>{liveProjects.length} projects</span>
                        </div>
                        {renderProjects(liveProjects)}
                    </section>
                    <section className="projects-section archive-section" aria-labelledby="archive-title">
                        <div className="projects-section-heading">
                            <div>
                                <p className="projects-section-kicker">02 / The wider archive</p>
                                <h2 id="archive-title">More projects</h2>
                            </div>
                            <span>{otherProjects.length} projects</span>
                        </div>
                        {renderProjects(otherProjects)}
                    </section>
                </>
            ) : (
                <section className="projects-section" aria-label={`${filter} projects`}>
                    {renderProjects(filteredProjects)}
                </section>
            )}
        </motion.div>
    );
};

export default Projects;