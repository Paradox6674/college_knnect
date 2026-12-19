import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import crypto from 'crypto';
import students from './data/students.js';
const db = new Database('college.db');

db.exec(`
CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY,
    roll TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'student',
    name TEXT,
    program TEXT,
    semester INT,
    cgpa REAL,
    credits INT,
    email TEXT,
    phone TEXT,
    dob TEXT,
    address TEXT,
    emergency TEXT
);

CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INT);
CREATE TABLE IF NOT EXISTS courses(code TEXT PRIMARY KEY,title TEXT,credits INT);
CREATE TABLE IF NOT EXISTS enrollments(user_id INT,code TEXT,grade TEXT,PRIMARY KEY(user_id,code));
CREATE TABLE IF NOT EXISTS attendance(user_id INT,date TEXT,present INT);
CREATE TABLE IF NOT EXISTS exams(title TEXT,date TEXT,time TEXT,room TEXT);
CREATE TABLE IF NOT EXISTS schedule(title TEXT,time TEXT,room TEXT);
CREATE TABLE IF NOT EXISTS books(user_id INT,title TEXT,author TEXT,due TEXT);
CREATE TABLE IF NOT EXISTS fees(user_id INT,item TEXT,amount INT,paid_on TEXT);
CREATE TABLE IF NOT EXISTS news(title TEXT,body TEXT,date TEXT);
CREATE TABLE IF NOT EXISTS events(title TEXT,date TEXT,place TEXT);
`);

const all = (q, ...a) => db.prepare(q).all(...a);
const get = (q, ...a) => db.prepare(q).get(...a);
const run = (q, ...a) => db.prepare(q).run(...a);

const add = (t, rows) => {
    rows.forEach(r =>
        run(`INSERT INTO ${t} VALUES(${r.map(() => '?')})`, ...r)
    );
};

const hash = (p, s = crypto.randomBytes(16).toString('hex')) =>
    s + ':' + crypto.scryptSync(p, s, 32).toString('hex');

const ok = (p, h) => {
    const hashed = Buffer.from(hash(p, h.split(':')[0]));
    const original = Buffer.from(h);

    return hashed.length === original.length &&
        crypto.timingSafeEqual(hashed, original);
};

const day = i => `2024-05-${String(i + 1).padStart(2, '0')}`;

const TEXT = [
    'roll', 'name', 'program', 'email',
    'phone', 'dob', 'address', 'emergency'
];

const NUM = ['semester', 'cgpa', 'credits'];

const COLS = [...TEXT, ...NUM];

const CHILD = ['enrollments', 'attendance', 'books', 'fees'];

const fullUser = id => {
    const u = get('SELECT * FROM users WHERE id=?', id);

    if (!u) return;

    delete u.password;

    return {
        ...u,
        enrolled: all(
            'SELECT code,grade FROM enrollments WHERE user_id=?',
            id
        ),
        attendance: all(
            'SELECT present FROM attendance WHERE user_id=? ORDER BY date',
            id
        ).map(a => a.present),
        books: all(
            'SELECT title,author,due FROM books WHERE user_id=?',
            id
        ),
        fees: all(
            'SELECT item,amount,paid_on FROM fees WHERE user_id=?',
            id
        )
    };
};

const writeUser = (d, id) => db.transaction(() => {

    const vals = [
        ...TEXT.map(k =>
            String(d[k] || '').trim().slice(0, 120)),
        ...NUM.map(k => Number(d[k]) || 0)
    ];

    if (id) {
        run(
            `UPDATE users SET ${COLS.map(k => k + '=?')} WHERE id=?`,
            ...vals,
            id
        );

        if (d.password) {
            run(
                'UPDATE users SET password=? WHERE id=?',
                hash(String(d.password)),
                id
            );
        }

    } else {
        id = run(
            `INSERT INTO users(${COLS},password,role)
            VALUES(${COLS.map(() => '?')},?,'student')`,
            ...vals,
            hash(String(d.password || 'student123'))
        ).lastInsertRowid;
    }

    CHILD.forEach(t =>
        run(`DELETE FROM ${t} WHERE user_id=?`, id)
    );

    (d.enrolled || []).forEach(e =>
        run(
            'INSERT INTO enrollments VALUES(?,?,?)',
            id,
            String(e.code),
            e.grade ? String(e.grade) : null
        )
    );

    (d.attendance || []).forEach((p, i) =>
        run(
            'INSERT INTO attendance VALUES(?,?,?)',
            id,
            day(i),
            p ? 1 : 0
        )
    );

    (d.books || []).forEach(b =>
        run(
            'INSERT INTO books VALUES(?,?,?,?)',
            id,
            String(b.title),
            String(b.author || ''),
            String(b.due || '')
        )
    );

    (d.fees || []).forEach(f =>
        run(
            'INSERT INTO fees VALUES(?,?,?,?)',
            id,
            String(f.item),
            Number(f.amount) || 0,
            f.paid_on || null
        )
    );

    return id;
})();

