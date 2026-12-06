// Site identity and the profile data search engines read: the <head> tags in
// pages/index.js, the JSON-LD graph below, and components/SeoContent.js.
//
// Moving to a custom domain: change SITE_URL here, the two static files
// public/robots.txt and public/sitemap.xml, and add public/CNAME.
// __tests__/seo.test.js fails if the static files disagree with SITE_URL.
//
// The profile text is copied from AboutApp, TaskManagerApp and ProjectsApp.
// Those apps keep their own copies, so update both when the facts change.

export const SITE_URL = 'https://pragyand.github.io';
export const SITE_NAME = 'PDOS';

const NAME = 'Pragyan Das';
const ROLE = 'Software Engineer';

export const SITE_TITLE = `${NAME} | ${SITE_NAME}`;
export const SOCIAL_TITLE = `${NAME} — ${ROLE}`;
export const SITE_DESCRIPTION =
    'Pragyan Das is a software engineer and UW-Madison graduate. Explore projects, experience and resume in PDOS, an interactive desktop OS portfolio.';

export const PROFILE = {
    name: NAME,
    role: ROLE,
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
    links: {
        github: 'https://github.com/PragyanD',
        linkedin: 'https://www.linkedin.com/in/daspragyan',
        resume: '/Pragyans_Resume.pdf',
        email: 'pragyan0506@gmail.com',
    },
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
        },
    ],
    projects: [
        {
            name: 'Scene Recognition AI',
            stack: ['PyTorch', 'Python', 'Deep Learning'],
            description:
                'CNN-based scene classifier achieving 93% accuracy on MiniPlaces dataset. Optimized via hyperparameter tuning, data augmentation, batch normalization, and learning rate scheduling.',
            github: 'https://github.com/PragyanD/scene-recognition',
        },
        {
            name: 'Proton — Discord Bot',
            stack: ['Node.js', 'JavaScript', 'FFmpeg', 'YTDL'],
            description:
                'Multipurpose Discord bot for server admin, music playback, and user verification. Streams audio from YouTube via YTDL + FFmpeg for real-time audio processing.',
            github: null,
        },
        {
            name: 'BISS Encryption (TSDuck)',
            stack: ['C', 'Bouncy Castle', 'DVB/ETSI', 'TSDuck'],
            description:
                'Developed a proprietary patch for DTV Innovations which added support for BISS-1/E/CA encryption for real-time video scrambling.',
            github: null,
        },
        {
            name: 'Apache AGE Contributions',
            stack: ['C', 'PostgreSQL', 'Go', 'Python'],
            description:
                'Contributed to Apache AGE graph database extension for PostgreSQL. Implemented Cypher query parsing, graph traversal, and mitigated SQL injection vulnerabilities.',
            github: null,
        },
        {
            name: 'Portfolio — This Website',
            stack: ['Next.js', 'React', 'Tailwind CSS'],
            description:
                'Interactive portfolio styled as a desktop OS, complete with a boot sequence, windowed apps, and a dark theme. Built with Next.js and deployed via GitHub Pages.',
            github: 'https://github.com/PragyanD/PragyanD.github.io',
        },
        {
            name: 'FlappyAI',
            stack: ['JavaScript', 'NEAT', 'HTML Canvas'],
            description:
                'NEAT algorithm that evolves a neural network to play Flappy Bird optimally. Goes from zero to perfect play in ~20 generations.',
            github: 'https://github.com/PragyanD/FlappyAI',
        },
        {
            name: 'Pordle',
            stack: ['HTML', 'CSS', 'JavaScript'],
            description:
                'A faithful Wordle clone built with vanilla HTML/CSS/JS. Features daily words, color-coded feedback, and on-screen keyboard.',
            github: 'https://github.com/PragyanD/Pordle',
        },
    ],
    education: {
        school: 'UW-Madison',
        schoolFullName: 'University of Wisconsin–Madison',
        schoolUrl: 'https://www.wisc.edu',
        degree: 'B.S. Computer Science',
        location: 'Madison, WI',
        duration: 'Aug 2019 – Dec 2022',
    },
    certifications: [
        { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: '2024' },
    ],
    skills: [
        { category: 'Languages', items: ['Python', 'C', 'C++', 'JavaScript', 'Java', 'SQL', 'Bash'] },
        { category: 'Frameworks', items: ['React.js', 'Node.js', 'Flask', 'PyTorch', 'TensorFlow'] },
        { category: 'Tools', items: ['Git', 'Linux', 'Docker', 'AWS', 'FFmpeg'] },
        { category: 'Competencies', items: ['System Design', 'Distributed Systems', 'API Dev', 'CI/CD', 'ML'] },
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
