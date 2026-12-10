import fs from 'fs';
import path from 'path';
import { render } from '@testing-library/react';
import { PROFILE, displayUrl } from '../lib/site';
import AboutApp from '../components/apps/AboutApp';
import ProjectsApp from '../components/apps/ProjectsApp';
import TaskManagerApp from '../components/apps/TaskManagerApp';
import MobileLayout from '../components/MobileLayout';

// The views that show the profile. Each reads lib/site.js; none keeps its own copy.
const VIEWS = [
    'components/apps/AboutApp.js',
    'components/apps/ProjectsApp.js',
    'components/apps/TaskManagerApp.js',
    'components/MobileLayout.js',
];

const readSource = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const hrefsOf = (container) => Array.from(container.querySelectorAll('a')).map((a) => a.getAttribute('href'));

describe('PROFILE', () => {
    test('carries everything the Projects app draws', () => {
        expect(PROFILE.projects).toHaveLength(9);
        PROFILE.projects.forEach((project) => {
            expect(project.name).toBeTruthy();
            expect(project.description).toBeTruthy();
            expect(project.highlight).toBeTruthy();
            expect(project.color).toMatch(/^#[0-9a-f]{6}$/);
            expect(project.stack.length).toBeGreaterThan(0);
            expect(project.logo || project.icon).toBeTruthy();
            ['challenge', 'approach', 'impact'].forEach((part) => expect(project.details[part]).toBeTruthy());
        });
    });

    test('carries everything Task Manager draws', () => {
        [...PROFILE.experience, PROFILE.education].forEach((row) => {
            expect(row.color).toMatch(/^#[0-9a-f]{6}$/);
            expect(row.logo).toMatch(/^https:\/\//);
            expect(typeof row.cpu).toBe('number');
            expect(typeof row.memory).toBe('number');
            expect(row.status).toBeTruthy();
        });
        PROFILE.experience.forEach((job) => expect(job.stack.length).toBeGreaterThan(0));
        expect(PROFILE.education.courses.length).toBeGreaterThan(0);
    });

    test('has a location, both bios and an availability line', () => {
        expect(PROFILE.location).toBe('Bengaluru, India');
        expect(PROFILE.bioShort.length).toBeGreaterThan(0);
        expect(PROFILE.bioShort.length).toBeLessThan(PROFILE.bio.length);
        expect(PROFILE.availability.label).toBeTruthy();
        expect(PROFILE.availability.mode).toBeTruthy();
    });

    test('displayUrl drops the scheme and www', () => {
        expect(displayUrl(PROFILE.links.github)).toBe('github.com/PragyanD');
        expect(displayUrl(PROFILE.links.linkedin)).toBe('linkedin.com/in/daspragyan');
    });
});

// A fact typed into a view is a second copy that drifts. This fails when one comes back.
describe('views keep no copy of the profile', () => {
    const facts = [
        PROFILE.name,
        PROFILE.role,
        PROFILE.location,
        PROFILE.links.email,
        PROFILE.links.resume,
        'github.com/PragyanD',
        'linkedin.com/in/',
        'margin for error',
        PROFILE.education.school,
        PROFILE.education.degree,
        ...PROFILE.experience.flatMap((job) => [job.company, job.duration]),
        ...PROFILE.projects.map((project) => project.name),
        ...PROFILE.certifications.map((cert) => cert.name),
    ].filter(Boolean);

    test.each(VIEWS)('%s', (file) => {
        const source = readSource(file);
        expect(facts.length).toBeGreaterThan(20);
        expect(facts.filter((fact) => source.includes(fact))).toEqual([]);
    });
});

describe('About app', () => {
    test('shows the name, location, full bio, skills and certification', () => {
        const { container } = render(<AboutApp />);
        const text = container.textContent;
        expect(container.querySelector('h1').textContent).toBe(PROFILE.name);
        [PROFILE.role, PROFILE.location, PROFILE.bio, PROFILE.availability.label].forEach((fact) => {
            expect(text).toContain(fact);
        });
        PROFILE.skills.forEach((group) => {
            expect(text).toContain(group.category);
            group.items.forEach((item) => expect(text).toContain(item));
        });
        PROFILE.certifications.forEach((cert) => expect(text).toContain(cert.name));
    });

    test('links to GitHub, LinkedIn and email', () => {
        const { container } = render(<AboutApp />);
        expect(hrefsOf(container)).toEqual(
            expect.arrayContaining([PROFILE.links.github, PROFILE.links.linkedin, `mailto:${PROFILE.links.email}`])
        );
    });
});

describe('Projects app', () => {
    test('draws a card for every project, with its case study', () => {
        const { container } = render(<ProjectsApp />);
        const titles = Array.from(container.querySelectorAll('h3')).map((h) => h.textContent);
        PROFILE.projects.forEach((project) => {
            expect(titles).toContain(project.name);
            expect(container.textContent).toContain(project.description);
            expect(container.textContent).toContain(project.details.impact);
        });
    });

    test('links each project to its repo and demo', () => {
        const { container } = render(<ProjectsApp />);
        const hrefs = hrefsOf(container);
        const expected = PROFILE.projects.flatMap((project) => [project.github, project.demo]).filter(Boolean);
        expect(expected.length).toBeGreaterThan(0);
        expect(hrefs).toEqual(expect.arrayContaining([...expected, PROFILE.links.github]));
    });
});

describe('Task Manager', () => {
    test('lists every role and the degree as processes', () => {
        const { container } = render(<TaskManagerApp />);
        const text = container.textContent;
        PROFILE.experience.forEach((job) => {
            [job.company, job.title, job.duration, job.location, ...job.highlights, ...job.stack].forEach((fact) => {
                expect(text).toContain(fact);
            });
        });
        [PROFILE.education.school, PROFILE.education.degree, PROFILE.education.duration].forEach((fact) => {
            expect(text).toContain(fact);
        });
        PROFILE.education.courses.forEach((course) => expect(text).toContain(course));
    });
});

describe('Phone layout', () => {
    test('shows the short bio, not the full one', () => {
        const { container } = render(<MobileLayout />);
        expect(container.textContent).toContain(PROFILE.bioShort);
        expect(container.textContent).not.toContain(PROFILE.bio);
    });

    test('shows every role, the degree, every project, skills and certification', () => {
        const { container } = render(<MobileLayout />);
        const text = container.textContent;
        expect(container.querySelector('h1').textContent).toBe(PROFILE.name);
        expect(text).toContain(PROFILE.location);
        PROFILE.experience.forEach((job) => {
            [job.company, job.title, job.duration, ...job.highlights].forEach((fact) => expect(text).toContain(fact));
        });
        [PROFILE.education.school, PROFILE.education.degree, PROFILE.education.duration].forEach((fact) => {
            expect(text).toContain(fact);
        });
        PROFILE.projects.forEach((project) => {
            expect(text).toContain(project.name);
            expect(text).toContain(project.description);
        });
        PROFILE.skills.forEach((group) => group.items.forEach((item) => expect(text).toContain(item)));
        PROFILE.certifications.forEach((cert) => expect(text).toContain(cert.name));
    });

    test('links to the resume, GitHub, LinkedIn and email', () => {
        const { container } = render(<MobileLayout />);
        expect(hrefsOf(container)).toEqual(
            expect.arrayContaining([
                PROFILE.links.resume,
                PROFILE.links.github,
                PROFILE.links.linkedin,
                `mailto:${PROFILE.links.email}`,
            ])
        );
    });
});
