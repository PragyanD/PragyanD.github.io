// Site identity and the one copy of the profile. Everything that shows who
// Pragyan is reads PROFILE from here: the <head> tags in pages/index.js, the
// JSON-LD graph below, components/SeoContent.js, the About, Projects and Task
// Manager apps, and the phone layout (components/MobileLayout.js).
// __tests__/profile-data.test.js fails if one of those views types a fact in.
//
// Moving to a custom domain: change SITE_URL here, the two static files
// public/robots.txt and public/sitemap.xml, and add public/CNAME.
// __tests__/seo.test.js fails if the static files disagree with SITE_URL.

export const SITE_URL = 'https://pragyand.github.io';
export const SITE_NAME = 'PDOS';

const NAME = 'Pragyan Das';
const ROLE = 'Software Engineer';
const GITHUB = 'https://github.com/PragyanD';

// "https://www.linkedin.com/in/x" -> "linkedin.com/in/x", for links shown as text.
export const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '');

export const SITE_TITLE = `${NAME} | ${SITE_NAME}`;
export const SOCIAL_TITLE = `${NAME} — ${ROLE}`;
export const SITE_DESCRIPTION =
    'Pragyan Das is a software engineer and UW-Madison graduate. Explore projects, experience and resume in PDOS, an interactive desktop OS portfolio.';

