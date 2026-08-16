const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'pixora-demo-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const demoUser = {
  id: 'demo-user',
  email: 'demo@pixora.app',
  password: 'PixoraDemo@123',
  name: 'Ava Carter',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
};
const userStore = new Map();
userStore.set(demoUser.email, demoUser);

function normalizeRedirect(target) {
  if (!target || typeof target !== 'string') return '/dashboard';
  const cleaned = target.trim();
  if (!cleaned || cleaned.startsWith('http://') || cleaned.startsWith('https://') || cleaned.startsWith('//')) {
    return '/dashboard';
  }
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

const templateCatalog = [
  {
    id: 'gaming-thumb',
    name: 'Gaming Thumbnail',
    category: 'Gaming',
    width: 1280,
    height: 720,
    preview: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 1280, height: 720, fill: '#090b0d', opacity: 1 },
        { id: 'glow', type: 'circle', x: 980, y: 150, width: 260, height: 260, fill: '#ff3b30', opacity: 0.18 },
        { id: 'panel', type: 'rect', x: 90, y: 70, width: 1100, height: 580, fill: '#13161a', stroke: '#ff3b30', strokeWidth: 2, radius: 24 },
        { id: 'title', type: 'text', x: 150, y: 240, text: 'LEVEL UP', fontSize: 92, fontWeight: 800, color: '#f4efe9', fontFamily: 'Inter' },
        { id: 'subtitle', type: 'text', x: 155, y: 360, text: 'NEW SEASON', fontSize: 26, fontWeight: 600, color: '#ff847d', fontFamily: 'Inter' },
        { id: 'cta', type: 'text', x: 150, y: 500, text: 'PLAY NOW', fontSize: 28, fontWeight: 700, color: '#ffffff', fontFamily: 'Inter' }
      ]
    }
  },
  {
    id: 'social-post',
    name: 'Social Post',
    category: 'Social Media',
    width: 1080,
    height: 1080,
    preview: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 1080, height: 1080, fill: '#0d1015', opacity: 1 },
        { id: 'image', type: 'image', x: 120, y: 160, width: 840, height: 600, src: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80' },
        { id: 'label', type: 'rect', x: 180, y: 120, width: 220, height: 50, fill: '#ff3b30', radius: 999, opacity: 0.9 },
        { id: 'label-text', type: 'text', x: 220, y: 152, text: 'NEW', fontSize: 28, fontWeight: 700, color: '#ffffff', fontFamily: 'Inter' },
        { id: 'title', type: 'text', x: 170, y: 830, text: 'MAKE IT POP', fontSize: 88, fontWeight: 800, color: '#f5f0ee', fontFamily: 'Inter' },
        { id: 'subtitle', type: 'text', x: 175, y: 930, text: 'Launch. Create. Repeat.', fontSize: 32, fontWeight: 500, color: '#b9aeaa', fontFamily: 'Inter' }
      ]
    }
  },
  {
    id: 'youtube-banner',
    name: 'YouTube Banner',
    category: 'YouTube',
    width: 2560,
    height: 1440,
    preview: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 2560, height: 1440, fill: '#090b0f', opacity: 1 },
        { id: 'accent', type: 'rect', x: 1240, y: 0, width: 1320, height: 1440, fill: '#ff3b30', opacity: 0.18 },
        { id: 'headline', type: 'text', x: 220, y: 520, text: 'CREATE', fontSize: 180, fontWeight: 800, color: '#f9f7f5', fontFamily: 'Inter' },
        { id: 'subhead', type: 'text', x: 220, y: 700, text: 'without limits', fontSize: 112, fontWeight: 700, color: '#ff9b8f', fontFamily: 'Inter' },
        { id: 'chip', type: 'rect', x: 230, y: 820, width: 365, height: 76, fill: '#ff3b30', radius: 999 },
        { id: 'chip-text', type: 'text', x: 290, y: 872, text: 'PIXORA', fontSize: 36, fontWeight: 700, color: '#ffffff', fontFamily: 'Inter' }
      ]
    }
  },
  {
    id: 'product-poster',
    name: 'Product Poster',
    category: 'Business',
    width: 1080,
    height: 1350,
    preview: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 1080, height: 1350, fill: '#101317', opacity: 1 },
        { id: 'image', type: 'image', x: 170, y: 160, width: 740, height: 760, src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80' },
        { id: 'badge', type: 'rect', x: 100, y: 110, width: 200, height: 52, fill: '#ff3b30', radius: 999 },
        { id: 'badge-text', type: 'text', x: 135, y: 149, text: 'NEW DROP', fontSize: 24, fontWeight: 700, color: '#ffffff', fontFamily: 'Inter' },
        { id: 'title', type: 'text', x: 120, y: 980, text: 'STUDIO', fontSize: 84, fontWeight: 800, color: '#f5f0ee', fontFamily: 'Inter' },
        { id: 'subtitle', type: 'text', x: 120, y: 1080, text: 'Designed to stand out.', fontSize: 34, fontWeight: 500, color: '#beb3ad', fontFamily: 'Inter' }
      ]
    }
  },
  {
    id: 'campus-flyer',
    name: 'Campus Flyer',
    category: 'Education',
    width: 1080,
    height: 1920,
    preview: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 1080, height: 1920, fill: '#0f1114', opacity: 1 },
        { id: 'image', type: 'image', x: 0, y: 0, width: 1080, height: 760, src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80' },
        { id: 'panel', type: 'rect', x: 110, y: 660, width: 860, height: 980, fill: '#171b1f', stroke: '#ff3b30', strokeWidth: 2, radius: 24 },
        { id: 'title', type: 'text', x: 170, y: 770, text: 'CREATE', fontSize: 96, fontWeight: 800, color: '#f3eee8', fontFamily: 'Inter' },
        { id: 'subtitle', type: 'text', x: 170, y: 890, text: 'Launch your next big idea.', fontSize: 40, fontWeight: 500, color: '#d4c7c1', fontFamily: 'Inter' },
        { id: 'cta', type: 'rect', x: 170, y: 1500, width: 300, height: 80, fill: '#ff3b30', radius: 999 },
        { id: 'cta-text', type: 'text', x: 235, y: 1555, text: 'JOIN NOW', fontSize: 30, fontWeight: 700, color: '#ffffff', fontFamily: 'Inter' }
      ]
    }
  },
  {
    id: 'event-promo',
    name: 'Event Promo',
    category: 'Events',
    width: 1080,
    height: 1920,
    preview: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 1080, height: 1920, fill: '#0b0c0f', opacity: 1 },
        { id: 'date', type: 'rect', x: 160, y: 140, width: 220, height: 220, fill: '#ff3b30', radius: 24 },
        { id: 'date-text', type: 'text', x: 210, y: 235, text: '08', fontSize: 90, fontWeight: 800, color: '#ffffff', fontFamily: 'Inter' },
        { id: 'title', type: 'text', x: 160, y: 470, text: 'PIXORA', fontSize: 96, fontWeight: 800, color: '#f5f1ee', fontFamily: 'Inter' },
        { id: 'subtitle', type: 'text', x: 165, y: 610, text: 'Creative Summit', fontSize: 42, fontWeight: 600, color: '#ffb0a8', fontFamily: 'Inter' },
        { id: 'body', type: 'text', x: 165, y: 720, text: 'Live sessions, hands-on labs, and next-gen ideas.', fontSize: 32, fontWeight: 500, color: '#d7d0ca', fontFamily: 'Inter' }
      ]
    }
  },
  {
    id: 'wallpaper-hero',
    name: 'Wallpaper Hero',
    category: 'Wallpapers',
    width: 1600,
    height: 900,
    preview: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    data: {
      objects: [
        { id: 'bg', type: 'rect', x: 0, y: 0, width: 1600, height: 900, fill: '#111417', opacity: 1 },
        { id: 'image', type: 'image', x: 340, y: 0, width: 1260, height: 900, src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80' },
        { id: 'panel', type: 'rect', x: 100, y: 150, width: 520, height: 480, fill: '#0d1013', opacity: 0.76, stroke: '#ff3b30', strokeWidth: 2, radius: 20 },
        { id: 'title', type: 'text', x: 160, y: 280, text: 'MORE', fontSize: 82, fontWeight: 800, color: '#f7f3ef', fontFamily: 'Inter' },
        { id: 'title2', type: 'text', x: 160, y: 380, text: 'IMAGINE', fontSize: 82, fontWeight: 800, color: '#ffbdaf', fontFamily: 'Inter' },
        { id: 'chip', type: 'rect', x: 160, y: 500, width: 260, height: 72, fill: '#ff3b30', radius: 999 },
        { id: 'chip-text', type: 'text', x: 210, y: 550, text: 'PIXORA', fontSize: 30, fontWeight: 700, color: '#ffffff', fontFamily: 'Inter' }
      ]
    }
  }
];

