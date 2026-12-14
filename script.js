
'use strict';

/* =========================================
   APPLICATION CONFIGURATION
   ========================================= */

const KEY = 'iiitd-resume-v2';

const schema = {

    personal: [
        ['name', 'Full name'],
        ['degree', 'Degree / branch'],
        ['college', 'College'],
        ['email', 'Email'],
        ['phone', 'Phone'],
        ['github', 'GitHub URL'],
        ['linkedin', 'LinkedIn URL']
    ],

    education: [
        ['title', 'Institution'],
        ['date', 'Dates'],
        ['subtitle', 'Degree / qualification'],
        ['gradeLabel', 'Grade label'],
        ['grade', 'Grade value']
    ],

    skills: [
        ['languages', 'Programming languages'],
        ['technologies', 'Technologies'],
        ['tools', 'Tools'],
        ['coursework', 'Relevant coursework']
    ],

    projects: [
        ['title', 'Project name'],
        ['date', 'Dates'],
        ['link', 'Project URL'],
        ['subtitle', 'Technologies'],
        ['bullets', 'Bullet points (one per line)', 'textarea']
    ],

    experience: [
        ['title', 'Organization'],
        ['date', 'Dates'],
        ['subtitle', 'Role'],
        ['bullets', 'Bullet points (one per line)', 'textarea']
    ],

    achievements: [
        ['bullets', 'Achievements (one per line)', 'textarea']
    ],

    responsibility: [
        ['title', 'Position / organization'],
        ['date', 'Dates'],
        ['bullets', 'Bullet points (one per line)', 'textarea']
    ]

};


const titles = {
    personal: 'Personal information',
    education: 'Education',
    skills: 'Technical skills',
    projects: 'Projects',
    experience: 'Experience',
    achievements: 'Achievements',
    responsibility: 'Positions of responsibility'
};


const repeated = new Set([
    'education',
    'projects',
    'experience',
    'responsibility'
]);


/* =========================================
   INITIAL DATA
   ========================================= */

function blank(k) {

    const obj = Object.fromEntries(
        schema[k].map(([f]) => [f, ''])
    );

    if (k === 'education') {
        obj.gradeLabel = 'CGPA';
    }

    return obj;

}


function blankCustomEntry() {

    return {
        title: '',
        date: '',
        subtitle: '',
        link: '',
        bullets: ''
    };

}


function defaults() {

    return {

        personal: {
            ...blank('personal'),
            degree: 'B.Tech - Computer Science and Engineering',
            college: 'IIIT Delhi'
        },

        education: [
            {
                ...blank('education'),
                title: 'IIIT Delhi'
            }
        ],

        skills: blank('skills'),

        projects: [
            blank('projects')
        ],

        experience: [],

        achievements: blank('achievements'),

        responsibility: [],

        customSections: []

    };

}


/* =========================================
   VALIDATE AND MIGRATE SAVED DATA
   ========================================= */

function normalize(raw) {

    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        throw Error('Invalid resume data');
    }

    const clean = (k, obj) => {

        const result = Object.fromEntries(

            schema[k].map(([f]) => [
                f,
                typeof obj?.[f] === 'string' ? obj[f] : ''
            ])

        );


        // Support old Version 2.0 grade fields

        if (k === 'education') {

            if (!result.gradeLabel) {

                const match = result.grade.match(
                    /^(CGPA|GPA|Grade|Percentage|Marks)\s*:\s*/i
                );

                if (match) {

                    const labels = {
                        cgpa: 'CGPA',
                        gpa: 'GPA',
                        grade: 'Grade',
                        percentage: 'Percentage',
                        marks: 'Marks'
                    };

                    result.gradeLabel =
                        labels[match[1].toLowerCase()];

                    result.grade =
                        result.grade.slice(match[0].length);

                } else {

                    result.gradeLabel =
                        result.grade.includes('%')
                            ? 'Percentage'
                            : 'CGPA';

                }

            }

            

        }

        return result;

    };


    const result = Object.fromEntries(

        Object.keys(schema).map(k => [

            k,

            repeated.has(k)

                ? (
                    Array.isArray(raw[k])
                        ? raw[k].slice(0, 100).map(x => clean(k, x))
                        : []
                )

                : clean(k, raw[k])

        ])

    );


    // Restore custom sections

    result.customSections = Array.isArray(raw.customSections)

        ? raw.customSections.slice(0, 100).map(s => ({

            title: typeof s?.title === 'string'
                ? s.title
                : '',

            type: s?.type === 'entries'
                ? 'entries'
                : 'bullets',

            bullets: typeof s?.bullets === 'string'
                ? s.bullets
                : '',

            entries: Array.isArray(s?.entries)

                ? s.entries.slice(0, 100).map(entry =>

                    Object.fromEntries(

                        Object.keys(blankCustomEntry()).map(k => [

                            k,

                            typeof entry?.[k] === 'string'
                                ? entry[k]
                                : ''

                        ])

                    )

                )

                : []

        }))

        : [];


    return result;

}