export const PROFILE = {
    name: NAME,
    role: ROLE,
    location: 'Bengaluru, India',
    // The green status pill. Task Manager shows `mode` on its own.
    availability: { label: 'Open to opportunities', mode: 'Remote or Hybrid' },
    image: '/profilePic.jpg',
    bio:
        "I'm a software engineer drawn to systems where the margin for error is genuinely small. " +
        'I graduated from UW-Madison and have shipped production code across broadcast infrastructure, ' +
        'distributed ML platforms, and graph databases. Most recently, my time has been spent in ' +
        'broadcast, working on everything from encryption to low-latency video pipelines, where a ' +
        'dropped frame or a bad decrypt is a real problem, not a hypothetical one. I led the ' +
        "encryption module design for DTV's BISS implementation, driving architecture decisions " +
        'and coordinating with QA to cut the verification cycle significantly. Before that, I ' +
        "defined the ML pipeline architecture for Synkriom's candidate matching system, owning " +
        'the end-to-end design from data ingestion through model serving. I work best on teams ' +
        "that take the craft seriously, and I'm currently looking for my next chance to build " +
        'something that matters.',
    // The phone layout's About paragraph.
    bioShort:
        'Software engineer drawn to systems where the margin for error is genuinely small. ' +
        'UW-Madison graduate with production experience across broadcast infrastructure, ' +
        'distributed ML platforms, and graph databases. Led the encryption module design ' +
        "for DTV's BISS implementation and defined the ML pipeline architecture for " +
        "Synkriom's candidate matching system. Currently looking for the next chance " +
        'to build something that matters.',
    links: {
        github: GITHUB,
        linkedin: 'https://www.linkedin.com/in/daspragyan',
        resume: '/Pragyans_Resume.pdf',
        email: 'pragyan0506@gmail.com',
    },
    // color, logo, cpu, memory and status are what Task Manager draws for each row.
    experience: [
        {
            company: 'DTV Innovations',
            title: 'Software Engineer',
            location: 'Elgin, IL',
            duration: 'Apr 2024 – Jun 2025',
            highlights: [
                'Low-latency video encoding pipeline (VAAPI, FFmpeg, Intel Quick Sync) — sub-100ms broadcast streaming',
                'BISS encryption support (BISS-1/E/CA) via Bouncy Castle & TSDuck — patches merged upstream',
                'Real-time DASH playback monitor in JavaScript — 40% reduction in QA cycle time',
                'Java-C JNI interoperability layer + modular menu framework (60% less code duplication)',
            ],
            stack: ['C', 'Java', 'JavaScript', 'FFmpeg', 'JNI'],
            color: '#34c759',
            logo: 'https://www.dtvinnovations.com/images/logo.png',
            cpu: 87,
            memory: 72,
            status: 'Completed',
        },
        {
            company: 'Synkriom',
            title: 'Software Engineer',
            location: 'Piscataway, NJ',
            duration: 'Apr 2023 – Apr 2024',
            highlights: [
                'Dockerized microservices with Flask/Python — RESTful APIs with rate limiting & monitoring',
                'OpenAI Whisper + LangChain pipeline converting interview recordings to structured assessments',
                'GPT-based recruiting platform with semantic embeddings — 15% improvement in matching accuracy',
            ],
            stack: ['Python', 'Flask', 'Docker', 'LangChain', 'OpenAI'],
            color: '#0078d4',
            logo: 'https://synkriom.com/wp-content/uploads/2023/10/synk_logo.png',
            cpu: 74,
            memory: 61,
            status: 'Completed',
        },
        {
            company: 'SKAI Worldwide',
            title: 'Software Engineer Intern',
            location: 'San Francisco, CA',
            duration: 'Sep 2022 – Dec 2022',
            highlights: [
                'Contributed to Apache AGE — open-source PostgreSQL graph extension (C implementation)',
                'Implemented Cypher query parsing and graph traversal algorithms for scalable operations',
                'Mitigated SQL/Cypher injection vulnerabilities in Go and Python drivers',
            ],
            stack: ['C', 'PostgreSQL', 'Go', 'Python'],
            color: '#febc2e',
            logo: 'https://skaiworldwide.com/thumb_meta.jpeg',
            cpu: 53,
            memory: 44,
            status: 'Completed',
        },
    ],
    // highlight, color, logo/icon and details are what the Projects app draws on each card.
    projects: [
        {
            name: 'Scene Recognition AI',
            logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Tensorflow_logo.svg',
            stack: ['PyTorch', 'Python', 'Deep Learning'],
            description: 'CNN-based scene classifier achieving 93% accuracy on MiniPlaces dataset. Optimized via hyperparameter tuning, data augmentation, batch normalization, and learning rate scheduling.',
            highlight: 'Machine Learning',
            color: '#a855f7',
            github: `${GITHUB}/scene-recognition`,
            demo: null,
            details: {
                challenge: 'Scene recognition requires understanding complex spatial relationships and contextual cues across 100+ scene categories, where naive models plateau around 70% accuracy.',
                approach: 'Built a CNN pipeline with aggressive data augmentation (random crops, flips, color jitter), batch normalization for training stability, and cosine annealing learning rate scheduling to escape local minima.',
                impact: 'Achieved 93% top-5 accuracy on the MiniPlaces benchmark, significantly outperforming the baseline model through systematic hyperparameter optimization.',
            },
        },
        {
            name: 'Proton — Discord Bot',
            logo: 'https://www.pngall.com/wp-content/uploads/15/Atom-PNG-Photos.png',
            stack: ['Node.js', 'JavaScript', 'FFmpeg', 'YTDL'],
            description: 'Multipurpose Discord bot for server admin, music playback, and user verification. Streams audio from YouTube via YTDL + FFmpeg for real-time audio processing.',
            highlight: 'Distributed Systems',
            color: '#38bdf8',
            github: null,
            demo: null,
            details: {
                challenge: 'Discord servers needed a single bot to handle moderation, music streaming, and member verification without relying on multiple third-party bots with conflicting permissions.',
                approach: 'Designed an event-driven Node.js architecture with FFmpeg audio pipelines for low-latency YouTube streaming and a role-based verification system for new member onboarding.',
                impact: 'Deployed across multiple servers, consolidating 3+ separate bots into one reliable service with real-time audio processing and automated server management.',
            },
        },
        {
            name: 'BISS Encryption (TSDuck)',
            logo: 'https://avatars.githubusercontent.com/u/29593658?s=200&v=4',
            stack: ['C', 'Bouncy Castle', 'DVB/ETSI', 'TSDuck'],
            description: 'Developed a proprietary patch for DTV Innovations which added support for BISS-1/E/CA encryption for real-time video scrambling.',
            highlight: 'Multimedia Encryption',
            color: '#34c759',
            github: null,
            demo: null,
            details: {
                challenge: 'DTV Innovations required BISS encryption support for live broadcast transport streams, a capability not natively available in the open-source TSDuck toolkit.',
                approach: "Implemented BISS-1, BISS-E, and BISS-CA encryption modes in C, integrating with TSDuck's plugin architecture and conforming to DVB/ETSI standards for real-time transport stream scrambling.",
                impact: 'Delivered a production-grade encryption patch adopted by DTV Innovations for their commercial broadcast infrastructure, enabling compliant real-time video scrambling.',
            },
        },
        {
            name: 'Apache AGE Contributions',
            logo: 'https://news.apache.org/wp-content/uploads/2024/04/age_highres.png',
            stack: ['C', 'PostgreSQL', 'Go', 'Python'],
            description: 'Contributed to Apache AGE graph database extension for PostgreSQL. Implemented Cypher query parsing, graph traversal, and mitigated SQL injection vulnerabilities.',
            highlight: 'Graph Databases',
            color: '#0078d4',
            github: null,
            demo: null,
            details: {
                challenge: 'Apache AGE needed expanded Cypher query support and had unresolved SQL injection vectors in its query translation layer between Cypher and PostgreSQL.',
                approach: 'Implemented new Cypher parsing functions in C, added graph traversal operators, and audited the query translation pipeline to identify and patch injection vulnerabilities.',
                impact: 'Merged contributions to an Apache Foundation project used by thousands of developers, hardening security and extending query language coverage for the graph database extension.',
            },
        },
        {
            name: 'Portfolio — This Website',
            logo: '/favicon.png',
            stack: ['Next.js', 'React', 'Tailwind CSS'],
            description: 'Interactive portfolio styled as a desktop OS, complete with a boot sequence, windowed apps, and a dark theme. Built with Next.js and deployed via GitHub Pages.',
            highlight: 'Web Development',
            color: '#38bdf8',
            github: `${GITHUB}/PragyanD.github.io`,
            demo: SITE_URL,
            details: {
                challenge: 'Traditional portfolio sites feel static and forgettable. The goal was to create an immersive, memorable experience that showcases both design sensibility and engineering skill.',
                approach: 'Built a full desktop OS simulation with draggable/resizable windows, a taskbar, spotlight search, boot sequence, and multiple windowed apps — all in Next.js with Tailwind CSS.',
                impact: 'A fully interactive portfolio OS that stands out from conventional sites, featuring real window management, theme switching, and a polished user experience deployed via GitHub Pages.',
            },
        },
        {
            name: 'FlappyAI',
            logo: null,
            icon: '\uD83D\uDC26',
            stack: ['JavaScript', 'NEAT', 'HTML Canvas'],
            description: 'NEAT algorithm that evolves a neural network to play Flappy Bird optimally. Goes from zero to perfect play in ~20 generations.',
            highlight: 'Neuroevolution',
            color: '#a855f7',
            github: `${GITHUB}/FlappyAI`,
            demo: null,
            details: {
                challenge: 'Training a neural network to play Flappy Bird without any labeled data or reward shaping — relying purely on evolutionary strategies to discover optimal play.',
                approach: 'Implemented the NEAT (NeuroEvolution of Augmenting Topologies) algorithm in JavaScript, evolving both network weights and topology through speciation and crossover.',
                impact: 'Agents evolve from random flailing to perfect, indefinite play in approximately 20 generations, demonstrating the power of evolutionary approaches over traditional RL for simple control tasks.',
            },
        },
        {
            name: 'Pordle',
            logo: null,
            icon: '\uD83D\uDFE9',
            stack: ['HTML', 'CSS', 'JavaScript'],
            description: 'A faithful Wordle clone built with vanilla HTML/CSS/JS. Features daily words, color-coded feedback, and on-screen keyboard.',
            highlight: 'Web Game',
            color: '#0078d4',
            github: `${GITHUB}/Pordle`,
            demo: `${SITE_URL}/Pordle/`,
            details: {
                challenge: 'Recreating the addictive Wordle gameplay loop with no frameworks — just vanilla web technologies — while keeping the daily word sync and keyboard interaction faithful to the original.',
                approach: 'Built with pure HTML/CSS/JS using a deterministic daily word algorithm, CSS grid for the letter board, and event listeners for both physical and on-screen keyboard input.',
                impact: 'A lightweight, framework-free web game with daily word rotation and full keyboard support, playable instantly at a static URL with zero load time.',
            },
        },
        {
            name: 'MNIST Classifier',
            logo: 'https://www.vectorlogo.zone/logos/pytorch/pytorch-icon.svg',
            stack: ['Python', 'PyTorch', 'CNN'],
            description: 'CNN trained on handwritten digit recognition achieving high accuracy on the MNIST benchmark dataset.',
            highlight: 'Machine Learning',
            color: '#a855f7',
            github: `${GITHUB}/MNIST-Classifier`,
            demo: null,
            details: {
                challenge: 'Building a robust digit classifier that generalizes well across varied handwriting styles in the MNIST benchmark while keeping the architecture efficient.',
                approach: 'Designed a convolutional neural network with dropout regularization and optimized the training loop with learning rate scheduling in PyTorch.',
                impact: 'Achieved high classification accuracy on the MNIST test set, serving as a foundational deep learning project demonstrating CNN architecture design and training best practices.',
            },
        },
        {
            name: 'HealthSage',
            logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/flutter/flutter-original.svg',
            stack: ['Flutter', 'Dart'],
            description: 'Cross-platform wellness tracking app built with Flutter. Tracks health metrics and provides personalized insights.',
            highlight: 'Mobile App',
            color: '#38bdf8',
            github: `${GITHUB}/HealthSage`,
            demo: null,
            details: {
                challenge: 'Health tracking apps often require separate iOS and Android codebases, leading to inconsistent experiences and doubled development effort.',
                approach: 'Built a unified cross-platform app with Flutter, using Dart for shared business logic and Flutter widgets for a consistent, native-feeling UI across both platforms.',
                impact: 'A single codebase delivering a polished wellness tracking experience on both iOS and Android, with personalized health insights and metric visualization.',
            },
        },
    ],
    education: {
        school: 'UW-Madison',
        schoolFullName: 'University of Wisconsin–Madison',
        schoolUrl: 'https://www.wisc.edu',
        degree: 'B.S. Computer Science',
        location: 'Madison, WI',
        duration: 'Aug 2019 – Dec 2022',
        color: '#c5050c',
        logo: 'https://brand.wisc.edu/content/uploads/2023/09/crest-only-logo-print-color.png',
        cpu: 50,
        memory: 100,
        status: 'Completed',
        courses: [
            'CS 354: Machine Organization and Programming',
            'CS 506: Software Engineering',
            'CS 537: Introduction to Operating Systems',
            'CS 540: Introduction to Artificial Intelligence',
            'CS 577: Introduction to Algorithms',
            'CS 642: Introduction to Information Security',
            'PHILOS 551: Philosophy of the Mind',
        ],
    },
    certifications: [
        { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024' },
    ],
    // color is the phone layout's tint for the group; the About app leaves groups uncolored.
    skills: [
        { category: 'Languages', color: '#0078d4', items: ['Python', 'C', 'C++', 'JavaScript', 'Java', 'SQL', 'Bash'] },
        { category: 'Frameworks', color: '#34c759', items: ['React.js', 'Node.js', 'Flask', 'PyTorch', 'TensorFlow'] },
        { category: 'Tools', color: '#febc2e', items: ['Git', 'Linux', 'Docker', 'AWS', 'FFmpeg'] },
        { category: 'Competencies', color: '#a855f7', items: ['System Design', 'Distributed Systems', 'API Dev', 'CI/CD', 'ML'] },
    ],
};

// One schema.org graph: this site, this page as a profile page, and the person it is about.
export function buildJsonLd() {
    const home = `${SITE_URL}/`;
    const websiteId = `${home}#website`;
    const personId = `${home}#person`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': websiteId,
                url: home,
                name: SITE_NAME,
                alternateName: PROFILE.name,
                inLanguage: 'en',
                publisher: { '@id': personId },
            },
            {
                '@type': 'ProfilePage',
                '@id': `${home}#profilepage`,
                url: home,
                name: SITE_TITLE,
                description: SITE_DESCRIPTION,
                inLanguage: 'en',
                isPartOf: { '@id': websiteId },
                mainEntity: { '@id': personId },
            },
            {
                '@type': 'Person',
                '@id': personId,
                name: PROFILE.name,
                url: home,
                image: `${SITE_URL}${PROFILE.image}`,
                jobTitle: PROFILE.role,
                description: SITE_DESCRIPTION,
                alumniOf: {
                    '@type': 'CollegeOrUniversity',
                    name: PROFILE.education.schoolFullName,
                    url: PROFILE.education.schoolUrl,
                },
                knowsAbout: PROFILE.skills.flatMap((group) => group.items),
                sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
            },
        ],
    };
}