if (!get("SELECT 1 FROM meta WHERE k='seeded'")) {

    const c = [
        ['CSE-202', 'Data Structures & Algorithms', 4],
        ['CSE-204', 'Database Management Systems', 3],
        ['CSE-206', 'Operating Systems', 4],
        ['CSE-208', 'Software Engineering', 3],
        ['CSE-210', 'Computer Networks', 3]
    ];

    run(
        "INSERT INTO users(roll,password,name,role) VALUES('admin',?,'Administrator','admin')",
        hash('admin123')
    );

    add('courses', c);

    add('exams', [0, 1, 2].map(i => [
        c[i][1],
        ['2024-05-22', '2024-05-24', '2024-05-27'][i],
        '9:00 AM - 12:00 PM',
        'Exam Hall ' + (i + 1)
    ]));

    add('schedule', [
        [c[0][1], '9:00 - 10:00 AM', 'Room 204'],
        [c[1][1], '11:00 AM - 1:00 PM', 'Lab 3'],
        [c[2][1], '2:00 - 3:00 PM', 'Room 301']
    ]);

    add('news', [
        ['Northbridge ranked among Top 10 Private Universities', 'A proud moment for the campus.', '2024-05-20'],
        ['Annual Tech Fest 2024', 'Registrations open.', '2024-05-18'],
        ['Guest Lecture on Cyber Security', 'Open to all students.', '2024-05-17']
    ]);

    add('events', [
        ['Seminar on AI & ML', '2024-05-22', 'Auditorium'],
        ['Sports Week', '2024-05-25', 'Sports Complex'],
        ['Placement Drive', '2024-05-30', 'Main Building']
    ]);

    students.forEach(s => writeUser(s));

    run("INSERT INTO meta VALUES('seeded')");
}

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(express.static('dist'));

// Login
app.post('/api/login', (q, r) => {

    const u = get(
        'SELECT * FROM users WHERE roll=?',
        String(q.body ? .roll)
    );

    if (!u || !ok(String(q.body ? .password ? ? ''), u.password)) {
        return r.status(401).json({
            error: 'Wrong roll number or password'
        });
    }

    const token = crypto.randomBytes(24).toString('hex');

    run('INSERT INTO sessions VALUES(?,?)', token, u.id);

    r.json({ token });
});

// Authentication middleware
app.use('/api', (q, r, next) => {

    const header = q.headers.authorization || '';

    q.token = header.startsWith('Bearer ') ? header.slice(7) : '';

    const s = get(
        'SELECT u.id,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?',
        q.token
    );

    if (!s) {
        return r.status(401).json({
            error: 'Please log in'
        });
    }

    q.uid = s.id;
    q.role = s.role;

    next();
});

// Current user
app.get('/api/me', (q, r) => {

    const u = fullUser(q.uid);

    if (!u) {
        return r.status(404).json({ error: 'User not found' });
    }

    u.attendance = u.attendance.map((p, i) => ({
        date: day(i),
        present: !!p
    }));

    r.json(u);
});

// Courses
app.get('/api/courses', (q, r) => {

    r.json(
        all(
            `SELECT c.*,e.grade,e.code IS NOT NULL AS enrolled
            FROM courses c
            LEFT JOIN enrollments e
            ON e.code=c.code AND e.user_id=?`,
            q.uid
        ).map(c => ({
            ...c,
            enrolled: !!c.enrolled
        }))
    );
});

// Exams, schedule, news and events
for (const t of['exams', 'schedule', 'news', 'events']) {

    app.get('/api/' + t, (q, r) => {
        r.json(
            all(`SELECT rowid AS _id,* FROM ${t} ORDER BY rowid`)
        );
    });
}

// Update profile
app.put('/api/me', (q, r) => {

    for (const k of['email', 'phone', 'address', 'emergency']) {

        if (typeof q.body ? .[k] === 'string') {
            run(
                `UPDATE users SET ${k}=? WHERE id=?`,
                q.body[k].slice(0, 120),
                q.uid
            );
        }
    }

    r.json({ ok: true });
});