/* =========================================
   LOAD SAVED DATA
   ========================================= */

const status = document.querySelector('#status');
const fields = document.querySelector('#fields');
const resume = document.querySelector('#resume');

let data = defaults();

try {

    const saved = localStorage.getItem(KEY);

    if (saved) {

        data = normalize(JSON.parse(saved));

    }

} catch {

    status.textContent = 'Saved data could not be loaded.';

}


/* =========================================
   AUTO SAVE
   ========================================= */

function save() {

    try {

        localStorage.setItem(KEY, JSON.stringify(data));

        status.textContent = 'Saved on this device.';

    } catch {

        status.textContent =
            'Browser storage unavailable. Export your data.';

    }

}


/* =========================================
   ELEMENT CREATION HELPERS
   ========================================= */

function el(tag, cls, txt) {

    const e = document.createElement(tag);

    if (cls) {

        e.className = cls;

    }

    if (txt !== undefined) {

        e.textContent = txt;

    }

    return e;

}


function btn(text, fn, cls) {

    const b = el('button', cls, text);

    b.type = 'button';

    b.addEventListener('click', fn);

    return b;

}


/* =========================================
   GENERATE INPUT FIELDS
   ========================================= */

let uid = 0;


function createField(obj, key, label, type, parent) {

    const id = 'field-' + (++uid);

    const l = el('label', '', label);

    l.htmlFor = id;

    let input;


    if (type === 'select') {

        input = el('select');

        const options = [
            'CGPA',
            'GPA',
            'Grade',
            'Percentage',
            'Marks',
            'None'
        ];

        options.forEach(value => {

            const option = el('option', '', value);

            option.value = value;

            input.append(option);

        });


    } else {

        input = el(
            type === 'textarea'
                ? 'textarea'
                : 'input'
        );

    }


    input.id = id;

    input.value = obj[key] || '';


    // Helpful placeholders
    if (key === 'gradeLabel') {
    input.placeholder = 'CGPA, Percentage, Grade, etc.';
}
    if (key === 'github') {
        input.placeholder = 'github.com/username';
    }

    if (key === 'linkedin') {
        input.placeholder = 'linkedin.com/in/username';
    }

    if (key === 'grade') {
        input.placeholder = '8.70/10 or 95%';
    }

    if (key === 'link') {
        input.placeholder = 'https://example.com';
    }


    input.addEventListener('input', () => {

        obj[key] = input.value;

        save();

        render();

    });


    parent.append(l, input);

}


function fieldGroup(k, obj, parent) {

    for (const [key, label, type] of schema[k]) {

        createField(
            obj,
            key,
            label,
            type,
            parent
        );

    }

}


/* =========================================
   BUILD RESUME EDITOR
   ========================================= */

function buildEditor(forceOpen) {

    const open = new Set(

        [...fields.querySelectorAll('details[open]')]
            .map(d => d.dataset.key)

    );

    if (!fields.children.length) {

        open.add('personal');

    }

    if (forceOpen) {

        open.add(forceOpen);

    }

    fields.replaceChildren();


    for (const k of Object.keys(schema)) {

        const d = el('details');

        d.dataset.key = k;

        d.open = open.has(k);

        d.append(
            el('summary', '', titles[k])
        );


        if (repeated.has(k)) {

            data[k].forEach((obj, i) => {

                const group = el('div', 'edit-entry');

                group.append(
                    el('strong', '', `Entry ${i + 1}`)
                );

                fieldGroup(k, obj, group);

                const tools = el('div', 'entry-tools');


                const move = delta => {

                    const j = i + delta;

                    if (j < 0 || j >= data[k].length) {
                        return;
                    }

                    [data[k][i], data[k][j]] =
                        [data[k][j], data[k][i]];

                    update(k);

                };


                const up = btn(
                    'Move up',
                    () => move(-1)
                );

                const down = btn(
                    'Move down',
                    () => move(1)
                );

                up.disabled = i === 0;

                down.disabled =
                    i === data[k].length - 1;


                tools.append(

                    up,

                    down,

                    btn('Remove', () => {

                        data[k].splice(i, 1);

                        update(k);

                    })

                );


                group.append(tools);

                d.append(group);

            });


            d.append(

                btn('+ Add entry', () => {

                    data[k].push(blank(k));

                    update(k);

                }, 'add')

            );


        } else {

            fieldGroup(k, data[k], d);

        }


        fields.append(d);

    }


    // Generate custom section editors

    buildCustomEditor();

}


