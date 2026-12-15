(() => {
    'use strict';

    // ==========================================
    // 1. DOM HELPERS AND APPLICATION STATE
    // ==========================================

    const $ = s => document.querySelector(s);

    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

    const today = new Date();

    let page = 'dashboard';
    let role = 'Student';
    let calMonth = today.getMonth();
    let calYear = today.getFullYear();


    // ==========================================
    // 2. DEFAULT / DEMO DATA
    // ==========================================

    const seedOpps = [
        [
            1,
            'Future Leaders Scholarship',
            'Bright Futures Foundation',
            'Scholarship',
            '$5,000',
            '2027-01-18',
            'Academic',
            'High School',
            '🏆',
            'Supporting ambitious students who demonstrate leadership, community involvement, and academic dedication.',
            'High school senior, 3.0+ GPA, short personal essay.'
        ],
        [
            2,
            'STEM Innovators Award',
            'NextGen Education',
            'Scholarship',
            '$2,500',
            '2027-01-22',
            'STEM',
            'High School',
            '🔬',
            'An award for students passionate about science, technology, engineering, and mathematics.',
            'Interest in a STEM field and a project or portfolio.'
        ],
        [
            3,
            'Community Impact Grant',
            'Community First',
            'Scholarship',
            '$1,500',
            '2027-02-05',
            'Community',
            'All Students',
            '🤝',
            'Recognizing students who make a positive difference in their local communities.',
            'Documented volunteer or community service experience.'
        ],
        [
            4,
            'Design & Creativity Scholarship',
            'Creative Futures',
            'Scholarship',
            '$3,000',
            '2027-02-14',
            'Arts',
            'College',
            '🎨',
            'For creative students pursuing graphic design, media, visual arts, or related studies.',
            'Portfolio of creative work and a short statement.'
        ],
        [
            5,
            'Junior Web Developer Intern',
            'PixelWorks Studio',
            'Internship',
            'Paid',
            '2027-01-28',
            'Technology',
            'College',
            '💻',
            'Work with a product team to develop web interfaces and learn professional development workflows.',
            'Basic HTML, CSS, JavaScript and willingness to learn.'
        ],
        [
            6,
            'Community Outreach Volunteer',
            'City Youth Network',
            'Volunteer',
            'Experience',
            '2027-02-20',
            'Community',
            'All Students',
            '🌱',
            'Help organize community events, connect families to resources, and build leadership skills.',
            'Interest in community service and reliable availability.'
        ],
        [
            7,
            'Engineering Career Internship',
            'Apex Engineering',
            'Internship',
            'Paid',
            '2027-03-15',
            'STEM',
            'College',
            '⚙️',
            'Explore engineering projects, collaborate with mentors, and gain hands-on workplace experience.',
            'Relevant coursework or demonstrated technical interest.'
        ],
        [
            8,
            'Future Educators Fellowship',
            'Learning Forward',
            'Scholarship',
            '$4,000',
            '2027-03-01',
            'Education',
            'All Students',
            '📚',
            'Encouraging future teachers and education advocates to build stronger learning communities.',
            'Interest in teaching, mentoring, or educational leadership.'
        ],
        [
            9,
            'Marketing & Communications Intern',
            'Northstar Media',
            'Internship',
            'Paid',
            '2027-02-25',
            'Business',
            'College',
            '📣',
            'Build experience in content strategy, digital campaigns, and communications.',
            'Strong writing skills and an interest in marketing.'
        ]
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
        [
            'Building a Standout Resume',
            'Career Preparation',
            'Learn how to create a clear, effective resume that highlights your experience.',
            '📄',
            '8 min read'
        ],
        [
            'Scholarship Application Guide',
            'Financial Aid',
            'Understand scholarship requirements and build stronger applications.',
            '🎓',
            '12 min read'
        ],
        [
            'Interview Preparation Toolkit',
            'Career Preparation',
            'Practice common questions and prepare to make a strong first impression.',
            '💬',
            '10 min read'
        ],
        [
            'College Planning Checklist',
            'College Preparation',
            'A practical guide to important milestones during your college search.',
            '📋',
            '6 min read'
        ],
        [
            'Financial Aid Explained',
            'Financial Aid',
            'Learn about grants, scholarships, work-study, and financial aid basics.',
            '💰',
            '9 min read'
        ],
        [
            'Finding Your Career Interests',
            'Career Exploration',
            'Exercises to help identify your strengths, interests, and possible career paths.',
            '🧭',
            '7 min read'
        ]
    ].map((x, i) => ({
        id: i,
        title: x[0],
        cat: x[1],
        desc: x[2],
        icon: x[3],
        time: x[4]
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


    // ==========================================
    // 3. LOCAL STORAGE AND SHARED UTILITIES
    // ==========================================

    function load(key, fallback) {
        try {
            let x = localStorage.getItem('openpath_' + key);
            return x ? JSON.parse(x) : fallback;
        }
        catch {
            return fallback;
        }
    }

    let opportunities = load('opps', seedOpps);
    let apps = load('apps', seedApps);
    let saved = load('saved', [2, 4]);

    let profile = load('profile', {
        name: 'Jordan Student',
        school: 'Westview High School',
        grade: '12th Grade',
        gpa: '3.7',
        interests: 'Technology, STEM, Community',
        skills: 'JavaScript, Communication, Leadership',
        goal: 'Computer Science'
    });

    let resources = load('resources', seedResources);
    let readGuides = load('read', []);

    function persist() {
        [
            ['opps', opportunities],
            ['apps', apps],
            ['saved', saved],
            ['profile', profile],
            ['resources', resources],
            ['read', readGuides]
        ].forEach(([k, v]) => {
            localStorage.setItem('openpath_' + k, JSON.stringify(v));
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


    // ==========================================
    // 4. NAVIGATION AND REUSABLE UI COMPONENTS
    // ==========================================

    function go(p) {
        page = p;

        document.querySelectorAll('.nav-btn[data-page]').forEach(b => {
            b.classList.toggle('active', b.dataset.page === p);
        });

        closeMenu();
        render();

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    function closeMenu() {
        $('#sidebar').classList.remove('open');
        $('#mobile-overlay').classList.remove('show');
        $('#menu-toggle').setAttribute('aria-expanded', 'false');
    }

    function head(k, t, d, action = '') {
        return `<div class="page-head"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p class="muted small">${d}</p></div>${action}</div>`;
    }

    function stat(i, l, n, s) {
        return `<div class="stat"><div class="row"><div class="stat-icon">${i}</div><span class="small muted">${s}</span></div><div class="stat-num">${n}</div><div class="stat-label">${l}</div></div>`;
    }

    function opCard(o) {
        return `<article class="op-card"><div class="row"><div class="op-icon">${o.icon}</div><button class="btn ghost save-btn" data-id="${o.id}" aria-label="${saved.includes(o.id) ? 'Unsave' : 'Save'} ${esc(o.title)}">${saved.includes(o.id) ? '♥' : '♡'}</button></div><div><span class="badge ${o.type === 'Scholarship' ? 'purple' : o.type === 'Volunteer' ? 'green' : ''}">${esc(o.type)}</span> <span class="badge">${esc(o.category)}</span></div><div class="op-title">${esc(o.title)}</div><div class="small muted">${esc(o.org)}</div><div class="row small"><strong>${esc(o.amount)}</strong><span class="muted">Due ${fmt(o.deadline)}</span></div><div class="small muted">${esc(o.level)}</div><div class="row" style="margin-top:auto"><button class="btn secondary detail-btn" data-id="${o.id}">View details</button><button class="btn track-btn" data-id="${o.id}">Track it +</button></div></article>`;
    }

    function cards(list) {
        return list.length
            ? list.map(opCard).join('')
            : '<div class="empty">No opportunities match your search. Try changing your filters.</div>';
    }


    // ==========================================
    // 5. PAGE CONTENT RENDERERS
    // ==========================================

    // Dashboard
    function dashboard() {
        let next = [...opportunities]
            .sort((a, b) => a.deadline.localeCompare(b.deadline))
            .slice(0, 3);

        return `${head('STUDENT WORKSPACE', 'Welcome back, ' + esc(profile.name.split(' ')[0]) + '! 👋', 'Your next opportunity could be one click away.')}<section class="hero"><div class="eyebrow" style="color:#70dcf5">YOUR FUTURE STARTS HERE</div><h2>Your path. Your future.</h2><p>Discover scholarships, internships, and career opportunities — all in one place.</p><button class="btn" style="background:#22b9e9;color:#082b48" data-go="explore">Find your next opportunity →</button></section><div class="grid stats">${stat('✦', 'Saved opportunities', saved.length, 'Your shortlist')}${stat('☷', 'Applications tracked', apps.length, 'Across all stages')}${stat('◷', 'Upcoming deadlines', apps.filter(a => daysLeft(a.deadline) >= 0 && daysLeft(a.deadline) <= 30).length, 'Next 30 days')}${stat('↗', 'Profile completion', '75%', 'Keep improving')}</div><div class="grid wide-narrow section"><section><div class="row"><h2>Recommended for you</h2><button class="btn ghost" data-go="explore">View all →</button></div><div class="grid two" style="margin-top:12px">${cards(opportunities.slice(0, 2))}</div></section><section><div class="row"><h2>Upcoming deadlines</h2><button class="btn ghost" data-go="calendar">Calendar →</button></div><div class="card" style="margin-top:12px">${next.map(o => `<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)"><div><strong class="small">${esc(o.title)}</strong><div class="muted small">${fmt(o.deadline)}</div></div><span class="badge ${daysLeft(o.deadline) <= 14 ? 'orange' : ''}">${daysLeft(o.deadline)} days</span></div>`).join('')}</div><div class="card section" style="margin-top:14px"><h3>Profile strength</h3><div class="row"><strong>75% complete</strong><span class="small muted">Keep going!</span></div><div class="progress" style="margin:10px 0"><span style="width:75%"></span></div><button class="btn secondary" data-go="profile">Improve my profile</button></div></section></div><div class="section"><h2>Quick access</h2><div class="grid four" style="margin-top:12px">${[['🎓', 'Scholarships', 'scholarships'], ['💼', 'Internships', 'careers'], ['📚', 'Resources', 'resources'], ['🧭', 'Career paths', 'pathways']].map(x => `<button class="card" style="text-align:left" data-go="${x[2]}"><div style="font-size:23px">${x[0]}</div><strong>${x[1]}</strong><div class="small muted">Explore →</div></button>`).join('')}</div></div>`;
    }

    // Explore opportunities
    function explore(type = 'All') {
        return `${head('DISCOVER', 'Explore opportunities', 'Find scholarships, internships, volunteer roles, and more.')}<div class="filters"><input class="field" id="opp-search" placeholder="Search title, organization, keyword…" style="flex:2"><select class="field" id="opp-type"><option>All</option><option ${type === 'Scholarship' ? 'selected' : ''}>Scholarship</option><option ${type === 'Internship' ? 'selected' : ''}>Internship</option><option>Volunteer</option></select><select class="field" id="opp-cat"><option>All categories</option>${['Academic', 'STEM', 'Community', 'Arts', 'Technology', 'Education', 'Business', 'Healthcare', 'Engineering'].map(c => `<option>${c}</option>`).join('')}</select><select class="field" id="opp-level"><option>All levels</option><option>High School</option><option>College</option><option>All Students</option></select></div><div class="row small muted"><span id="opp-count">${opportunities.length} opportunities found</span><button class="btn ghost" id="clear-filter">Clear filters</button></div><div class="grid three section" id="opp-results">${cards(type === 'All' ? opportunities : opportunities.filter(o => o.type === type))}</div>`;
    }

    // Application tracker rows
    function appRows(filter = 'All statuses') {
        let rows = apps.filter(a => filter === 'All statuses' || a.status === filter);

        return rows.map(a => `<tr><td><strong>${esc(a.title)}</strong><div class="muted small">${esc(a.org)}</div></td><td>${fmt(a.deadline)}</td><td><select class="field status-change" data-id="${a.id}" style="min-width:120px">${['Not Started', 'In Progress', 'Submitted', 'Accepted', 'Rejected'].map(s => `<option ${a.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td><td><input class="field note-change" data-id="${a.id}" value="${esc(a.note)}" placeholder="Add a note…" style="min-width:130px"></td><td><button class="btn danger delete-app" data-id="${a.id}">Remove</button></td></tr>`).join('') || '<tr><td colspan="5">No applications in this category.</td></tr>';
    }

    // Application tracker page
    function tracker() {
        return `${head('MY PROGRESS', 'Application tracker', 'Keep every application organized from first step to final decision.', '<button class="btn" id="add-app">＋ Add application</button>')}<div class="grid stats">${stat('◷', 'Not started', apps.filter(a => a.status === 'Not Started').length, 'To begin')}${stat('✎', 'In progress', apps.filter(a => a.status === 'In Progress').length, 'Being prepared')}${stat('✓', 'Submitted', apps.filter(a => a.status === 'Submitted').length, 'Awaiting response')}${stat('★', 'Accepted', apps.filter(a => a.status === 'Accepted').length, 'Congratulations')}</div><div class="card"><div class="row"><h2>Your applications</h2><select id="tracker-filter" class="field" style="width:auto"><option>All statuses</option>${['Not Started', 'In Progress', 'Submitted', 'Accepted', 'Rejected'].map(s => `<option>${s}</option>`).join('')}</select></div><div class="table-wrap section"><table><thead><tr><th>Opportunity</th><th>Deadline</th><th>Status</th><th>Notes</th><th>Action</th></tr></thead><tbody id="app-rows">${appRows()}</tbody></table></div></div>`;
    }

    // Deadline calendar
    function calendar() {
        let first = new Date(calYear, calMonth, 1).getDay();
        let count = new Date(calYear, calMonth + 1, 0).getDate();

        let names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        let cells = names.map(n =>
            `<div class="small muted" style="text-align:center;padding:7px">${n}</div>`
        ).join('');

        for (let i = 0; i < first; i++) {
            cells += '<div></div>';
        }

        for (let d = 1; d <= count; d++) {
            let key = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

            let events = opportunities.filter(o => o.deadline === key);

            let is = key === `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

            cells += `<div class="day ${is ? 'today' : ''}"><strong>${d}</strong>${events.map(o => `<span class="day-event" title="${esc(o.title)}">● ${esc(o.title)}</span>`).join('')}</div>`;
        }

        return `${head('STAY ON TRACK', 'Deadline calendar', 'See important dates and plan your next steps.')}<div class="card"><div class="row"><button class="btn secondary" id="prev-month">←</button><h2>${new Date(calYear, calMonth).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2><button class="btn secondary" id="next-month">→</button></div><div class="calendar section" style="margin-top:15px">${cells}</div></div><div class="card section"><h2>Upcoming opportunity deadlines</h2>${[...opportunities].sort((a, b) => a.deadline.localeCompare(b.deadline)).map(o => `<div class="row" style="padding:11px 0;border-bottom:1px solid var(--line)"><div><strong>${esc(o.title)}</strong><div class="small muted">${esc(o.org)}</div></div><span class="badge">${fmt(o.deadline)}</span></div>`).join('')}</div>`;
    }


    // Resource cards
    function resourceCards(list) {
        return list.map(r => `<div class="card"><div class="resource-icon">${r.icon}</div><span class="badge" style="margin-top:12px">${esc(r.cat)}</span><h3 style="margin-top:9px">${esc(r.title)}</h3><p class="muted small">${esc(r.desc)}</p><div class="row" style="margin-top:13px"><span class="small muted">${r.time || 'Guide'}</span><button class="btn secondary read-resource" data-id="${r.id}">${readGuides.includes(r.id) ? 'Read again' : 'Read guide'} →</button></div></div>`).join('') || '<div class="empty">No resources found.</div>';
    }


    // Resource library page
    function resourcePage() {
        return `${head('LEARN & PREPARE', 'Resource library', 'Guides and tools to help you take your next step.')}<div class="filters"><input class="field" id="resource-search" placeholder="Search learning resources…" style="flex:2"><select class="field" id="resource-cat"><option>All categories</option>${[...new Set(resources.map(r => r.cat))].map(c => `<option>${esc(c)}</option>`).join('')}</select></div><div class="grid three" id="resource-results">${resourceCards(resources)}</div>`;
    }


    // Career pathway cards
    function pathCards(list) {
        return list.map((p, i) => `<div class="card"><div class="resource-icon">${p.icon}</div><span class="badge" style="margin-top:12px">${esc(p.cat)}</span><h3 style="margin-top:9px">${esc(p.name)}</h3><p class="muted small">${esc(p.desc)}</p><button class="btn secondary path-detail" data-index="${careerPaths.indexOf(p)}">Explore pathway →</button></div>`).join('') || '<div class="empty">No career paths found.</div>';
    }


    // Career pathways page
    function pathways() {
        return `${head('PLAN YOUR FUTURE', 'Career pathways', 'Explore careers, understand requirements, and map your next steps.')}<div class="filters"><input class="field" id="path-search" placeholder="Search careers or skills…"></div><div class="grid three" id="path-results">${pathCards(careerPaths)}</div>`;
    }


    // Student profile page
    function profilePage() {
        return `${head('PERSONAL PROFILE', 'My profile & skills', 'Help OpenPath find opportunities that fit your goals.')}<div class="grid wide-narrow section"><div class="card"><h2>Student information</h2><form id="profile-form" class="grid two section"><div><label>Full name</label><input class="field" name="name" value="${esc(profile.name)}" required></div><div><label>School</label><input class="field" name="school" value="${esc(profile.school)}"></div><div><label>Grade / year</label><input class="field" name="grade" value="${esc(profile.grade)}"></div><div><label>GPA (optional)</label><input class="field" name="gpa" value="${esc(profile.gpa)}"></div><div style="grid-column:1/-1"><label>Interests</label><input class="field" name="interests" value="${esc(profile.interests)}"></div><div style="grid-column:1/-1"><label>Skills</label><textarea class="field" name="skills" rows="3">${esc(profile.skills)}</textarea></div><div style="grid-column:1/-1"><label>Career goal</label><input class="field" name="goal" value="${esc(profile.goal)}"></div><button class="btn">Save profile</button></form></div><div class="card"><div style="text-align:center;padding:14px"><div class="avatar" style="height:66px;width:66px;margin:auto;font-size:21px">${esc(profile.name.split(' ').map(s => s[0]).join('').slice(0, 2))}</div><h2 style="margin-top:12px">${esc(profile.name)}</h2><p class="small muted">${esc(profile.school)} · ${esc(profile.grade)}</p><span class="badge green">Profile active</span></div><h3>Interests</h3><p class="small muted">${esc(profile.interests)}</p><h3>Skills</h3><div class="wrap">${profile.skills.split(',').map(s => `<span class="badge">${esc(s.trim())}</span>`).join('')}</div><h3 style="margin-top:20px">Career goal</h3><p class="small">${esc(profile.goal)}</p><div class="section"><div class="row"><strong>Profile completion</strong><strong>75%</strong></div><div class="progress"><span style="width:75%"></span></div></div></div></div>`;
    }


    // Settings page
    function settings() {
        return `${head('PREFERENCES', 'Settings', 'Manage your OpenPath experience.')}<div class="card section"><h2>Notifications</h2><p class="muted small">Choose which updates you want to see in this demo.</p>${[['Deadline reminders', 'Get alerts about upcoming application deadlines.'], ['New opportunity suggestions', 'See newly added opportunities that match your interests.'], ['Application updates', 'Keep track of changes to your application status.']].map(x => `<div class="row" style="padding:14px 0;border-bottom:1px solid var(--line)"><div><strong>${x[0]}</strong><div class="small muted">${x[1]}</div></div><input type="checkbox" class="setting-check" checked aria-label="${x[0]}"></div>`).join('')}<div class="section"><h3>Demo data</h3><p class="small muted">Your changes are saved in this browser using local storage.</p><button class="btn secondary" id="reset-demo">Reset demo data</button></div></div>`;
    }


    // Administrator dashboard
    function admin() {
        return `${head('PLATFORM MANAGEMENT', 'Administrator dashboard', 'Manage listings and review the platform.', '<button class="btn" id="admin-add">＋ Add opportunity</button>')}<div class="grid stats">${stat('◉', 'Sample student accounts', '128', 'Illustrative')}${stat('✦', 'Opportunity listings', opportunities.length, 'Current listings')}${stat('☷', 'Tracked applications', apps.length, 'Sample records')}${stat('♧', 'Pending reviews', '4', 'Demo queue')}</div><div class="grid wide-narrow section"><div class="card"><h2>Opportunity management</h2><p class="small muted">Add new listings or remove existing listings.</p><div class="table-wrap section"><table><thead><tr><th>Listing</th><th>Type</th><th>Action</th></tr></thead><tbody>${opportunities.map(o => `<tr><td>${esc(o.title)}</td><td>${esc(o.type)}</td><td><button class="btn danger remove-opp" data-id="${o.id}">Remove</button></td></tr>`).join('')}</tbody></table></div></div><div class="card"><h2>Platform overview</h2><p class="muted small">Illustrative activity metrics for the prototype.</p>${[['Student profiles', 72], ['Scholarships', 55], ['Internships', 38], ['Resource guides', 85]].map(x => `<div style="margin:17px 0"><div class="row small"><strong>${x[0]}</strong><span>${x[1]}%</span></div><div class="progress" style="margin-top:7px"><span style="width:${x[1]}%"></span></div></div>`).join('')}<span class="badge orange">Demo administrator mode</span></div></div>`;
    }


    // ==========================================
    // 6. MAIN PAGE RENDERING
    // ==========================================

    function render() {
        let views = {
            dashboard,
            explore,
            scholarships: () => explore('Scholarship'),
            careers: () => explore('Internship'),
            tracker,
            calendar,
            resources: resourcePage,
            pathways,
            profile: profilePage,
            settings,
            admin
        };

        $('#content').innerHTML = (views[page] || dashboard)();

        $('#role-label').textContent = role + ' view';

        $('#role-toggle').innerHTML = `<span class="nav-ico">⇄</span>Switch to ${role === 'Student' ? 'Administrator' : 'Student'}`;

        $('#avatar').textContent = profile.name
            .split(' ')
            .map(s => s[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();

        bind();
    }


    // ==========================================
    // 7. MODALS AND OPPORTUNITY ACTIONS
    // ==========================================

    function modal(title, body) {
        $('#overlay').innerHTML = `<div class="modal-back" id="modal-back"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><h2>${title}</h2><button class="btn secondary" id="close-modal" aria-label="Close">✕</button></div><div class="section">${body}</div></div></div>`;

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
            `<span class="badge">${esc(o.type)}</span> <span class="badge">${esc(o.category)}</span><p class="muted">${esc(o.org)}</p><h2 style="font-size:23px;margin:15px 0">${esc(o.amount)}</h2><p>${esc(o.desc)}</p><h3>Eligibility and requirements</h3><p class="muted">${esc(o.requirements)}</p><div class="card"><strong>Application deadline</strong><p>${fmt(o.deadline)}</p><span class="badge orange">${daysLeft(o.deadline)} days remaining</span></div><div class="wrap section"><button class="btn" id="modal-track">＋ Add to tracker</button><button class="btn secondary" id="modal-save">${saved.includes(o.id) ? '♥ Saved' : '♡ Save opportunity'}</button></div>`
        );

        $('#modal-track').onclick = () => {
            addToTracker(o);
            $('#overlay').innerHTML = '';
            toast('Added to your application tracker');
        };

        $('#modal-save').onclick = () => toggleSave(o.id);
    }


    function toggleSave(id) {
        saved = saved.includes(+id)
            ? saved.filter(x => x !== +id)
            : [...saved, +id];

        persist();
        render();

        toast(saved.includes(+id)
            ? 'Opportunity saved'
            : 'Removed from saved opportunities');
    }


    function addToTracker(o) {
        if (!apps.some(a => a.title === o.title)) {
            apps.push({
                id: Date.now(),
                title: o.title,
                org: o.org,
                status: 'Not Started',
                deadline: o.deadline,
                note: ''
            });

            persist();
        }
    }

    // ==========================================
    // 8. PAGE-SPECIFIC EVENT BINDINGS
    // ==========================================

    function bind() {

        // Navigation buttons inside page content
        $('#content').querySelectorAll('[data-go]').forEach(b => {
            b.onclick = () => go(b.dataset.go);
        });


        // Save opportunity buttons
        $('#content').querySelectorAll('.save-btn').forEach(b => {
            b.onclick = () => toggleSave(+b.dataset.id);
        });


        // Opportunity detail buttons
        $('#content').querySelectorAll('.detail-btn').forEach(b => {
            b.onclick = () => detail(b.dataset.id);
        });


        // Add opportunity to application tracker
        $('#content').querySelectorAll('.track-btn').forEach(b => {
            b.onclick = () => {
                let o = opportunities.find(x => x.id === +b.dataset.id);

                addToTracker(o);
                toast('Added to your application tracker');
            };
        });


        // Opportunity search and filters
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


        // Bind buttons inside opportunity cards
        function bindCards() {
            $('#content').querySelectorAll('.save-btn').forEach(b => {
                b.onclick = () => toggleSave(+b.dataset.id);
            });

            $('#content').querySelectorAll('.detail-btn').forEach(b => {
                b.onclick = () => detail(b.dataset.id);
            });

            $('#content').querySelectorAll('.track-btn').forEach(b => {
                b.onclick = () => {
                    addToTracker(opportunities.find(x => x.id === +b.dataset.id));
                    toast('Added to your application tracker');
                };
            });
        }


        // Application tracker filter
        if ($('#tracker-filter')) {
            $('#tracker-filter').onchange = () => {
                $('#app-rows').innerHTML = appRows($('#tracker-filter').value);
                bindRows();
            };
        }


        // Bind application tracker controls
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


        // Add application button
        if ($('#add-app')) {
            $('#add-app').onclick = () => {
                modal(
                    'Add an application',
                    `<form id="new-app-form" class="grid"><div><label>Opportunity name</label><input class="field" name="title" required></div><div><label>Organization</label><input class="field" name="org" required></div><div><label>Deadline</label><input class="field" type="date" name="deadline" required></div><div><label>Status</label><select class="field" name="status"><option>Not Started</option><option>In Progress</option><option>Submitted</option></select></div><button class="btn">Save application</button></form>`
                );

                $('#new-app-form').onsubmit = e => {
                    e.preventDefault();

                    let d = Object.fromEntries(new FormData(e.target));

                    apps.push({
                        ...d,
                        id: Date.now(),
                        note: ''
                    });

                    persist();
                    $('#overlay').innerHTML = '';

                    render();
                    toast('Application created');
                };
            };
        }


        // Calendar month navigation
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


        // Resource search and category filter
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


        // Resource guide buttons
        function bindResources() {
            $('#content').querySelectorAll('.read-resource').forEach(b => {
                b.onclick = () => {
                    let r = resources.find(x => x.id === +b.dataset.id);

                    if (!r) return;

                    modal(
                        esc(r.title),
                        `<span class="badge">${esc(r.cat)}</span><p>${esc(r.desc)}</p><h3>What you'll learn</h3><p class="muted">This practical guide includes prompts and a checklist to help you prepare for your next opportunity.</p><div class="card"><strong>Suggested next steps</strong><ul class="small muted"><li>Review your current experience and goals.</li><li>Identify one action you can complete this week.</li><li>Save useful notes and revisit your progress.</li></ul></div><button class="btn" id="guide-done">${readGuides.includes(r.id) ? 'Completed ✓' : 'Mark as read ✓'}</button>`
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


        // Career pathway search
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


        // Career pathway detail buttons
        function bindPaths() {
            $('#content').querySelectorAll('.path-detail').forEach(b => {
                b.onclick = () => {
                    let p = careerPaths[+b.dataset.index];

                    modal(
                        esc(p.name),
                        `<span class="badge">${esc(p.cat)}</span><p>${esc(p.desc)}</p><h3>Useful skills</h3><p class="muted">${esc(p.skills)}</p><h3>Possible pathway</h3><p class="muted">${esc(p.steps)}</p><h3>Education and preparation</h3><p class="muted">${esc(p.education)}</p><button class="btn" id="path-save">Save career interest</button>`
                    );

                    $('#path-save').onclick = () => {
                        profile.goal = p.name;

                        persist();
                        $('#overlay').innerHTML = '';

                        toast('Career goal saved to your profile');
                    };
                };
            });
        }


        // Profile form
        if ($('#profile-form')) {
            $('#profile-form').onsubmit = e => {
                e.preventDefault();

                profile = Object.fromEntries(new FormData(e.target));

                persist();
                render();

                toast('Profile saved successfully');
            };
        }


        // Reset demo data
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


        // Administrator: add opportunity
        if ($('#admin-add')) {
            $('#admin-add').onclick = () => {
                modal(
                    'Create opportunity',
                    `<form id="new-opp-form" class="grid"><div><label>Opportunity title</label><input class="field" name="title" required></div><div><label>Organization</label><input class="field" name="org" required></div><div><label>Type</label><select class="field" name="type"><option>Scholarship</option><option>Internship</option><option>Volunteer</option></select></div><div><label>Amount / benefit</label><input class="field" name="amount" placeholder="$1,000 or Paid"></div><div><label>Deadline</label><input class="field" name="deadline" type="date" required></div><div><label>Category</label><input class="field" name="category" value="Academic"></div><div><label>Description</label><textarea class="field" name="desc" rows="3"></textarea></div><div><label>Requirements</label><input class="field" name="requirements"></div><button class="btn">Publish listing</button></form>`
                );

                $('#new-opp-form').onsubmit = e => {
                    e.preventDefault();

                    let d = Object.fromEntries(new FormData(e.target));

                    opportunities.push({
                        ...d,
                        id: Date.now(),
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


        // Administrator: remove opportunity
        $('#content').querySelectorAll('.remove-opp').forEach(b => {
            b.onclick = () => {
                opportunities = opportunities.filter(o => o.id !== +b.dataset.id);

                persist();
                render();

                toast('Listing removed');
            };
        });
    }


    // ==========================================
    // 9. GLOBAL EVENT LISTENERS
    // ==========================================

    // Main navigation
    $('#nav').addEventListener('click', e => {
        let b = e.target.closest('[data-page]');

        if (b) {
            go(b.dataset.page);
        }
    });


    // Mobile menu toggle
    $('#menu-toggle').onclick = () => {
        let open = $('#sidebar').classList.toggle('open');

        $('#mobile-overlay').classList.toggle('show', open);
        $('#menu-toggle').setAttribute('aria-expanded', String(open));
    };

    $('#mobile-overlay').onclick = closeMenu;


    // Student / administrator role toggle
    $('#role-toggle').onclick = () => {
        role = role === 'Student' ? 'Administrator' : 'Student';

        toast('Switched to ' + role + ' demo view');

        go(role === 'Administrator' ? 'admin' : 'dashboard');
    };


    // Global search
    $('#global-go').onclick = () => {
        let q = $('#global-search').value.trim();

        go('explore');

        setTimeout(() => {
            if ($('#opp-search')) {
                $('#opp-search').value = q;
                $('#opp-search').dispatchEvent(new Event('input'));
            }
        }, 0);
    };

    $('#global-search').addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            $('#global-go').click();
        }
    });


    // Notifications
    $('#notifications').onclick = () => modal(
        'Notifications',
        `<div style="padding:12px 0;border-bottom:1px solid var(--line)">♧ Your saved STEM Innovators Award deadline is approaching.</div><div style="padding:12px 0;border-bottom:1px solid var(--line)">♧ Complete your profile to improve opportunity matches.</div><div style="padding:12px 0">♧ New career preparation resources are available.</div><button class="btn secondary section" id="clear-notices">Mark all as read</button>`
    ), setTimeout(() => {
        if ($('#clear-notices')) {
            $('#clear-notices').onclick = () => {
                $('#overlay').innerHTML = '';
                $('#notif-count').textContent = '0';

                toast('Notifications cleared');
            };
        }
    }, 0);


    // ==========================================
    // 10. INITIALIZE APPLICATION
    // ==========================================

    render();

})();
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

    let role = localStorage.getItem('openpath_role') || 'Student';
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
        time: x[4]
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


    /* ============================== STORAGE & UTILITIES ============================== */

    function load(key, fallback) {
        try {
            let x = localStorage.getItem('openpath_' + key);
            return x ? JSON.parse(x) : fallback;
        } catch {
            return fallback;
        }
    }

    let opportunities = load('opps', seedOpps);
    let apps = load('apps', seedApps);
    let saved = load('saved', [2, 4]);

    let profile = load('profile', {
        name: 'Jordan Student',
        school: 'Westview High School',
        grade: '12th Grade',
        gpa: '3.7',
        interests: 'Technology, STEM, Community',
        skills: 'JavaScript, Communication, Leadership',
        goal: 'Computer Science'
    });

    let resources = load('resources', seedResources);
    let readGuides = load('read', []);

    function persist() {
        [
            ['opps', opportunities],
            ['apps', apps],
            ['saved', saved],
            ['profile', profile],
            ['resources', resources],
            ['read', readGuides]
        ].forEach(([k, v]) => {
            localStorage.setItem('openpath_' + k, JSON.stringify(v));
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
            scholarships: 'scholarships.html',
            careers: 'careers.html',
            tracker: 'tracker.html',
            calendar: 'calendar.html',
            resources: 'resources.html',
            pathways: 'pathways.html',
            profile: 'profile.html',
            settings: 'settings.html',
            admin: 'admin.html'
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

                    <button class="btn track-btn" data-id="${o.id}">
                        Track it +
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
        let next = [...opportunities]
            .sort((a, b) => a.deadline.localeCompare(b.deadline))
            .slice(0, 3);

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
                ${stat('◷', 'Upcoming deadlines', apps.filter(a => daysLeft(a.deadline) >= 0 && daysLeft(a.deadline) <= 30).length, 'Next 30 days')}
                ${stat('↗', 'Profile completion', '75%', 'Keep improving')}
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
                        ${next.map(o => `
                            <div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)">
                                <div>
                                    <strong class="small">${esc(o.title)}</strong>
                                    <div class="muted small">${fmt(o.deadline)}</div>
                                </div>

                                <span class="badge ${daysLeft(o.deadline) <= 14 ? 'orange' : ''}">
                                    ${daysLeft(o.deadline)} days
                                </span>
                            </div>
                        `).join('')}
                    </div>

                    <div class="card section" style="margin-top:14px">
                        <h3>Profile strength</h3>

                        <div class="row">
                            <strong>75% complete</strong>
                            <span class="small muted">Keep going!</span>
                        </div>

                        <div class="progress" style="margin:10px 0">
                            <span style="width:75%"></span>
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
                        ['🎓', 'Scholarships', 'scholarships'],
                        ['💼', 'Internships', 'careers'],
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

    function appRows(filter = 'All statuses') {
        let rows = apps.filter(a =>
            filter === 'All statuses' || a.status === filter
        );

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

                    <select id="tracker-filter" class="field" style="width:auto">
                        <option>All statuses</option>
                        ${[
                            'Not Started',
                            'In Progress',
                            'Submitted',
                            'Accepted',
                            'Rejected'
                        ].map(s => `<option>${s}</option>`).join('')}
                    </select>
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

            let events = opportunities.filter(o => o.deadline === key);

            let is = key === `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

            cells += `
                <div class="day ${is ? 'today' : ''}">
                    <strong>${d}</strong>

                    ${events.map(o => `
                        <span class="day-event" title="${esc(o.title)}">
                            ● ${esc(o.title)}
                        </span>
                    `).join('')}
                </div>
            `;
        }

        return `
            ${head(
                'STAY ON TRACK',
                'Deadline calendar',
                'See important dates and plan your next steps.'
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

                ${[...opportunities]
                    .sort((a, b) => a.deadline.localeCompare(b.deadline))
                    .map(o => `
                        <div class="row" style="padding:11px 0;border-bottom:1px solid var(--line)">
                            <div>
                                <strong>${esc(o.title)}</strong>
                                <div class="small muted">${esc(o.org)}</div>
                            </div>

                            <span class="badge">${fmt(o.deadline)}</span>
                        </div>
                    `).join('')}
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
                        ${readGuides.includes(r.id) ? 'Read again' : 'Read guide'} →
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
                'Guides and tools to help you take your next step.'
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
                'Explore careers, understand requirements, and map your next steps.'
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
                            <strong>75%</strong>
                        </div>

                        <div class="progress">
                            <span style="width:75%"></span>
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
                            checked
                            aria-label="${x[0]}"
                        >
                    </div>
                `).join('')}

                <div class="section">
                    <h3>Demo data</h3>

                    <p class="small muted">
                        Your changes are saved in this browser using local storage.
                    </p>

                    <button class="btn secondary" id="reset-demo">
                        Reset demo data
                    </button>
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
                                        <td>${esc(o.title)}</td>
                                        <td>${esc(o.type)}</td>

                                        <td>
                                            <button class="btn danger remove-opp" data-id="${o.id}">
                                                Remove
                                            </button>
                                        </td>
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
            scholarships: () => explore('Scholarship'),
            careers: () => explore('Internship'),
            tracker,
            calendar,
            resources: resourcePage,
            pathways,
            profile: profilePage,
            settings,
            admin
        };

        $('#content').innerHTML = (views[page] || dashboard)();

        document.querySelectorAll('.nav-btn[data-page]').forEach(link => {
            link.classList.toggle('active', link.dataset.page === page);
        });

        $('#role-label').textContent = role + ' view';

        $('#role-toggle').innerHTML = `
            <span class="nav-ico">⇄</span>
            Switch to ${role === 'Student' ? 'Administrator' : 'Student'}
        `;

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
                        ＋ Add to tracker
                    </button>

                    <button class="btn secondary" id="modal-save">
                        ${saved.includes(o.id) ? '♥ Saved' : '♡ Save opportunity'}
                    </button>
                </div>
            `
        );

        $('#modal-track').onclick = () => {
            addToTracker(o);
            $('#overlay').innerHTML = '';
            toast('Added to your application tracker');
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
                note: ''
            });

            persist();
        }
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

                addToTracker(o);
                toast('Added to your application tracker');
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
                    addToTracker(
                        opportunities.find(x => x.id === +b.dataset.id)
                    );

                    toast('Added to your application tracker');
                };
            });
        }


        /* Application tracker */

        if ($('#tracker-filter')) {
            $('#tracker-filter').onchange = () => {
                $('#app-rows').innerHTML = appRows($('#tracker-filter').value);
                bindRows();
            };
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
                        note: ''
                    });

                    persist();

                    $('#overlay').innerHTML = '';

                    render();

                    toast('Application created');
                };
            };
        }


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

                            <h3>What you'll learn</h3>

                            <p class="muted">
                                This practical guide includes prompts and a checklist
                                to help you prepare for your next opportunity.
                            </p>

                            <div class="card">
                                <strong>Suggested next steps</strong>

                                <ul class="small muted">
                                    <li>Review your current experience and goals.</li>
                                    <li>Identify one action you can complete this week.</li>
                                    <li>Save useful notes and revisit your progress.</li>
                                </ul>
                            </div>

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

                            <button class="btn" id="path-save">
                                Save career interest
                            </button>
                        `
                    );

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


        /* Administrator: remove opportunity */

        $('#content').querySelectorAll('.remove-opp').forEach(b => {

            b.onclick = () => {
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


    /* Switch between student and administrator */

    $('#role-toggle').onclick = () => {

        role = role === 'Student'
            ? 'Administrator'
            : 'Student';

        localStorage.setItem('openpath_role', role);

        go(role === 'Administrator' ? 'admin' : 'dashboard');
    };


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


    /* Notifications */

    $('#notifications').onclick = () => {

        modal(
            'Notifications',
            `
                <div style="padding:12px 0;border-bottom:1px solid var(--line)">
                    ♧ Your saved STEM Innovators Award deadline is approaching.
                </div>

                <div style="padding:12px 0;border-bottom:1px solid var(--line)">
                    ♧ Complete your profile to improve opportunity matches.
                </div>

                <div style="padding:12px 0">
                    ♧ New career preparation resources are available.
                </div>

                <button class="btn secondary section" id="clear-notices">
                    Mark all as read
                </button>
            `
        );

        setTimeout(() => {

            if ($('#clear-notices')) {

                $('#clear-notices').onclick = () => {

                    $('#overlay').innerHTML = '';

                    $('#notif-count').textContent = '0';

                    toast('Notifications cleared');
                };
            }

        }, 0);
    };


    /* ============================== INITIAL PAGE LOAD ============================== */

    render();

    const initialSearch = new URLSearchParams(window.location.search).get('q');

    if (initialSearch && $('#opp-search')) {

        $('#opp-search').value = initialSearch;

        $('#opp-search').dispatchEvent(new Event('input'));
    }

})();