// Change password
app.put('/api/password', (q, r) => {

    const { current, next } = q.body || {};

    const user = get(
        'SELECT password FROM users WHERE id=?',
        q.uid
    );

    if (!user ||
        !ok(String(current), user.password) ||
        String(next).length < 8
    ) {
        return r.status(400).json({
            error: 'Check current password; new one needs 8+ characters'
        });
    }

    run(
        'UPDATE users SET password=? WHERE id=?',
        hash(String(next)),
        q.uid
    );

    r.json({ ok: true });
});

// Course registration
app.put('/api/registration', (q, r) => {

    const codes = [
        ...new Set([].concat(q.body ? .codes || []).map(String))
    ];

    const found = codes.map(c =>
        get('SELECT * FROM courses WHERE code=?', c)
    );

    if (
        found.some(c => !c) ||
        found.reduce((s, c) => s + c.credits, 0) > 18
    ) {
        return r.status(400).json({
            error: 'Choose valid courses, up to 18 credits'
        });
    }

    db.transaction(() => {

        const old = Object.fromEntries(
            all(
                'SELECT code,grade FROM enrollments WHERE user_id=?',
                q.uid
            ).map(e => [e.code, e.grade])
        );

        run(
            'DELETE FROM enrollments WHERE user_id=?',
            q.uid
        );

        codes.forEach(c =>
            run(
                'INSERT INTO enrollments VALUES(?,?,?)',
                q.uid,
                c,
                old[c] ? ? null
            )
        );

    })();

    r.json({ ok: true });
});

// Pay fees
app.post('/api/fees/pay', (q, r) => {

    run(
        "UPDATE fees SET paid_on=date('now') WHERE user_id=? AND paid_on IS NULL",
        q.uid
    );

    r.json({ ok: true });
});

// Logout
app.post('/api/logout', (q, r) => {

    run(
        'DELETE FROM sessions WHERE token=?',
        q.token
    );

    r.json({ ok: true });
});

// Admin middleware
const admin = (q, r, next) => {
    if (q.role === 'admin') return next();

    r.status(403).json({ error: 'Admin only' });
};

const valid = d =>
    d &&
    String(d.roll || '').trim() &&
    String(d.name || '').trim() && ['enrolled', 'attendance', 'books', 'fees'].every(
        k => d[k] === undefined || Array.isArray(d[k])
    ) &&
    (d.attendance || []).length <= 31;

// Find student
const target = (q, r) => {

    const u = get(
        "SELECT id FROM users WHERE id=? AND role='student'",
        Number(q.params.id)
    );

    if (!u) {
        r.status(404).json({ error: 'Student not found' });
    }

    return u;
};

// Admin routes
app.get('/api/admin/users', admin, (q, r) => {

    r.json(
        all(
            "SELECT id,roll,name,program,semester,email FROM users WHERE role='student' ORDER BY id"
        )
    );
});

app.get('/api/admin/users/:id', admin, (q, r) => {

    if (target(q, r)) {
        r.json(fullUser(Number(q.params.id)));
    }
});

app.post('/api/admin/users', admin, (q, r) => {

    if (!valid(q.body)) {
        return r.status(400).json({
            error: 'Roll number and name are required; lists must be arrays'
        });
    }

    r.json({ id: writeUser(q.body) });
});

app.put('/api/admin/users/:id', admin, (q, r) => {

    if (!target(q, r)) return;

    if (!valid(q.body)) {
        return r.status(400).json({
            error: 'Roll number and name are required; lists must be arrays'
        });
    }

    writeUser(q.body, Number(q.params.id));

    r.json({ ok: true });
});

app.delete('/api/admin/users/:id', admin, (q, r) => {

    if (!target(q, r)) return;

    const id = Number(q.params.id);

    db.transaction(() => {

        CHILD.forEach(t =>
            run(`DELETE FROM ${t} WHERE user_id=?`, id)
        );

        run('DELETE FROM sessions WHERE user_id=?', id);

        run('DELETE FROM users WHERE id=?', id);

    })();

    r.json({ ok: true });
});

// Error handler
app.use((err, q, r, next) => {

    console.error(err);

    const message = String(err.message).includes('UNIQUE') ?
        'That roll number or course already exists' :
        'Invalid data';

    r.status(400).json({ error: message });
});

// Render PORT configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});