/* =========================================
   CUSTOM SECTION EDITOR
   ========================================= */

function buildCustomEditor() {

    const container = el(
        'div',
        'custom-section-editor'
    );

    container.append(

        el('h2', '', 'Custom sections'),

        el(
            'p',
            'hint',
            'Add hobbies, certifications, publications or any section you want.'
        )

    );


    data.customSections.forEach((s, index) => {

        const card = el(
            'div',
            'custom-section-card'
        );


        createField(
            s,
            'title',
            'Section name',
            'input',
            card
        );


        // Choose section format

        const typeId = 'section-type-' + (++uid);

        const typeLabel = el(
            'label',
            '',
            'Section format'
        );

        typeLabel.htmlFor = typeId;

        const select = el('select');

        select.id = typeId;


        const formats = [
            ['bullets', 'Simple bullet points'],
            ['entries', 'Detailed entries (like Projects)']
        ];


        formats.forEach(([value, label]) => {

            const option = el(
                'option',
                '',
                label
            );

            option.value = value;

            select.append(option);

        });


        select.value = s.type;


        select.addEventListener('change', () => {

            s.type = select.value;

            if (
                s.type === 'entries' &&
                !s.entries.length
            ) {

                s.entries.push(
                    blankCustomEntry()
                );

            }

            update();

        });


        card.append(typeLabel, select);


        // SIMPLE BULLET SECTION

        if (s.type === 'bullets') {

            createField(
                s,
                'bullets',
                'Content (one bullet per line)',
                'textarea',
                card
            );

        }


        // DETAILED ENTRY SECTION

        if (s.type === 'entries') {

            s.entries.forEach((entry, i) => {

                const group = el(
                    'div',
                    'edit-entry'
                );

                group.append(

                    el(
                        'strong',
                        '',
                        `Entry ${i + 1}`
                    )

                );


                const customFields = [

                    ['title', 'Title'],

                    ['date', 'Dates'],

                    ['subtitle', 'Subtitle / description'],

                    ['link', 'URL'],

                    ['bullets', 'Bullet points', 'textarea']

                ];


                customFields.forEach(([key, label, type]) => {

                    createField(
                        entry,
                        key,
                        label,
                        type,
                        group
                    );

                });


                const entryTools = el(
                    'div',
                    'entry-tools'
                );

                const moveEntry = delta => {

                    const j = i + delta;

                    if (j < 0 || j >= s.entries.length) {
                        return;
                    }

                    [s.entries[i], s.entries[j]] =
                        [s.entries[j], s.entries[i]];

                    update();

                };

                const up = btn(
                    'Move up',
                    () => moveEntry(-1)
                );

                const down = btn(
                    'Move down',
                    () => moveEntry(1)
                );

                up.disabled = i === 0;

                down.disabled =
                    i === s.entries.length - 1;


                entryTools.append(

                    up,

                    down,

                    btn('Remove entry', () => {

                        s.entries.splice(i, 1);

                        update();

                    })

                );


                group.append(entryTools);

                card.append(group);

            });


            card.append(

                btn('+ Add entry', () => {

                    s.entries.push(
                        blankCustomEntry()
                    );

                    update();

                }, 'add')

            );

        }


        // CUSTOM SECTION CONTROLS

        const controls = el(
            'div',
            'entry-tools'
        );


        const moveSection = delta => {

            const j = index + delta;

            if (
                j < 0 ||
                j >= data.customSections.length
            ) {

                return;

            }


            [
                data.customSections[index],
                data.customSections[j]
            ] = [
                data.customSections[j],
                data.customSections[index]
            ];


            update();

        };


        const up = btn(
            'Move section up',
            () => moveSection(-1)
        );

        const down = btn(
            'Move section down',
            () => moveSection(1)
        );


        up.disabled = index === 0;

        down.disabled =
            index === data.customSections.length - 1;


        controls.append(

            up,

            down,

            btn('Delete section', () => {

                if (confirm('Delete this custom section?')) {

                    data.customSections.splice(index, 1);

                    update();

                }

            })

        );


        card.append(controls);

        container.append(card);

    });


    // ADD NEW CUSTOM SECTION

    container.append(

        btn('+ Add custom section', () => {

            data.customSections.push({

                title: 'New Section',

                type: 'bullets',

                bullets: '',

                entries: []

            });

            update();

        }, 'add-section')

    );


    fields.append(container);

}