const projects = new Map();
const userUploads = new Map();

function generateId(prefix = 'proj') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function getUserProjects(email) {
  const list = [];
  for (const project of projects.values()) {
    if (project.userEmail === email) list.push(project);
  }
  return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function getUserUploads(email) {
  const list = userUploads.get(email) || [];
  return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function requireAuth(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/login');
}

app.get('/', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  res.render('landing', { user: req.session.user || null });
});

app.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  const redirect = normalizeRedirect(req.query.redirect || '/dashboard');
  res.render('login', { redirect, error: req.query.error || null });
});

app.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/dashboard');
  const redirect = normalizeRedirect(req.query.redirect || '/dashboard');
  res.render('register', { redirect, error: req.query.error || null });
});

app.post('/api/login', (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const redirectTarget = normalizeRedirect(req.body.redirect || '/dashboard');
  const user = userStore.get(email);

  if (!user) {
    return res.status(401).json({ success: false, message: 'Email or password is incorrect. Please try again.' });
  }

  if (user.password !== password) {
    return res.status(401).json({ success: false, message: 'Email or password is incorrect. Please try again.' });
  }

  req.session.user = {
    id: user.id || user.email,
    email: user.email,
    name: user.name,
    avatar: user.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
  };
  return res.json({ success: true, redirect: redirectTarget });
});

