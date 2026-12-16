'use strict';
(function () {

    /* ============================== INITIALIZATION ============================== */

    'use strict';

    const $ = s => document.querySelector(s);

    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

    const today = new Date();
    const page = document.body.dataset.page || 'dashboard';
    const account = JSON.parse(localStorage.getItem('openpath_current_account') || 'null');
    if (!account && page !== 'login') window.location.replace('login.html');
    const accountId = account?.id || 'guest';
    const role = account?.role || 'Student';
    const userKey = key => `openpath_user_${accountId}_${key}`;
    let calMonth = today.getMonth();
    let calYear = today.getFullYear();


    /* ============================== DEMO DATA ============================== */

    const seedOpps = [
        [1, 'Future Leaders Scholarship', 'Bright Futures Foundation', 'Scholarship', '$5,000', '2027-01-18', 'Academic', 'High School', '🏆', 'Supporting ambitious students who demonstrate leadership, community involvement, and academic dedication.', 'High school senior, 3.0+ GPA, short personal essay.'],
        [2, 'STEM Innovators Award', 'NextGen Education', 'Scholarship', '$2,500', '2027-01-22', 'STEM', 'High School', '🔬', 'An award for students passionate about science, technology, engineering, and mathematics.', 'Interest in a STEM field and a project or portfolio.'],
        [3, 'Community Impact Grant', 'Community First', 'Scholarship', '$1,500', '2027-02-05', 'Community', 'All Students', '🤝', 'Recognizing students who make a positive difference in their local communities.', 'Documented volunteer or community service experience.'],
        [4, 'Design & Creativity Scholarship', 'Creative Futures', 'Scholarship', '$3,000', '2027-02-14', 'Arts', 'College', '🎨', 'For creative students pursuing graphic design, media, visual arts, or related studies.', 'Portfolio of creative work and a short statement.'],
        [5, 'Junior Web Developer Intern', 'PixelWorks Studio', 'Internship', 'Paid', '2027-01-28', 'Technology', 'College', '💻', 'Work with a product team to develop web interfaces and learn professional development workflows.', 'Basic HTML, CSS, JavaScript and willingness to learn.'],
        [6, 'Community Outreach Volunteer', 'City Youth Network', 'Volunteer', 'Experience', '2027-02-20', 'Community', 'All Students', '🌱', 'Help organize community events, connect families to resources, and build leadership skills.', 'Interest in community service and reliable availability.'],
        [7, 'Engineering Career Internship', 'Apex Engineering', 'Internship', 'Paid', '2027-03-15', 'STEM', 'College', '⚙️', 'Explore engineering projects, collaborate with mentors, and gain hands-on workplace experience.', 'Relevant coursework or demonstrated technical interest.'],
        [8, 'Future Educators Fellowship', 'Learning Forward', 'Scholarship', '$4,000', '2027-03-01', 'Education', 'All Students', '📚', 'Encouraging future teachers and education advocates to build stronger learning communities.', 'Interest in teaching, mentoring, or educational leadership.'],
        [9, 'Marketing & Communications Intern', 'Northstar Media', 'Internship', 'Paid', '2027-02-25', 'Business', 'College', '📣', 'Build experience in content strategy, digital campaigns, and communications.', 'Strong writing skills and an interest in marketing.']
    ].map(x => ({
        id: x[0],
        title: x[1],
        org: x[2],
        type: x[3],
        amount: x[4],
        deadline: x[5],
        category: x[6],
        level: x[7],
        icon: x[8],
        desc: x[9],
        requirements: x[10]
    }));

    const seedApps = [
        {
            id: 1,
            title: 'Future Leaders Scholarship',
            org: 'Bright Futures Foundation',
            status: 'In Progress',
            deadline: '2027-01-18',
            note: 'Draft personal essay'
        },
        {
            id: 2,
            title: 'STEM Innovators Award',
            org: 'NextGen Education',
            status: 'Submitted',
            deadline: '2027-01-22',
            note: 'Application sent'
        },
        {
            id: 3,
            title: 'Community Impact Grant',
            org: 'Community First',
            status: 'Not Started',
            deadline: '2027-02-05',
            note: ''
        }
    ];

    const seedResources = [
        ['Building a Standout Resume', 'Career Preparation', 'Learn how to create a clear, effective resume that highlights your experience.', '📄', '8 min read'],
        ['Scholarship Application Guide', 'Financial Aid', 'Understand scholarship requirements and build stronger applications.', '🎓', '12 min read'],
        ['Interview Preparation Toolkit', 'Career Preparation', 'Practice common questions and prepare to make a strong first impression.', '💬', '10 min read'],
        ['College Planning Checklist', 'College Preparation', 'A practical guide to important milestones during your college search.', '📋', '6 min read'],
        ['Financial Aid Explained', 'Financial Aid', 'Learn about grants, scholarships, work-study, and financial aid basics.', '💰', '9 min read'],
        ['Finding Your Career Interests', 'Career Exploration', 'Exercises to help identify your strengths, interests, and possible career paths.', '🧭', '7 min read']
    ].map((x, i) => ({
        id: i,
        title: x[0],
        cat: x[1],
        desc: x[2],
        icon: x[3],
        time: x[4],
        url: [
            'https://www.careeronestop.org/JobSearch/Resumes/resumes.aspx',
            'https://studentaid.gov/understand-aid/types/scholarships',
            'https://www.careeronestop.org/JobSearch/Interview/interview.aspx',
            'https://bigfuture.collegeboard.org/plan-for-college',
            'https://studentaid.gov/understand-aid',
            'https://www.mynextmove.org/'
        ][i],
        content: [
            'Start with a clear contact header. Add a short summary, education, work or volunteer experience, projects, and skills. Use action verbs and measurable results where possible. Tailor the resume to each opportunity and proofread before submitting.',
            'Search by eligibility, location, field of study, and award amount. Check each sponsor’s official rules and deadline. Prepare a reusable activity list, request recommendations early, and tailor every essay to the scholarship prompt.',
            'Research the organization, practice concise examples using the situation-task-action-result format, and prepare questions for the interviewer. Test your technology or plan your route ahead of time. Send a short thank-you message afterward.',
            'Explore programs and admission requirements, compare cost and financial aid, plan application dates, request transcripts and recommendations early, and keep a checklist for each school.',
            'Understand grants, scholarships, work-study, and loans. Complete the FAFSA through the official federal website, review school aid offers carefully, and compare the total cost—not only the advertised tuition.',
            'Think about tasks you enjoy, your skills, and the work environment you prefer. Explore related careers, compare their education requirements, and try a class, project, volunteer role, or job shadow to test your interest.'
        ][i]
    }));

    const careerPaths = [
        {
            name: 'Software Developer',
            cat: 'Technology',
            icon: '💻',
            desc: 'Design and build applications, websites, and software systems.',
            skills: 'Programming, problem solving, teamwork',
            steps: 'Learn programming fundamentals → Build projects → Explore a computer science degree or certification → Build a portfolio',
            education: 'Computer science, software engineering, or related training.'
        },
        {
            name: 'Registered Nurse',
            cat: 'Healthcare',
            icon: '🩺',
            desc: 'Support patient health through clinical care and education.',
            skills: 'Communication, empathy, critical thinking',
            steps: 'Explore healthcare coursework → Complete an accredited nursing program → Meet licensing requirements → Gain clinical experience',
            education: 'Approved nursing education and licensure.'
        },
        {
            name: 'Mechanical Engineer',
            cat: 'Engineering',
            icon: '⚙️',
            desc: 'Design, test, and improve machines and mechanical systems.',
            skills: 'Mathematics, design, analytical thinking',
            steps: 'Build math and science foundations → Study engineering → Complete projects or internships → Explore professional pathways',
            education: 'Engineering degree or relevant technical pathway.'
        },
        {
            name: 'Teacher / Educator',
            cat: 'Education',
            icon: '📚',
            desc: 'Help learners build knowledge, confidence, and essential skills.',
            skills: 'Communication, patience, organization',
            steps: 'Explore education careers → Complete teacher preparation → Meet certification requirements → Gain classroom experience',
            education: 'Teacher preparation and state-specific certification.'
        },
        {
            name: 'Digital Marketing Specialist',
            cat: 'Business',
            icon: '📣',
            desc: 'Connect organizations with audiences through digital campaigns.',
            skills: 'Writing, analytics, creativity',
            steps: 'Learn marketing fundamentals → Practice with projects → Build a portfolio → Seek internships',
            education: 'Marketing, communications, business, or practical experience.'
        },
        {
            name: 'Electrician',
            cat: 'Skilled Trades',
            icon: '🔌',
            desc: 'Install, maintain, and troubleshoot electrical systems.',
            skills: 'Technical reasoning, safety, precision',
            steps: 'Explore trade programs → Find an apprenticeship → Complete supervised training → Meet local licensing requirements',
            education: 'Trade school or apprenticeship and applicable licensing.'
        }
    ];



    const careerDetails = {
        'Software Developer': {duration:'Usually 2–4 years for a degree route; portfolio-based routes vary.',pay:'Entry: $60k–$85k · Mid: $85k–$125k · Senior: $125k–$180k+',companies:'Software firms, technology departments, startups, finance, healthcare, government'},
        'Registered Nurse': {duration:'Typically 2–4 years for an ADN or BSN route, plus licensing.',pay:'Entry: $60k–$80k · Experienced: $75k–$105k · Advanced/specialized: $100k–$150k+',companies:'Hospitals, clinics, schools, public health agencies, long-term care'},
        'Mechanical Engineer': {duration:'Typically 4 years for a bachelor’s degree; additional time for advanced study or licensure.',pay:'Entry: $60k–$78k · Mid: $80k–$115k · Senior: $115k–$155k+',companies:'Manufacturers, aerospace, automotive, energy, engineering consultancies'},
        'Teacher / Educator': {duration:'Often 4 years for a bachelor’s and teacher preparation; certification varies by state.',pay:'Early career: $40k–$55k · Experienced: $55k–$80k · Leadership: $75k–$110k+',companies:'Public and private schools, districts, tutoring organizations, education nonprofits'},
        'Digital Marketing Specialist': {duration:'Often 1–4 years; degree, certificate, and portfolio routes vary.',pay:'Entry: $40k–$55k · Mid: $55k–$85k · Senior: $85k–$125k+',companies:'Marketing agencies, retailers, technology companies, nonprofits, in-house brand teams'},
        'Electrician': {duration:'Often 4–5 years through a paid apprenticeship; timelines and licensing vary by state.',pay:'Apprentice: $30k–$45k · Journeyman: $50k–$80k · Master/specialist: $75k–$110k+',companies:'Electrical contractors, construction firms, utilities, factories, facilities teams'}
    };
    careerPaths.forEach(p => Object.assign(p, careerDetails[p.name] || {}));

    careerPaths.push(
        {name:'Cybersecurity Analyst',cat:'Technology',icon:'🛡️',desc:'Protect computer systems, networks, and data from security threats.',skills:'Networking, analytical thinking, scripting, communication',steps:'Build IT foundations → Learn networking and security → Earn entry-level certifications or a degree → Gain SOC or IT experience',education:'Common routes include a bachelor’s degree in cybersecurity or IT, an associate degree plus certifications, or a structured apprenticeship.',duration:'2–4 years; some entry routes are shorter with certifications and experience.',pay:'Entry: $55k–$75k · Mid: $80k–$115k · Senior: $115k–$160k+',companies:'Technology companies, banks, hospitals, government agencies, consulting firms',categoryMatch:['Technology','STEM']},
        {name:'Data Analyst',cat:'Technology',icon:'📊',desc:'Turn data into insights that help organizations make decisions.',skills:'Statistics, spreadsheets, SQL, visualization, storytelling',steps:'Learn spreadsheets and statistics → Practice SQL and visualization → Build portfolio projects → Apply for analyst roles',education:'A bachelor’s in data science, statistics, economics, business, or a related field is common; certificates and portfolios can also help.',duration:'1–4 years depending on education route.',pay:'Entry: $50k–$70k · Mid: $70k–$100k · Senior: $100k–$140k+',companies:'Healthcare systems, retailers, finance, technology, research organizations',categoryMatch:['Technology','Business','STEM']},
        {name:'Civil Engineer',cat:'Engineering',icon:'🏗️',desc:'Plan and design infrastructure such as roads, bridges, and water systems.',skills:'Math, physics, CAD, project management, teamwork',steps:'Build math and science foundations → Earn an engineering degree → Complete internships → Pursue licensure where required',education:'Typically a bachelor’s degree in civil engineering; professional licensure may be needed for certain roles.',duration:'4 years for a bachelor’s; additional experience for licensure.',pay:'Entry: $60k–$75k · Mid: $80k–$110k · Senior: $110k–$150k+',companies:'Engineering consultancies, construction firms, public agencies, utilities',categoryMatch:['Engineering','STEM']},
        {name:'Electrical Engineer',cat:'Engineering',icon:'🔋',desc:'Design and test electrical equipment, circuits, and power systems.',skills:'Circuit design, math, physics, programming, troubleshooting',steps:'Study math and physics → Earn an electrical engineering degree → Complete lab projects and internships → Specialize',education:'Usually a bachelor’s degree in electrical engineering or a closely related field.',duration:'4 years for a bachelor’s degree.',pay:'Entry: $65k–$80k · Mid: $85k–$120k · Senior: $120k–$160k+',companies:'Energy providers, aerospace, electronics, automotive, manufacturing',categoryMatch:['Engineering','Technology','STEM']},
        {name:'Physician Assistant',cat:'Healthcare',icon:'🩻',desc:'Provide patient care, diagnose conditions, and support treatment plans with a medical team.',skills:'Patient communication, biology, critical thinking, teamwork',steps:'Complete prerequisite courses → Earn a bachelor’s degree → Complete an accredited PA program → Pass certification and obtain licensure',education:'Bachelor’s degree plus an accredited physician assistant master’s program and certification.',duration:'Usually 6–7 years after high school, including prerequisites and PA training.',pay:'Early career: $90k–$110k · Experienced: $115k–$140k · Specialized/experienced: varies by region',companies:'Hospitals, clinics, specialty practices, urgent care centers',categoryMatch:['Healthcare']},
        {name:'Graphic Designer',cat:'Arts & Design',icon:'🎨',desc:'Create visual concepts for brands, products, publications, and digital experiences.',skills:'Visual communication, typography, layout, design software',steps:'Learn design fundamentals → Build a portfolio → Study design or complete focused training → Gain client or internship experience',education:'A design degree is common but a strong portfolio and practical experience can also qualify candidates.',duration:'1–4 years depending on program and portfolio development.',pay:'Entry: $38k–$52k · Mid: $50k–$75k · Senior: $75k–$105k+',companies:'Design studios, advertising agencies, publishers, technology companies, in-house brand teams',categoryMatch:['Arts','Technology']},
        {name:'Accountant',cat:'Business',icon:'🧾',desc:'Prepare financial records, analyze budgets, and help organizations meet reporting requirements.',skills:'Attention to detail, spreadsheets, analysis, ethics',steps:'Study accounting → Earn a relevant degree or credential → Gain experience → Consider CPA requirements',education:'A bachelor’s degree in accounting or finance is common; CPA licensure requires additional state-specific requirements.',duration:'4 years for a bachelor’s; CPA qualification takes additional study and experience.',pay:'Entry: $48k–$65k · Mid: $65k–$95k · Senior: $95k–$140k+',companies:'Accounting firms, corporations, nonprofits, government, financial services',categoryMatch:['Business']},
        {name:'Automotive Technician',cat:'Skilled Trades',icon:'🚗',desc:'Inspect, diagnose, repair, and maintain cars and light trucks.',skills:'Diagnostics, mechanical reasoning, customer service, precision',steps:'Complete automotive training or apprenticeship → Gain shop experience → Earn industry certifications → Specialize',education:'Trade school, community college automotive program, or employer apprenticeship; certifications can improve advancement.',duration:'6 months–2 years of training plus on-the-job experience.',pay:'Entry: $32k–$45k · Experienced: $45k–$70k · Master/specialist: $70k–$95k+',companies:'Dealerships, independent repair shops, fleets, manufacturers',categoryMatch:['Skilled Trades']},
        {name:'Welder',cat:'Skilled Trades',icon:'🔥',desc:'Join and repair metal components using specialized welding processes.',skills:'Precision, safety, blueprint reading, hand-eye coordination',steps:'Complete safety and welding training → Practice multiple processes → Earn relevant certifications → Build field experience',education:'Trade program, technical school, or apprenticeship; employer and industry certifications may be required.',duration:'6 months–2 years of training, with ongoing skill development.',pay:'Entry: $35k–$48k · Experienced: $48k–$70k · Specialized: $70k–$100k+',companies:'Manufacturing, construction, shipbuilding, energy, fabrication shops',categoryMatch:['Skilled Trades','Engineering']},
        {name:'Paralegal',cat:'Law & Public Safety',icon:'⚖️',desc:'Support attorneys through legal research, document preparation, and case organization.',skills:'Research, writing, organization, confidentiality',steps:'Study legal studies or complete a certificate → Build research and writing skills → Gain internship experience → Seek paralegal roles',education:'Associate degree or certificate in paralegal studies is common; requirements vary by employer and state.',duration:'1–2 years for many education pathways.',pay:'Entry: $38k–$50k · Mid: $50k–$70k · Senior: $70k–$95k+',companies:'Law firms, corporate legal departments, government, nonprofits',categoryMatch:['Business','Community']}
    );

    /* ============================== STORAGE & UTILITIES ============================== */

    function load(key, fallback) {
        try {
            let x = localStorage.getItem(userKey(key));
            if (x === null && ['opps','resources'].includes(key)) x = localStorage.getItem('openpath_' + key);
            return x ? JSON.parse(x) : fallback;
        } catch {
            return fallback;
        }
    }

    let opportunities = load('opps', seedOpps).map(o => ({ ownerId: o.ownerId || 'system', ...o }));
    let apps = load('apps', seedApps).map(a => { const match = opportunities.find(o => o.title === a.title); return { ...a, type: a.type || match?.type || 'Other', opportunityId: a.opportunityId || match?.id || null }; });
    let saved = load('saved', [2, 4]);

    let profile = load('profile', {
        name: account?.name || 'Jordan Student',
        school: 'Westview High School',
        grade: '12th Grade',
        gpa: '3.7',
        interests: 'Technology, STEM, Community',
        skills: 'JavaScript, Communication, Leadership',
        goal: 'Computer Science'
    });

    let resources = load('resources', seedResources);
    let readGuides = load('read', []);
    let reminders = load('reminders', []);
    let dismissedNotices = load('dismissed', []);
    let settingsState = load('settings', { darkMode: false, deadlineReminders: true, opportunitySuggestions: true, applicationUpdates: true, compactMode: false });

    function persist() {
        [
            ['opps', opportunities],
            ['apps', apps],
            ['saved', saved],
            ['profile', profile],
            ['resources', resources],
            ['read', readGuides],
            ['reminders', reminders],
            ['dismissed', dismissedNotices],
            ['settings', settingsState]
        ].forEach(([k, v]) => {
            localStorage.setItem(['opps','resources'].includes(k) ? 'openpath_' + k : userKey(k), JSON.stringify(v));
        });
    }

    function toast(msg) {
        let t = document.createElement('div');
        t.className = 'toast';
        t.textContent = msg;
        $('#overlay').append(t);
        setTimeout(() => t.remove(), 2600);
    }

    function fmt(s) {
        return new Date(s + 'T12:00:00').toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    function daysLeft(s) {
        return Math.ceil((new Date(s + 'T23:59:59') - new Date()) / 86400000);
    }


    /* ============================== NAVIGATION & SHARED UI ============================== */

    function go(p) {
        const pageFiles = {
            dashboard: 'index.html',
            explore: 'explore.html',
            saved: 'scholarships.html',
            reminders: 'careers.html',
            tracker: 'tracker.html',
            calendar: 'calendar.html',
            resources: 'resources.html',
            pathways: 'pathways.html',
            profile: 'profile.html',
            settings: 'settings.html',
            admin: 'admin.html',
            login: 'login.html'
        };

        window.location.href = pageFiles[p] || 'index.html';
    }

    function closeMenu() {
        $('#sidebar').classList.remove('open');
        $('#mobile-overlay').classList.remove('show');
        $('#menu-toggle').setAttribute('aria-expanded', 'false');
    }

    function head(k, t, d, action = '') {
        return `
            <div class="page-head">
                <div>
                    <div class="eyebrow">${k}</div>
                    <h1>${t}</h1>
                    <p class="muted small">${d}</p>
                </div>
                ${action}
            </div>
        `;
    }

    function stat(i, l, n, s) {
        return `
            <div class="stat">
                <div class="row">
                    <div class="stat-icon">${i}</div>
                    <span class="small muted">${s}</span>
                </div>
                <div class="stat-num">${n}</div>
                <div class="stat-label">${l}</div>
            </div>
        `;
    }



    function tracked(o) { return apps.some(a => Number(a.opportunityId) === Number(o.id)); }
    function profileCompletion() {
        const fields = ['name','school','grade','interests','skills','goal'];
        const filled = fields.filter(k => String(profile[k] || '').trim().length > 0).length;
        return Math.round((filled / fields.length) * 100);
    }
    function trackedOpportunities() {
        return apps.map(a => opportunities.find(o => Number(o.id) === Number(a.opportunityId))).filter(Boolean);
    }
    function noticeList() {
        const upcoming = settingsState.deadlineReminders ? trackedOpportunities().filter(o => daysLeft(o.deadline) >= 0 && daysLeft(o.deadline) <= 14).map(o => ({id:'deadline-'+o.id,title:'Upcoming deadline: '+o.title,description:'Due '+fmt(o.deadline),page:'calendar',opportunityId:o.id})) : [];
        const profileNotice = profileCompletion() < 100 ? [{id:'profile-completion',title:'Finish your student profile',description:`Your profile is ${profileCompletion()}% complete. Add the missing details to improve your opportunity matches.`,page:'profile'}] : [];
        const guideNotice = settingsState.opportunitySuggestions ? [{id:'resource-library',title:'Explore student preparation guides',description:'Open the resource library for resume, scholarship, interview, and college-planning help.',page:'resources'}] : [];
        const list = [...new Map([...upcoming, ...profileNotice, ...guideNotice, ...reminders].map(n => [n.id, n])).values()];
        return list.filter(n => !dismissedNotices.includes(n.id));
    }

    /* ============================== OPPORTUNITY CARD COMPONENTS ============================== */

    function opCard(o) {
        return `
            <article class="op-card">
                <div class="row">
                    <div class="op-icon">${o.icon}</div>

                    <button
                        class="btn ghost save-btn"
                        data-id="${o.id}"
                        aria-label="${saved.includes(o.id) ? 'Unsave' : 'Save'} ${esc(o.title)}"
                    >
                        ${saved.includes(o.id) ? '♥' : '♡'}
                    </button>
                </div>

                <div>
                    <span class="badge ${o.type === 'Scholarship' ? 'purple' : o.type === 'Volunteer' ? 'green' : ''}">
                        ${esc(o.type)}
                    </span>

                    <span class="badge">${esc(o.category)}</span>
                </div>

                <div class="op-title">${esc(o.title)}</div>
                <div class="small muted">${esc(o.org)}</div>

                <div class="row small">
                    <strong>${esc(o.amount)}</strong>
                    <span class="muted">Due ${fmt(o.deadline)}</span>
                </div>

                <div class="small muted">${esc(o.level)}</div>

                <div class="row" style="margin-top:auto">
                    <button class="btn secondary detail-btn" data-id="${o.id}">
                        View details
                    </button>

                    <button class="btn track-btn ${tracked(o) ? 'secondary' : ''}" data-id="${o.id}">
                        ${tracked(o) ? 'Tracked ✓ · Untrack' : 'Track it +'}
                    </button>
                </div>
            </article>
        `;
    }

    function cards(list) {
        return list.length
            ? list.map(opCard).join('')
            : '<div class="empty">No opportunities match your search. Try changing your filters.</div>';
    }


    /* ============================== PAGE CONTENT FUNCTIONS ============================== */

    function dashboard() {
        let next = trackedOpportunities().filter(o => daysLeft(o.deadline) >= 0).sort((a, b) => a.deadline.localeCompare(b.deadline)).slice(0, 5);
        const completion = profileCompletion();

        return `
            ${head(
                'STUDENT WORKSPACE',
                'Welcome back, ' + esc(profile.name.split(' ')[0]) + '! 👋',
                'Your next opportunity could be one click away.'
            )}

            <section class="hero">
                <div class="eyebrow" style="color:#70dcf5">
                    YOUR FUTURE STARTS HERE
                </div>

                <h2>Your path. Your future.</h2>

                <p>
                    Discover scholarships, internships, and career opportunities — all in one place.
                </p>

                <button
                    class="btn"
                    style="background:#22b9e9;color:#082b48"
                    data-go="explore"
                >
                    Find your next opportunity →
                </button>
            </section>

            <div class="grid stats">
                ${stat('✦', 'Saved opportunities', saved.length, 'Your shortlist')}
                ${stat('☷', 'Applications tracked', apps.length, 'Across all stages')}
                ${stat('◷', 'Upcoming deadlines', next.length, 'Tracked items')}
                ${stat('↗', 'Profile completion', completion + '%', 'Keep improving')}
            </div>

            <div class="grid wide-narrow section">

                <section>
                    <div class="row">
                        <h2>Recommended for you</h2>

                        <button class="btn ghost" data-go="explore">
                            View all →
                        </button>
                    </div>

                    <div class="grid two" style="margin-top:12px">
                        ${cards(opportunities.slice(0, 2))}
                    </div>
                </section>

                <section>
                    <div class="row">
                        <h2>Upcoming deadlines</h2>

                        <button class="btn ghost" data-go="calendar">
                            Calendar →
                        </button>
                    </div>

                    <div class="card" style="margin-top:12px">
                        ${next.length ? next.map(o => `
                            <button class="deadline-link row" data-deadline-id="${o.id}" style="width:100%;padding:10px 0;border:0;border-bottom:1px solid var(--line);background:transparent;text-align:left">
                                <span><strong class="small">${esc(o.title)}</strong><span class="muted small" style="display:block">${fmt(o.deadline)}</span></span>
                                <span class="badge ${daysLeft(o.deadline) <= 14 ? 'orange' : ''}">${daysLeft(o.deadline)} days</span>
                            </button>
                        `).join('') : '<p class="muted small">Track an opportunity to see its deadline here.</p>'}
                    </div>

                    <div class="card section" style="margin-top:14px">
                        <h3>Profile strength</h3>

                        <div class="row">
                            <strong>${completion}% complete</strong>
                            <span class="small muted">Keep going!</span>
                        </div>

                        <div class="progress" style="margin:10px 0">
                            <span style="width:${completion}%"></span>
                        </div>

                        <button class="btn secondary" data-go="profile">
                            Improve my profile
                        </button>
                    </div>
                </section>

            </div>

            <div class="section">
                <h2>Quick access</h2>

                <div class="grid four" style="margin-top:12px">
                    ${[
                        ['♡', 'Saved opportunities', 'saved'],
                        ['⏰', 'My reminders', 'reminders'],
                        ['📚', 'Resources', 'resources'],
                        ['🧭', 'Career paths', 'pathways']
                    ].map(x => `
                        <button class="card" style="text-align:left" data-go="${x[2]}">
                            <div style="font-size:23px">${x[0]}</div>
                            <strong>${x[1]}</strong>
                            <div class="small muted">Explore →</div>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    function explore(type = 'All') {
        return `
            ${head(
                'DISCOVER',
                'Explore opportunities',
                'Find scholarships, internships, volunteer roles, and more.'
            )}

            <div class="filters">
                <input
                    class="field"
                    id="opp-search"
                    placeholder="Search title, organization, keyword…"
                    style="flex:2"
                >

                <select class="field" id="opp-type">
                    <option>All</option>
                    <option ${type === 'Scholarship' ? 'selected' : ''}>Scholarship</option>
                    <option ${type === 'Internship' ? 'selected' : ''}>Internship</option>
                    <option>Volunteer</option>
                </select>

                <select class="field" id="opp-cat">
                    <option>All categories</option>
                    ${[
                        'Academic',
                        'STEM',
                        'Community',
                        'Arts',
                        'Technology',
                        'Education',
                        'Business',
                        'Healthcare',
                        'Engineering'
                    ].map(c => `<option>${c}</option>`).join('')}
                </select>

                <select class="field" id="opp-level">
                    <option>All levels</option>
                    <option>High School</option>
                    <option>College</option>
                    <option>All Students</option>
                </select>
            </div>

            <div class="row small muted">
                <span id="opp-count">${opportunities.length} opportunities found</span>

                <button class="btn ghost" id="clear-filter">
                    Clear filters
                </button>
            </div>

            <div class="grid three section" id="opp-results">
                ${cards(
                    type === 'All'
                        ? opportunities
                        : opportunities.filter(o => o.type === type)
                )}
            </div>
        `;
    }

    function appRows(filter = 'All statuses', type = 'All types') {
        let rows = apps.filter(a => (filter === 'All statuses' || a.status === filter) && (type === 'All types' || a.type === type));

        return rows.map(a => `
            <tr>
                <td>
                    <strong>${esc(a.title)}</strong>
                    <div class="muted small">${esc(a.org)}</div>
                </td>

                <td>${fmt(a.deadline)}</td>

                <td>
                    <select class="field status-change" data-id="${a.id}" style="min-width:120px">
                        ${[
                            'Not Started',
                            'In Progress',
                            'Submitted',
                            'Accepted',
                            'Rejected'
                        ].map(s => `
                            <option ${a.status === s ? 'selected' : ''}>
                                ${s}
                            </option>
                        `).join('')}
                    </select>
                </td>

                <td>
                    <input
                        class="field note-change"
                        data-id="${a.id}"
                        value="${esc(a.note)}"
                        placeholder="Add a note…"
                        style="min-width:130px"
                    >
                </td>

                <td>
                    <button class="btn danger delete-app" data-id="${a.id}">
                        Remove
                    </button>
                </td>
            </tr>
        `).join('') || '<tr><td colspan="5">No applications in this category.</td></tr>';
    }

    function tracker() {
        return `
            ${head(
                'MY PROGRESS',
                'Application tracker',
                'Keep every application organized from first step to final decision.',
                '<button class="btn" id="add-app">＋ Add application</button>'
            )}

            <div class="grid stats">
                ${stat('◷', 'Not started', apps.filter(a => a.status === 'Not Started').length, 'To begin')}
                ${stat('✎', 'In progress', apps.filter(a => a.status === 'In Progress').length, 'Being prepared')}
                ${stat('✓', 'Submitted', apps.filter(a => a.status === 'Submitted').length, 'Awaiting response')}
                ${stat('★', 'Accepted', apps.filter(a => a.status === 'Accepted').length, 'Congratulations')}
            </div>

            <div class="card">
                <div class="row">
                    <h2>Your applications</h2>

                    <div class="wrap"><select id="tracker-type" class="field" style="width:auto"><option>All types</option><option>Scholarship</option><option>Internship</option><option>Volunteer</option><option>Other</option></select><select id="tracker-filter" class="field" style="width:auto">
                        <option>All statuses</option>
                        ${[
                            'Not Started',
                            'In Progress',
                            'Submitted',
                            'Accepted',
                            'Rejected'
                        ].map(s => `<option>${s}</option>`).join('')}
                    </select></div>
                </div>

                <div class="table-wrap section">
                    <table>
                        <thead>
                            <tr>
                                <th>Opportunity</th>
                                <th>Deadline</th>
                                <th>Status</th>
                                <th>Notes</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody id="app-rows">
                            ${appRows()}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    function calendar() {
        let first = new Date(calYear, calMonth, 1).getDay();
        let count = new Date(calYear, calMonth + 1, 0).getDate();

        let names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        let cells = names.map(n => `
            <div class="small muted" style="text-align:center;padding:7px">
                ${n}
            </div>
        `).join('');

        for (let i = 0; i < first; i++) {
            cells += '<div></div>';
        }

        for (let d = 1; d <= count; d++) {
            let key = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

            let events = trackedOpportunities().filter(o => o.deadline === key);

            let is = key === `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

            cells += `
                <div class="day ${is ? 'today' : ''}">
                    <strong>${d}</strong>

                    ${events.map(o => `
                        <button class="day-event deadline-link" data-deadline-id="${o.id}" title="Open ${esc(o.title)}">● ${esc(o.title)}</button>
                    `).join('')}
                </div>
            `;
        }

        return `
            ${head(
                'STAY ON TRACK',
                'Deadline calendar',
                'Only deadlines for opportunities you have added to your tracker appear here.'
            )}

            <div class="card">
                <div class="row">
                    <button class="btn secondary" id="prev-month">←</button>

                    <h2>
                        ${new Date(calYear, calMonth).toLocaleDateString(undefined, {
                            month: 'long',
                            year: 'numeric'
                        })}
                    </h2>

                    <button class="btn secondary" id="next-month">→</button>
                </div>

                <div class="calendar section" style="margin-top:15px">
                    ${cells}
                </div>
            </div>

            <div class="card section">
                <h2>Upcoming opportunity deadlines</h2>

                ${[...trackedOpportunities()]
                    .sort((a, b) => a.deadline.localeCompare(b.deadline))
                    .map(o => `
                        <button class="deadline-link row" data-deadline-id="${o.id}" style="width:100%;padding:11px 0;border:0;border-bottom:1px solid var(--line);background:transparent;text-align:left">
                            <div>
                                <strong>${esc(o.title)}</strong>
                                <div class="small muted">${esc(o.org)}</div>
                            </div>

                            <span class="badge">${fmt(o.deadline)}</span>
                        </button>
                    `).join('') || '<p class="muted small">No tracked deadlines yet. Track opportunities to populate your calendar.</p>'}
            </div>
        `;
    }

    function resourceCards(list) {
        return list.map(r => `
            <div class="card">
                <div class="resource-icon">${r.icon}</div>

                <span class="badge" style="margin-top:12px">
                    ${esc(r.cat)}
                </span>

                <h3 style="margin-top:9px">${esc(r.title)}</h3>

                <p class="muted small">${esc(r.desc)}</p>

                <div class="row" style="margin-top:13px">
                    <span class="small muted">${r.time || 'Guide'}</span>

                    <button class="btn secondary read-resource" data-id="${r.id}">
                        ${readGuides.includes(r.id) ? 'Completed ✓ · Review' : 'Read guide'} →
                    </button>
                </div>
            </div>
        `).join('') || '<div class="empty">No resources found.</div>';
    }

    function resourcePage() {
        return `
            ${head(
                'LEARN & PREPARE',
                'Resource library',
                'Guides and tools to help you take your next step.',
                '<button class="btn" id="add-guide">＋ Add a guide</button>'
            )}

            <div class="filters">
                <input
                    class="field"
                    id="resource-search"
                    placeholder="Search learning resources…"
                    style="flex:2"
                >

                <select class="field" id="resource-cat">
                    <option>All categories</option>
                    ${[...new Set(resources.map(r => r.cat))]
                        .map(c => `<option>${esc(c)}</option>`).join('')}
                </select>
            </div>

            <div class="grid three" id="resource-results">
                ${resourceCards(resources)}
            </div>
        `;
    }

    function pathCards(list) {
        return list.map(p => `
            <div class="card">
                <div class="resource-icon">${p.icon}</div>

                <span class="badge" style="margin-top:12px">
                    ${esc(p.cat)}
                </span>

                <h3 style="margin-top:9px">${esc(p.name)}</h3>

                <p class="muted small">${esc(p.desc)}</p>

                <button class="btn secondary path-detail" data-index="${careerPaths.indexOf(p)}">
                    Explore pathway →
                </button>
            </div>
        `).join('') || '<div class="empty">No career paths found.</div>';
    }

    function pathways() {
        return `
            ${head(
                'PLAN YOUR FUTURE',
                'Career pathways',
                'Explore careers, understand requirements, and map your next steps. Pay figures are broad U.S. estimates, not guarantees; actual salaries vary by location, experience, and employer.'
            )}

            <div class="filters">
                <input
                    class="field"
                    id="path-search"
                    placeholder="Search careers or skills…"
                >
            </div>

            <div class="grid three" id="path-results">
                ${pathCards(careerPaths)}
            </div>
        `;
    }

    function profilePage() {
    const completion = profileCompletion();

    return `
            ${head(
                'PERSONAL PROFILE',
                'My profile & skills',
                'Help OpenPath find opportunities that fit your goals.'
            )}

            <div class="grid wide-narrow section">

                <div class="card">
                    <h2>Student information</h2>

                    <form id="profile-form" class="grid two section">

                        <div>
                            <label>Full name</label>
                            <input class="field" name="name" value="${esc(profile.name)}" required>
                        </div>

                        <div>
                            <label>School</label>
                            <input class="field" name="school" value="${esc(profile.school)}">
                        </div>

                        <div>
                            <label>Grade / year</label>
                            <input class="field" name="grade" value="${esc(profile.grade)}">
                        </div>

                        <div>
                            <label>GPA (optional)</label>
                            <input class="field" name="gpa" value="${esc(profile.gpa)}">
                        </div>

                        <div style="grid-column:1/-1">
                            <label>Interests</label>
                            <input class="field" name="interests" value="${esc(profile.interests)}">
                        </div>

                        <div style="grid-column:1/-1">
                            <label>Skills</label>
                            <textarea class="field" name="skills" rows="3">${esc(profile.skills)}</textarea>
                        </div>

                        <div style="grid-column:1/-1">
                            <label>Career goal</label>
                            <input class="field" name="goal" value="${esc(profile.goal)}">
                        </div>

                        <button class="btn">Save profile</button>
                    </form>
                </div>

                <div class="card">
                    <div style="text-align:center;padding:14px">
                        <div class="avatar" style="height:66px;width:66px;margin:auto;font-size:21px">
                            ${esc(profile.name.split(' ').map(s => s[0]).join('').slice(0, 2))}
                        </div>

                        <h2 style="margin-top:12px">${esc(profile.name)}</h2>

                        <p class="small muted">
                            ${esc(profile.school)} · ${esc(profile.grade)}
                        </p>

                        <span class="badge green">Profile active</span>
                    </div>

                    <h3>Interests</h3>
                    <p class="small muted">${esc(profile.interests)}</p>

                    <h3>Skills</h3>

                    <div class="wrap">
                        ${profile.skills.split(',').map(s => `
                            <span class="badge">${esc(s.trim())}</span>
                        `).join('')}
                    </div>

                    <h3 style="margin-top:20px">Career goal</h3>
                    <p class="small">${esc(profile.goal)}</p>

                    <div class="section">
                        <div class="row">
                            <strong>Profile completion</strong>
                            <strong>${profileCompletion()}%</strong>
                        </div>

                        <div class="progress">
                            <span style="width:${completion}%"></span>
                        </div>
                    </div>
                </div>

            </div>
        `;
    }

    function settings() {
        return `
            ${head(
                'PREFERENCES',
                'Settings',
                'Manage your OpenPath experience.'
            )}

            <div class="card section">
                <h2>Notifications</h2>

                <p class="muted small">
                    Choose which updates you want to see in this demo.
                </p>

                <label class="row" style="padding:14px 0;border-bottom:1px solid var(--line)"><span><strong>Dark mode</strong><span class="small muted" style="display:block">Use a darker color theme across OpenPath.</span></span><input type="checkbox" id="dark-mode" ${settingsState.darkMode ? 'checked' : ''}></label>
                <label class="row" style="padding:14px 0;border-bottom:1px solid var(--line)"><span><strong>Compact layout</strong><span class="small muted" style="display:block">Reduce spacing to fit more content on screen.</span></span><input type="checkbox" id="compact-mode" ${settingsState.compactMode ? 'checked' : ''}></label>
                ${[
                    ['Deadline reminders', 'Get alerts about upcoming application deadlines.'],
                    ['New opportunity suggestions', 'See newly added opportunities that match your interests.'],
                    ['Application updates', 'Keep track of changes to your application status.']
                ].map(x => `
                    <div class="row" style="padding:14px 0;border-bottom:1px solid var(--line)">
                        <div>
                            <strong>${x[0]}</strong>
                            <div class="small muted">${x[1]}</div>
                        </div>

                        <input
                            type="checkbox"
                            class="setting-check"
                            ${settingsState[x[0] === 'Deadline reminders' ? 'deadlineReminders' : x[0] === 'New opportunity suggestions' ? 'opportunitySuggestions' : 'applicationUpdates'] ? 'checked' : ''}
                            data-setting="${x[0] === 'Deadline reminders' ? 'deadlineReminders' : x[0] === 'New opportunity suggestions' ? 'opportunitySuggestions' : 'applicationUpdates'}"
                            aria-label="${x[0]}"
                        >
                    </div>
                `).join('')}

                <div class="section">
                    <h3>Demo data</h3>

                    <p class="small muted">
                        Your changes are saved in this browser using local storage.
                    </p>

                    <div class="wrap"><button class="btn secondary" id="reset-demo">Reset demo data</button><button class="btn secondary" id="switch-account">Switch account</button><button class="btn danger" id="sign-out">Sign out</button></div>
                </div>
            </div>
        `;
    }

    function admin() {
        return `
            ${head(
                'PLATFORM MANAGEMENT',
                'Administrator dashboard',
                'Manage listings and review the platform.',
                '<button class="btn" id="admin-add">＋ Add opportunity</button>'
            )}

            <div class="grid stats">
                ${stat('◉', 'Sample student accounts', '128', 'Illustrative')}
                ${stat('✦', 'Opportunity listings', opportunities.length, 'Current listings')}
                ${stat('☷', 'Tracked applications', apps.length, 'Sample records')}
                ${stat('♧', 'Pending reviews', '4', 'Demo queue')}
            </div>

            <div class="grid wide-narrow section">

                <div class="card">
                    <h2>Opportunity management</h2>

                    <p class="small muted">
                        Add new listings or remove existing listings.
                    </p>

                    <div class="table-wrap section">
                        <table>
                            <thead>
                                <tr>
                                    <th>Listing</th>
                                    <th>Type</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                ${opportunities.map(o => `
                                    <tr>
                                        <td>${esc(o.title)}<div class="small muted">${o.ownerId === accountId ? 'Posted by you' : 'Shared listing'}</div></td>
                                        <td>${esc(o.type)}</td>
                                        <td>${o.ownerId === accountId ? `<button class="btn secondary edit-opp" data-id="${o.id}">Edit</button> <button class="btn danger remove-opp" data-id="${o.id}">Remove</button>` : '<span class="small muted">View only</span>'}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="card">
                    <h2>Platform overview</h2>

                    <p class="muted small">
                        Illustrative activity metrics for the prototype.
                    </p>

                    ${[
                        ['Student profiles', 72],
                        ['Scholarships', 55],
                        ['Internships', 38],
                        ['Resource guides', 85]
                    ].map(x => `
                        <div style="margin:17px 0">
                            <div class="row small">
                                <strong>${x[0]}</strong>
                                <span>${x[1]}%</span>
                            </div>

                            <div class="progress" style="margin-top:7px">
                                <span style="width:${x[1]}%"></span>
                            </div>
                        </div>
                    `).join('')}

                    <span class="badge orange">Demo administrator mode</span>
                </div>

            </div>
        `;
    }
    /* ============================== PAGE RENDERING ============================== */

    function render() {
        let views = {
            dashboard,
            explore,
            saved: savedPage,
            reminders: remindersPage,
            tracker,
            calendar,
            resources: resourcePage,
            pathways,
            profile: profilePage,
            settings,
            admin
        };

        if (page === 'admin' && role !== 'Administrator') { window.location.replace('index.html'); return; }
        $('#content').innerHTML = (views[page] || dashboard)();

        document.querySelectorAll('.nav-btn[data-page]').forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });

        $('#role-label').textContent = role + ' · ' + (account?.name || account?.email || 'Account');
        document.body.classList.toggle('dark-mode', !!settingsState.darkMode);
        document.body.classList.toggle('compact-mode', !!settingsState.compactMode);
        const adminLink = document.querySelector('[data-page="admin"]');
        if (adminLink) adminLink.style.display = role === 'Administrator' ? 'flex' : 'none';
        const roleToggle = $('#role-toggle'); if (roleToggle) roleToggle.remove();
        const switchTop = $('#switch-account-top'); if (switchTop) switchTop.onclick = () => window.location.href = 'login.html?switch=1';

        $('#avatar').textContent = profile.name
            .split(' ')
            .map(s => s[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();

        bind();
    }


    /* ============================== MODALS & OPPORTUNITY ACTIONS ============================== */

    function modal(title, body) {
        $('#overlay').innerHTML = `
            <div class="modal-back" id="modal-back">
                <div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
                    <div class="modal-head">
                        <h2>${title}</h2>

                        <button class="btn secondary" id="close-modal" aria-label="Close">
                            ✕
                        </button>
                    </div>

                    <div class="section">
                        ${body}
                    </div>
                </div>
            </div>
        `;

        $('#close-modal').onclick = () => {
            $('#overlay').innerHTML = '';
        };

        $('#modal-back').onclick = e => {
            if (e.target.id === 'modal-back') {
                $('#overlay').innerHTML = '';
            }
        };
    }

    function detail(id) {
        let o = opportunities.find(x => x.id === +id);

        if (!o) return;

        modal(
            esc(o.title),
            `
                <span class="badge">${esc(o.type)}</span>
                <span class="badge">${esc(o.category)}</span>

                <p class="muted">${esc(o.org)}</p>

                <h2 style="font-size:23px;margin:15px 0">
                    ${esc(o.amount)}
                </h2>

                <p>${esc(o.desc)}</p>

                <h3>Eligibility and requirements</h3>

                <p class="muted">
                    ${esc(o.requirements)}
                </p>

                <div class="card">
                    <strong>Application deadline</strong>

                    <p>${fmt(o.deadline)}</p>

                    <span class="badge orange">
                        ${daysLeft(o.deadline)} days remaining
                    </span>
                </div>

                <div class="wrap section">
                    <button class="btn" id="modal-track">
                        ${tracked(o) ? 'Tracked ✓ · Untrack' : '＋ Add to tracker'}
                    </button>

                    <button class="btn secondary" id="modal-save">
                        ${saved.includes(o.id) ? '♥ Saved' : '♡ Save opportunity'}
                    </button>
                </div>
            `
        );

        $('#modal-track').onclick = () => {
            if (tracked(o)) untrackOpportunity(o.id); else addToTracker(o);
            $('#overlay').innerHTML = '';
            render();
            toast(tracked(o) ? 'Opportunity tracked' : 'Opportunity untracked');
        };

        $('#modal-save').onclick = () => toggleSave(o.id);
    }

    function toggleSave(id) {
        saved = saved.includes(+id)
            ? saved.filter(x => x !== +id)
            : [...saved, +id];

        persist();
        render();

        toast(
            saved.includes(+id)
                ? 'Opportunity saved'
                : 'Removed from saved opportunities'
        );
    }

    function addToTracker(o) {
        if (!apps.some(a => a.title === o.title)) {
            apps.push({
                id: Date.now(),
                title: o.title,
                org: o.org,
                status: 'Not Started',
                deadline: o.deadline,
                note: '',
                type: o.type || 'Other',
                opportunityId: o.id
            });

            persist();
        }
    }



    function untrackOpportunity(id) {
        apps = apps.filter(a => Number(a.opportunityId) !== Number(id));
        persist();
    }

    function savedPage() {
        return `${head('YOUR SHORTLIST','Saved opportunities','Keep interesting opportunities here and return when you are ready.')}<div class="grid three section">${cards(opportunities.filter(o => saved.includes(o.id)))}</div>`;
    }
    function remindersPage() {
        return `${head('STAY ORGANIZED','My reminders','Notifications you chose to keep for later.')}<div class="card section">${reminders.length ? reminders.map(r => `<div class="row" style="padding:12px 0;border-bottom:1px solid var(--line)"><div><strong>${esc(r.title)}</strong><div class="small muted">${esc(r.description || '')}</div></div><button class="btn secondary reminder-open" data-id="${esc(r.id)}">Open</button><button class="btn danger reminder-delete" data-id="${esc(r.id)}">Remove</button></div>`).join('') : '<p class="muted">No reminders saved yet. Save one from Notifications.</p>'}</div>`;
    }

    /* ============================== EVENT BINDING ============================== */

    function bind() {

        /* Navigation buttons inside page content */

        $('#content').querySelectorAll('[data-go]').forEach(b => {
            b.onclick = () => go(b.dataset.go);
        });


        /* Opportunity card buttons */

        $('#content').querySelectorAll('.save-btn').forEach(b => {
            b.onclick = () => toggleSave(+b.dataset.id);
        });

        $('#content').querySelectorAll('.detail-btn').forEach(b => {
            b.onclick = () => detail(b.dataset.id);
        });

        $('#content').querySelectorAll('.track-btn').forEach(b => {
            b.onclick = () => {
                let o = opportunities.find(x => x.id === +b.dataset.id);

                if (tracked(o)) { untrackOpportunity(o.id); toast('Removed from tracker'); } else { addToTracker(o); toast('Added to your application tracker'); }
                render();
            };
        });


        /* Opportunity search and filters */

        if ($('#opp-search')) {

            let update = () => {
                let q = $('#opp-search').value.toLowerCase();
                let t = $('#opp-type').value;
                let c = $('#opp-cat').value;
                let l = $('#opp-level').value;

                let a = opportunities.filter(o =>
                    (t === 'All' || o.type === t) &&
                    (c === 'All categories' || o.category === c) &&
                    (l === 'All levels' || o.level === l) &&
                    (o.title + ' ' + o.org + ' ' + o.desc + ' ' + o.category)
                        .toLowerCase()
                        .includes(q)
                );

                $('#opp-results').innerHTML = cards(a);
                $('#opp-count').textContent = a.length + ' opportunities found';

                bindCards();
            };

            ['opp-search', 'opp-type', 'opp-cat', 'opp-level'].forEach(id => {
                $('#' + id).addEventListener('input', update);
            });

            $('#clear-filter').onclick = () => {
                $('#opp-search').value = '';
                $('#opp-type').value = 'All';
                $('#opp-cat').value = 'All categories';
                $('#opp-level').value = 'All levels';

                update();
            };
        }


        /* Rebind opportunity cards after filtering */

        function bindCards() {

            $('#content').querySelectorAll('.save-btn').forEach(b => {
                b.onclick = () => toggleSave(+b.dataset.id);
            });

            $('#content').querySelectorAll('.detail-btn').forEach(b => {
                b.onclick = () => detail(b.dataset.id);
            });

            $('#content').querySelectorAll('.track-btn').forEach(b => {
                b.onclick = () => {
                    const o = opportunities.find(x => x.id === +b.dataset.id);
                    if (tracked(o)) { untrackOpportunity(o.id); toast('Removed from tracker'); } else { addToTracker(o); toast('Added to your application tracker'); }
                    render();
                };
            });
        }


        /* Application tracker */

        if ($('#tracker-filter')) {
            const updateTracker = () => { $('#app-rows').innerHTML = appRows($('#tracker-filter').value, $('#tracker-type')?.value || 'All types'); bindRows(); };
            $('#tracker-filter').onchange = updateTracker;
            $('#tracker-type').onchange = updateTracker;
        }

        function bindRows() {

            $('#content').querySelectorAll('.status-change').forEach(b => {
                b.onchange = () => {
                    let a = apps.find(x => x.id === +b.dataset.id);

                    a.status = b.value;

                    persist();
                    render();

                    toast('Application status updated');
                };
            });

            $('#content').querySelectorAll('.note-change').forEach(b => {
                b.onchange = () => {
                    let a = apps.find(x => x.id === +b.dataset.id);

                    a.note = b.value;

                    persist();

                    toast('Note saved');
                };
            });

            $('#content').querySelectorAll('.delete-app').forEach(b => {
                b.onclick = () => {
                    apps = apps.filter(a => a.id !== +b.dataset.id);

                    persist();
                    render();

                    toast('Application removed');
                };
            });
        }

        bindRows();


        /* Add application */

        if ($('#add-app')) {
            $('#add-app').onclick = () => {

                modal(
                    'Add an application',
                    `
                        <form id="new-app-form" class="grid">

                            <div>
                                <label>Opportunity name</label>
                                <input class="field" name="title" required>
                            </div>

                            <div>
                                <label>Organization</label>
                                <input class="field" name="org" required>
                            </div>

                            <div>
                                <label>Type</label><select class="field" name="type"><option>Scholarship</option><option>Internship</option><option>Volunteer</option><option>Other</option></select>
                            </div>
                            <div>
                                <label>Deadline</label>
                                <input class="field" type="date" name="deadline" required>
                            </div>

                            <div>
                                <label>Status</label>

                                <select class="field" name="status">
                                    <option>Not Started</option>
                                    <option>In Progress</option>
                                    <option>Submitted</option>
                                </select>
                            </div>

                            <button class="btn">Save application</button>

                        </form>
                    `
                );

                $('#new-app-form').onsubmit = e => {
                    e.preventDefault();

                    let d = Object.fromEntries(new FormData(e.target));

                    apps.push({
                        ...d,
                        id: Date.now(),
                        type: d.type || 'Other',
                        note: ''
                    });

                    persist();

                    $('#overlay').innerHTML = '';

                    render();

                    toast('Application created');
                };
            };
        }


        $('#content').querySelectorAll('.deadline-link').forEach(b => b.onclick = () => detail(b.dataset.deadlineId));

        /* Saved page card actions are already handled by shared card bindings. */
        $('#content').querySelectorAll('.reminder-delete').forEach(b => b.onclick = () => { reminders = reminders.filter(r => r.id !== b.dataset.id); persist(); render(); });
        $('#content').querySelectorAll('.reminder-open').forEach(b => b.onclick = () => { const r = reminders.find(x => x.id === b.dataset.id); if (r?.opportunityId) detail(r.opportunityId); else if (r?.page) go(r.page); });

        /* Calendar navigation */

        if ($('#prev-month')) {
            $('#prev-month').onclick = () => {
                calMonth--;

                if (calMonth < 0) {
                    calMonth = 11;
                    calYear--;
                }

                render();
            };
        }

        if ($('#next-month')) {
            $('#next-month').onclick = () => {
                calMonth++;

                if (calMonth > 11) {
                    calMonth = 0;
                    calYear++;
                }

                render();
            };
        }


        /* Resource search and filters */

        if ($('#resource-search')) {

            let update = () => {
                let q = $('#resource-search').value.toLowerCase();
                let c = $('#resource-cat').value;

                $('#resource-results').innerHTML = resourceCards(
                    resources.filter(r =>
                        (c === 'All categories' || r.cat === c) &&
                        (r.title + ' ' + r.desc + ' ' + r.cat)
                            .toLowerCase()
                            .includes(q)
                    )
                );

                bindResources();
            };

            $('#resource-search').oninput = update;
            $('#resource-cat').onchange = update;

            bindResources();
        }


        if ($('#add-guide')) $('#add-guide').onclick = () => {
            modal('Suggest a student guide', `<form id="new-guide-form" class="grid"><label>Guide title<input class="field" name="title" required></label><label>Category<input class="field" name="cat" placeholder="Career Preparation" required></label><label>Short description<textarea class="field" name="desc" required></textarea></label><label>Guide link (optional)<input class="field" name="url" type="url" placeholder="https://..."></label><label>Reading content<textarea class="field" name="content" rows="5" placeholder="Add helpful steps or notes..."></textarea></label><button class="btn">Add guide</button></form>`);
            $('#new-guide-form').onsubmit = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); resources.push({...d,id:Date.now(),icon:'📘',time:'Community guide',author:account?.name || 'Student'}); persist(); $('#overlay').innerHTML=''; render(); toast('Guide added to the library'); };
        };

        /* Resource guide buttons */

        function bindResources() {

            $('#content').querySelectorAll('.read-resource').forEach(b => {

                b.onclick = () => {
                    let r = resources.find(x => x.id === +b.dataset.id);

                    if (!r) return;

                    modal(
                        esc(r.title),
                        `
                            <span class="badge">${esc(r.cat)}</span>

                            <p>${esc(r.desc)}</p>

                            <h3>Guide</h3>
                            <div class="card" style="white-space:pre-wrap">${esc(r.content || r.desc)}</div>
                            ${r.url ? `<p><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Open the full resource ↗</a></p>` : ''}

                            <button class="btn" id="guide-done">
                                ${readGuides.includes(r.id) ? 'Completed ✓' : 'Mark as read ✓'}
                            </button>
                        `
                    );

                    $('#guide-done').onclick = () => {

                        if (!readGuides.includes(r.id)) {
                            readGuides.push(r.id);
                        }

                        persist();

                        $('#overlay').innerHTML = '';

                        toast('Guide marked as read');

                        render();
                    };
                };
            });
        }


        /* Career pathway search */

        if ($('#path-search')) {

            $('#path-search').oninput = () => {

                $('#path-results').innerHTML = pathCards(
                    careerPaths.filter(p =>
                        (p.name + ' ' + p.cat + ' ' + p.desc + ' ' + p.skills)
                            .toLowerCase()
                            .includes($('#path-search').value.toLowerCase())
                    )
                );

                bindPaths();
            };

            bindPaths();
        }


        /* Career pathway detail buttons */

        function bindPaths() {

            $('#content').querySelectorAll('.path-detail').forEach(b => {

                b.onclick = () => {
                    let p = careerPaths[+b.dataset.index];

                    modal(
                        esc(p.name),
                        `
                            <span class="badge">${esc(p.cat)}</span>

                            <p>${esc(p.desc)}</p>

                            <h3>Useful skills</h3>
                            <p class="muted">${esc(p.skills)}</p>

                            <h3>Possible pathway</h3>
                            <p class="muted">${esc(p.steps)}</p>

                            <h3>Education and preparation</h3>
                            <p class="muted">${esc(p.education)}</p>
                            <h3>Typical time to qualify</h3><p class="muted">${esc(p.duration || 'Varies by education and licensing route.')}</p>
                            <h3>Typical pay progression</h3><p class="muted">${esc(p.pay || 'Pay varies by location, experience, and specialization.')}</p>
                            <h3>Potential employers</h3><p class="muted">${esc(p.companies || 'Employers vary by specialty and region.')}</p>
                            <h3>Related opportunities</h3><div class="grid">${cards(opportunities.filter(o => (p.categoryMatch || [p.cat]).some(c => (o.category || '').toLowerCase().includes(c.toLowerCase()) || (o.desc || '').toLowerCase().includes(p.name.split(' ')[0].toLowerCase()))).slice(0,3))}</div>

                            <button class="btn" id="path-save">
                                Save career interest
                            </button>
                        `
                    );

                    $('#overlay').querySelectorAll('.detail-btn').forEach(btn => btn.onclick = () => detail(btn.dataset.id));
                    $('#overlay').querySelectorAll('.save-btn').forEach(btn => btn.onclick = () => toggleSave(+btn.dataset.id));
                    $('#overlay').querySelectorAll('.track-btn').forEach(btn => btn.onclick = () => { const related = opportunities.find(x => x.id === +btn.dataset.id); if (tracked(related)) untrackOpportunity(related.id); else addToTracker(related); $('#overlay').innerHTML=''; render(); });
                    $('#path-save').onclick = () => {
                        profile.goal = p.name;

                        persist();

                        $('#overlay').innerHTML = '';

                        toast('Career goal saved to your profile');
                    };
                };
            });
        }


        /* Profile form */

        if ($('#profile-form')) {
            $('#profile-form').onsubmit = e => {
                e.preventDefault();

                profile = Object.fromEntries(new FormData(e.target));

                persist();
                render();

                toast('Profile saved successfully');
            };
        }


        if ($('#dark-mode')) $('#dark-mode').onchange = e => { settingsState.darkMode = e.target.checked; persist(); render(); };
        if ($('#compact-mode')) $('#compact-mode').onchange = e => { settingsState.compactMode = e.target.checked; persist(); render(); };
        $('#content').querySelectorAll('[data-setting]').forEach(c => c.onchange = () => { settingsState[c.dataset.setting] = c.checked; persist(); });
        if ($('#switch-account')) $('#switch-account').onclick = () => window.location.href = 'login.html?switch=1';
        if ($('#sign-out')) $('#sign-out').onclick = () => { localStorage.removeItem('openpath_current_account'); window.location.href = 'login.html'; };

        /* Reset demo data */

        if ($('#reset-demo')) {

            $('#reset-demo').onclick = () => {

                opportunities = seedOpps.map(o => ({ ...o }));
                apps = seedApps.map(a => ({ ...a }));
                saved = [2, 4];

                profile = {
                    name: 'Jordan Student',
                    school: 'Westview High School',
                    grade: '12th Grade',
                    gpa: '3.7',
                    interests: 'Technology, STEM, Community',
                    skills: 'JavaScript, Communication, Leadership',
                    goal: 'Computer Science'
                };

                resources = seedResources.map(r => ({ ...r }));
                readGuides = [];

                persist();
                render();

                toast('Demo data reset');
            };
        }


        /* Administrator: add opportunity */

        if ($('#admin-add')) {

            $('#admin-add').onclick = () => {

                modal(
                    'Create opportunity',
                    `
                        <form id="new-opp-form" class="grid">

                            <div>
                                <label>Opportunity title</label>
                                <input class="field" name="title" required>
                            </div>

                            <div>
                                <label>Organization</label>
                                <input class="field" name="org" required>
                            </div>

                            <div>
                                <label>Type</label>

                                <select class="field" name="type">
                                    <option>Scholarship</option>
                                    <option>Internship</option>
                                    <option>Volunteer</option>
                                </select>
                            </div>

                            <div>
                                <label>Amount / benefit</label>
                                <input class="field" name="amount" placeholder="$1,000 or Paid">
                            </div>

                            <div>
                                <label>Deadline</label>
                                <input class="field" name="deadline" type="date" required>
                            </div>

                            <div>
                                <label>Category</label>
                                <input class="field" name="category" value="Academic">
                            </div>

                            <div>
                                <label>Description</label>
                                <textarea class="field" name="desc" rows="3"></textarea>
                            </div>

                            <div>
                                <label>Requirements</label>
                                <input class="field" name="requirements">
                            </div>

                            <button class="btn">Publish listing</button>

                        </form>
                    `
                );

                $('#new-opp-form').onsubmit = e => {
                    e.preventDefault();

                    let d = Object.fromEntries(new FormData(e.target));

                    opportunities.push({
                        ...d,
                        id: Date.now(),
                        ownerId: accountId,
                        level: 'All Students',
                        icon: '✨'
                    });

                    persist();

                    $('#overlay').innerHTML = '';

                    render();

                    toast('Opportunity listing published');
                };
            };
        }


        $('#content').querySelectorAll('.edit-opp').forEach(b => b.onclick = () => {
            const o = opportunities.find(x => x.id === +b.dataset.id); if (!o || o.ownerId !== accountId) return;
            modal('Edit your listing', `<form id="edit-opp-form" class="grid"><label>Title<input class="field" name="title" value="${esc(o.title)}" required></label><label>Organization<input class="field" name="org" value="${esc(o.org)}" required></label><label>Type<select class="field" name="type">${['Scholarship','Internship','Volunteer'].map(t=>`<option ${o.type===t?'selected':''}>${t}</option>`).join('')}</select></label><label>Amount<input class="field" name="amount" value="${esc(o.amount)}"></label><label>Deadline<input class="field" type="date" name="deadline" value="${esc(o.deadline)}" required></label><label>Category<input class="field" name="category" value="${esc(o.category)}"></label><label>Description<textarea class="field" name="desc">${esc(o.desc)}</textarea></label><label>Requirements<input class="field" name="requirements" value="${esc(o.requirements)}"></label><button class="btn">Save changes</button></form>`);
            $('#edit-opp-form').onsubmit = e => { e.preventDefault(); Object.assign(o,Object.fromEntries(new FormData(e.target))); persist(); $('#overlay').innerHTML=''; render(); toast('Your listing was updated'); };
        });

        /* Administrator: remove opportunity */

        $('#content').querySelectorAll('.remove-opp').forEach(b => {

            b.onclick = () => {
                const target = opportunities.find(o => o.id === +b.dataset.id);
                if (!target || target.ownerId !== accountId) return toast('You can only remove listings you posted.');
                opportunities = opportunities.filter(o => o.id !== +b.dataset.id);

                persist();
                render();

                toast('Listing removed');
            };
        });

    }


    /* ============================== GLOBAL EVENT LISTENERS ============================== */

    $('#menu-toggle').onclick = () => {

        let open = $('#sidebar').classList.toggle('open');

        $('#mobile-overlay').classList.toggle('show', open);

        $('#menu-toggle').setAttribute('aria-expanded', String(open));
    };

    $('#mobile-overlay').onclick = closeMenu;


    /* Account switching is handled by the saved-account login screen. */

    /* Global search */

    $('#global-go').onclick = () => {

        let q = $('#global-search').value.trim();

        window.location.href = 'explore.html?q=' + encodeURIComponent(q);
    };

    $('#global-search').addEventListener('keydown', e => {

        if (e.key === 'Enter') {
            $('#global-go').click();
        }
    });


    /* Notifications: dismiss, save reminder, or open related item. */
    $('#notif-count').textContent = String(noticeList().length);
    $('#notifications').onclick = () => {
        const items = noticeList();
        modal('Notifications', `${items.length ? items.map(n => `<div class="notification-item" style="padding:12px 0;border-bottom:1px solid var(--line)"><div class="row"><strong>${esc(n.title)}</strong><button class="btn ghost notice-close" data-id="${esc(n.id)}" aria-label="Dismiss notification">✕</button></div><p class="small muted">${esc(n.description || '')}</p><div class="wrap"><button class="btn secondary notice-open" data-id="${esc(n.id)}">Go to item</button><button class="btn secondary notice-remind" data-id="${esc(n.id)}">Save as reminder</button></div></div>`).join('') : '<p class="muted">You are all caught up.</p>'}<button class="btn secondary section" id="close-notifications">Done</button>`);
        $('#close-notifications').onclick = () => $('#overlay').innerHTML = '';
        $('#overlay').querySelectorAll('.notice-close').forEach(b => b.onclick = () => { dismissedNotices.push(b.dataset.id); persist(); $('#overlay').innerHTML=''; $('#notif-count').textContent=String(noticeList().length); toast('Notification dismissed'); });
        $('#overlay').querySelectorAll('.notice-remind').forEach(b => b.onclick = () => { const n=items.find(x=>x.id===b.dataset.id); if(n && !reminders.some(r=>r.id===n.id)) reminders.push({...n}); persist(); $('#overlay').innerHTML=''; toast('Saved to My reminders'); });
        $('#overlay').querySelectorAll('.notice-open').forEach(b => b.onclick = () => { const n=items.find(x=>x.id===b.dataset.id); $('#overlay').innerHTML=''; if(n?.opportunityId) detail(n.opportunityId); else if(n?.page) go(n.page); });
    };

    /* ============================== INITIAL PAGE LOAD ============================== */

    render();

    const initialSearch = new URLSearchParams(window.location.search).get('q');

    if (initialSearch && $('#opp-search')) {

        $('#opp-search').value = initialSearch;

        $('#opp-search').dispatchEvent(new Event('input'));
    }

})();