/* =========================================
   UPDATE APPLICATION
   ========================================= */

function update(k) {

    save();

    buildEditor(k);

    render();

}


/* =========================================
   IMPROVED URL VALIDATION
   ========================================= */

function safeURL(value) {

    if (!value || typeof value !== 'string') {
        return null;
    }

    let address = value.trim();

    if (!address) {
        return null;
    }


    // Accept URLs without https://

    if (!/^[a-z][a-z\d+.-]*:/i.test(address)) {

        address = 'https://' + address;

    }


    try {

        const url = new URL(address);

        if (
            !['http:', 'https:'].includes(url.protocol) ||
            !url.hostname.includes('.') ||
            url.username ||
            url.password
        ) {

            return null;

        }

        return url.href;

    } catch {

        return null;

    }

}


/* =========================================
   CLICKABLE LINKS
   ========================================= */

function link(text, url) {

    const a = el('a', '', text);

    a.href = url;

    if (/^https?:\/\//i.test(url)) {

        a.target = '_blank';

        a.rel = 'noopener noreferrer';

    }

    return a;

}


function displayURL(url) {

    return url

        .replace(/^https?:\/\//i, '')

        .replace(/^www\./i, '')

        .replace(/\/$/, '');

}


/* =========================================
   BULLET POINT GENERATION
   ========================================= */

function bullets(value, parent) {

    const lines = (value || '')

        .split('\n')

        .map(s => s.trim())

        .filter(Boolean);


    if (lines.length) {

        const ul = el('ul');

        lines.forEach(s => {

            ul.append(

                el('li', '', s)

            );

        });

        parent.append(ul);

    }

}


/* =========================================
   RESUME SECTION HELPERS
   ========================================= */

function filled(obj) {

    return Object.entries(obj).some(

        ([key, value]) =>

            key !== 'gradeLabel' &&

            typeof value === 'string' &&

            value.trim()

    );

}


function section(k) {

    const s = el(
        'section',
        'resume-section'
    );

    s.append(

        el('h2', '', titles[k])

    );

    return s;

}


/* =========================================
   GRADE FORMATTING
   ========================================= */

function renderGrade(obj) {

    const grade = el('span', 'grade');

    if (!obj.grade.trim()) {

        return grade;

    }


    if (
        obj.gradeLabel &&
        obj.gradeLabel !== 'None'
    ) {

        grade.append(

            el(
                'strong',
                '',
                obj.gradeLabel + ': '
            )

        );

    }


    // Only the label is bold

    grade.append(

        document.createTextNode(
            obj.grade
        )

    );

    return grade;

}


/* =========================================
   GENERATE DETAILED RESUME ENTRY
   ========================================= */

function renderEntry(obj, k) {

    const entry = el('div', 'entry');

    const head = el('div', 'entry-header');

    const title = el(
        'h3',
        '',
        obj.title || ''
    );


    const url = safeURL(obj.link);


    if (url) {

        if (obj.title) {

            title.append(

                document.createTextNode(' | ')

            );

        }

        title.append(

            link('Link', url)

        );

    }


    head.append(

        title,

        el(
            'span',
            'date',
            obj.date || ''
        )

    );


    if (obj.title || obj.date || url) {

        entry.append(head);

    }


    if (k === 'education') {

        const sub = el(
            'div',
            'entry-subheader'
        );

        sub.append(

            el('span', '', obj.subtitle),

            renderGrade(obj)

        );

        entry.append(sub);


    } else if (obj.subtitle) {

        entry.append(

            el(
                'p',
                'technology',
                obj.subtitle
            )

        );

    }


    if (obj.bullets) {

        bullets(obj.bullets, entry);

    }


    return entry;

}


/* =========================================
   RENDER LIVE PREVIEW
   ========================================= */

function render() {

    resume.replaceChildren();


    /* PERSONAL INFORMATION */

    const p = data.personal;

    const h = el(
        'header',
        'resume-header'
    );

    const img = el(
        'img',
        'college-logo'
    );

    img.src = 'assets/logo.webp';

    img.alt = 'IIIT Delhi logo';


    const info = el(
        'div',
        'personal-info'
    );

    info.append(

        el(
            'h1',
            '',
            p.name.trim() || 'Your Name'
        )

    );


    for (const v of [p.degree, p.college]) {

        if (v.trim()) {

            info.append(

                el('p', '', v)

            );

        }

    }


    h.append(img, info);

    resume.append(h);


    /* CONTACT INFORMATION */

    const contact = el(
        'div',
        'contact-info'
    );

    const contacts = [];


    if (p.email.trim()) {

        contacts.push(

            link(
                p.email,
                'mailto:' + p.email.trim()
            )

        );

    }


    if (p.phone.trim()) {

        contacts.push(

            link(
                p.phone,
                'tel:' + p.phone.replace(/[^+\d]/g, '')
            )

        );

    }


    // Display actual GitHub and LinkedIn URLs

    for (const key of ['github', 'linkedin']) {

        const url = safeURL(p[key]);

        if (url) {

            contacts.push(

                link(
                    displayURL(url),
                    url
                )

            );

        } else if (p[key].trim()) {

            // Show incomplete URLs as plain text while typing

            contacts.push(

                el('span', '', p[key])

            );

        }

    }


    contacts.forEach((c, i) => {

        if (i) {

            contact.append(

                el('span', 'separator', '|')

            );

        }

        contact.append(c);

    });


    if (contacts.length) {

        resume.append(contact);

    }


    /* STANDARD RESUME SECTIONS */

    for (const k of Object.keys(schema).slice(1)) {

        const s = section(k);


        if (repeated.has(k)) {

            for (const obj of data[k].filter(filled)) {

                s.append(

                    renderEntry(obj, k)

                );

            }


        } else if (k === 'skills') {

            // NEW TWO-COLUMN TECHNICAL SKILLS

            for (const [key, label] of schema[k]) {

                if (data[k][key].trim()) {

                    const row = el(
                        'div',
                        'skill-row'
                    );


                    const left = el(
                        'div',
                        'skill-label',
                        label + ':'
                    );


                    const right = el(
                        'div',
                        'skill-value',
                        data[k][key]
                    );


                    row.append(left, right);

                    s.append(row);

                }

            }


        } else {

            bullets(
                data[k].bullets,
                s
            );

        }


        // Hide empty sections

        if (s.children.length > 1) {

            resume.append(s);

        }

    }


    /* CUSTOM RESUME SECTIONS */

    for (const custom of data.customSections) {

        if (!custom.title.trim()) {

            continue;

        }


        const s = el(
            'section',
            'resume-section'
        );

        s.append(

            el(
                'h2',
                '',
                custom.title
            )

        );


        if (custom.type === 'bullets') {

            bullets(
                custom.bullets,
                s
            );


        } else if (custom.type === 'entries') {

            for (const entry of custom.entries.filter(filled)) {

                s.append(

                    renderEntry(entry, 'custom')

                );

            }

        }


        if (s.children.length > 1) {

            resume.append(s);

        }

    }


    checkOverflow();

}


/* =========================================
   A4 OVERFLOW DETECTION
   ========================================= */

function checkOverflow() {

    const limit = 297 * 96 / 25.4;

    document.querySelector('#overflow').textContent =

        resume.scrollHeight > limit + 2

            ? 'Content exceeds one A4 page'

            : 'Fits one A4 page (estimated)';

}


if ('ResizeObserver' in window) {

    new ResizeObserver(
        checkOverflow
    ).observe(resume);

}


/* =========================================
   PDF EXPORT
   ========================================= */

document.querySelector('#print').onclick = () => {

    window.print();

};


/* =========================================
   JSON EXPORT
   ========================================= */

document.querySelector('#export').onclick = () => {

    const url = URL.createObjectURL(

        new Blob(

            [JSON.stringify(data, null, 2)],

            { type: 'application/json' }

        )

    );


    const a = el('a');

    a.href = url;

    a.download = 'iiitd-resume-data.json';

    a.click();


    setTimeout(

        () => URL.revokeObjectURL(url),

        1000

    );

};


/* =========================================
   JSON IMPORT
   ========================================= */

const file = document.querySelector('#file');


document.querySelector('#import').onclick = () => {

    file.click();

};


file.onchange = async () => {

    try {

        if (!file.files[0]) {

            return;

        }


        const imported = normalize(

            JSON.parse(

                await file.files[0].text()

            )

        );


        if (confirm(
            'Replace current resume data with the imported file?'
        )) {

            data = imported;

            update();

        }


    } catch {

        alert('Could not import this JSON file.');

    } finally {

        file.value = '';

    }

};


/* =========================================
   RESET RESUME
   ========================================= */

document.querySelector('#reset').onclick = () => {

    if (confirm(
        'Reset all resume information? Export a backup first if needed.'
    )) {

        data = defaults();

        update('personal');

    }

};


/* =========================================
   INITIALIZE APPLICATION
   ========================================= */

buildEditor();

render();