app.post('/api/register', (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const confirmPassword = String(req.body.confirmPassword || '');
  const redirectTarget = normalizeRedirect(req.body.redirect || '/dashboard');

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Please complete all required fields.' });
  }

  if (password.length < 8) {
    return res.status(400).json({ success: false, message: 'Use at least 8 characters for your password.' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ success: false, message: 'Passwords do not match.' });
  }

  if (userStore.has(email)) {
    return res.status(409).json({ success: false, message: 'An account with this email already exists. Try signing in instead.' });
  }

  const newUser = {
    id: `user_${Date.now()}`,
    email,
    password,
    name,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  };

  userStore.set(email, newUser);
  req.session.user = {
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    avatar: newUser.avatar
  };

  return res.json({ success: true, redirect: redirectTarget });
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => { res.json({ success: true }); });
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

app.get('/dashboard', requireAuth, (req, res) => {
  const userProjects = getUserProjects(req.session.user.email);
  const userUploads = getUserUploads(req.session.user.email);
  res.render('workspace', {
    user: req.session.user,
    projects: userProjects,
    templates: templateCatalog,
    uploads: userUploads
  });
});

app.get('/workspace', requireAuth, (req, res) => {
  const userProjects = getUserProjects(req.session.user.email);
  const userUploads = getUserUploads(req.session.user.email);
  res.render('workspace', {
    user: req.session.user,
    projects: userProjects,
    templates: templateCatalog,
    uploads: userUploads
  });
});

app.get('/editor', requireAuth, (req, res) => {
  const projectId = req.query.projectId || null;
  const project = projectId ? projects.get(projectId) : null;
  res.render('editor', {
    user: req.session.user,
    projectId,
    project: project || null
  });
});

app.get('/editor/:projectId', requireAuth, (req, res) => {
  const project = projects.get(req.params.projectId);
  if (!project || project.userEmail !== req.session.user.email) {
    return res.redirect('/workspace');
  }
  res.render('editor', {
    user: req.session.user,
    projectId: project.id,
    project
  });
});

app.get('/api/templates', (req, res) => {
  res.json(templateCatalog);
});

app.get('/api/search', requireAuth, (req, res) => {
  const query = String(req.query.q || '').trim().toLowerCase();
  const userProjects = getUserProjects(req.session.user.email);
  const tools = [
    { id: 'remove-background', name: 'Remove Background', category: 'Tools', path: '/workspace#ai-tools' },
    { id: 'remove-object', name: 'Remove Object', category: 'Tools', path: '/workspace#ai-tools' },
    { id: 'enhance-image', name: 'Enhance Image', category: 'Tools', path: '/workspace#ai-tools' },
    { id: 'expand-image', name: 'Expand Image', category: 'Tools', path: '/workspace#ai-tools' },
    { id: 'replace-background', name: 'Replace Background', category: 'Tools', path: '/workspace#ai-tools' },
    { id: 'smart-resize', name: 'Smart Resize', category: 'Tools', path: '/workspace#ai-tools' }
  ];
  const presets = [
    { id: 'instagram-post', name: 'Instagram Post', category: 'Create', path: '/workspace#create' },
    { id: 'youtube-thumbnail', name: 'YouTube Thumbnail', category: 'Create', path: '/workspace#create' },
    { id: 'product-poster', name: 'Product Poster', category: 'Create', path: '/workspace#create' },
    { id: 'gaming-thumbnail', name: 'Gaming Thumbnail', category: 'Create', path: '/workspace#create' }
  ];

  const buildMatches = (items) => items.filter(item => {
    if (!query) return true;
    return item.name.toLowerCase().includes(query) || (item.category || '').toLowerCase().includes(query);
  });

  const results = {
    templates: buildMatches(templateCatalog),
    projects: buildMatches(userProjects.map(project => ({ id: project.id, name: project.name, category: 'Projects', path: `/editor/${project.id}` }))),
    tools: buildMatches(tools),
    presets: buildMatches(presets)
  };

  const flatResults = [
    ...results.templates.map(item => ({ ...item, kind: 'Templates' })),
    ...results.projects.map(item => ({ ...item, kind: 'Projects' })),
    ...results.tools.map(item => ({ ...item, kind: 'Tools' })),
    ...results.presets.map(item => ({ ...item, kind: 'Create' }))
  ].slice(0, 16);

  res.json({ query, results, flatResults });
});

app.get('/api/projects', requireAuth, (req, res) => {
  res.json({ projects: getUserProjects(req.session.user.email) });
});

app.get('/api/uploads', requireAuth, (req, res) => {
  res.json({ uploads: getUserUploads(req.session.user.email) });
});

app.post('/api/uploads', requireAuth, (req, res) => {
  const asset = req.body || {};
  if (!asset.name || !asset.preview || !asset.mimeType) {
    return res.status(400).json({ success: false, message: 'Upload data is incomplete.' });
  }

  const item = {
    id: generateId('asset'),
    name: asset.name,
    mimeType: asset.mimeType,
    size: Number(asset.size) || 0,
    preview: asset.preview,
    createdAt: new Date().toISOString(),
    width: Number(asset.width) || 0,
    height: Number(asset.height) || 0
  };

  const userAssets = userUploads.get(req.session.user.email) || [];
  userAssets.unshift(item);
  userUploads.set(req.session.user.email, userAssets);

  return res.status(201).json({ success: true, asset: item });
});

app.delete('/api/uploads/:id', requireAuth, (req, res) => {
  const assets = getUserUploads(req.session.user.email);
  const next = assets.filter(asset => asset.id !== req.params.id);
  userUploads.set(req.session.user.email, next);
  return res.json({ success: true, uploads: next });
});

app.post('/api/projects', requireAuth, (req, res) => {
  const payload = req.body || {};
  const now = new Date().toISOString();
  const background = payload.background || (payload.data && payload.data.background) || '#0d0d0f';
  const project = {
    id: generateId('proj'),
    name: payload.name || 'Untitled project',
    width: Number(payload.width) || 1200,
    height: Number(payload.height) || 800,
    type: payload.type || 'custom',
    thumbnail: payload.thumbnail || '',
    background,
    data: payload.data || { objects: [], background },
    userEmail: req.session.user.email,
    createdAt: now,
    updatedAt: now
  };

  projects.set(project.id, project);
  res.status(201).json({ success: true, project });
});

app.put('/api/projects/:id', requireAuth, (req, res) => {
  const project = projects.get(req.params.id);
  if (!project || project.userEmail !== req.session.user.email) {
    return res.status(404).json({ success: false, message: 'Project not found.' });
  }

  const payload = req.body || {};
  const nextBackground = payload.background || (payload.data && payload.data.background) || project.background || '#0d0d0f';
  project.name = payload.name || project.name;
  project.width = Number(payload.width) || project.width;
  project.height = Number(payload.height) || project.height;
  project.type = payload.type || project.type;
  project.thumbnail = payload.thumbnail || project.thumbnail;
  project.background = nextBackground;
  project.data = payload.data || project.data;
  if (project.data && !project.data.background) project.data.background = nextBackground;
  project.updatedAt = new Date().toISOString();

  return res.json({ success: true, project });
});

app.post('/api/projects/:id/duplicate', requireAuth, (req, res) => {
  const source = projects.get(req.params.id);
  if (!source || source.userEmail !== req.session.user.email) {
    return res.status(404).json({ success: false, message: 'Project not found.' });
  }

  const duplicate = {
    ...source,
    id: generateId('proj'),
    name: `${source.name} Copy`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  projects.set(duplicate.id, duplicate);
  return res.json({ success: true, project: duplicate });
});

app.delete('/api/projects/:id', requireAuth, (req, res) => {
  const project = projects.get(req.params.id);
  if (!project || project.userEmail !== req.session.user.email) {
    return res.status(404).json({ success: false, message: 'Project not found.' });
  }
  projects.delete(req.params.id);
  return res.json({ success: true });
});

app.get('/api/ai/status', (req, res) => {
  res.json({
    configured: false,
    provider: 'not-configured',
    message: 'AI provider not configured. Add your provider credentials to enable background removal, enhancement, and resize tools.'
  });
});

app.get('/auth/google', (req, res) => {
  const redirect = normalizeRedirect(req.query.redirect || '/dashboard');
  const hasGoogleConfig = !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

  if (!hasGoogleConfig) {
    return res.redirect(`/login?redirect=${encodeURIComponent(redirect)}&error=${encodeURIComponent('Google sign-in is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to enable it.')}`);
  }

  return res.redirect(`${redirect}`);
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Pixora server running at http://localhost:${PORT}`);
  });
}

module.exports = app;