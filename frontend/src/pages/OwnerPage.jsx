import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ownerService } from '../services/ownerService';
import { clearSiteContentCache } from '../utils/siteContent';
import { SERVICES_DATA } from '../data/servicesData';
import logo from '../assets/images/logo.png';
import './OwnerPage.css';

const toSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const NAV_GROUPS = [
  {
    group: 'MAIN',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: 'grid' }],
  },
  {
    group: 'CRM',
    items: [{ id: 'inquiries', label: 'Inquiries', icon: 'mail', badgeKey: 'openInquiries' }],
  },
  {
    group: 'CONTENT',
    items: [
      { id: 'projects', label: 'Client Projects', icon: 'folder' },
      { id: 'services', label: 'Services', icon: 'layers' },
      { id: 'reviews', label: 'Client Reviews', icon: 'star' },
      { id: 'team', label: 'Team Members', icon: 'users' },
      { id: 'faqs', label: 'FAQs', icon: 'help' },
    ],
  },
  {
    group: 'CONFIGURATION',
    items: [{ id: 'settings', label: 'Site Settings', icon: 'settings' }],
  },
];

const VIEW_META = {
  dashboard: {
    title: 'Studio Overview',
    subtitle: 'Monitor incoming leads, published work, and site content at a glance.',
  },
  inquiries: {
    title: 'Client Inquiries',
    subtitle: 'Review, filter, and resolve contact form submissions.',
  },
  projects: {
    title: 'Client Projects',
    subtitle: 'Manage portfolio case studies and featured projects.',
  },
  services: {
    title: 'Services',
    subtitle: 'Configure service offerings, ordering, and visibility.',
  },
  reviews: {
    title: 'Client Reviews',
    subtitle: 'Publish and curate verified client testimonials.',
  },
  team: {
    title: 'Team Members',
    subtitle: 'Update studio team profiles, roles, skills, and portraits.',
  },
  faqs: {
    title: 'FAQs',
    subtitle: 'Manage frequently asked questions displayed on the site.',
  },
  settings: {
    title: 'Site Settings',
    subtitle: 'Update studio contact email, WhatsApp number, and social links.',
  },
};

function NavIcon({ name }) {
  switch (name) {
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case 'folder':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
          <path d="m3 12 9 4.5 9-4.5" />
          <path d="m3 16.5 9 4.5 9-4.5" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'help':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
  }
}

export default function OwnerPage() {
  const { user, loading: authLoading, login, logout } = useAuth();

  // Login State
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Shell State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [editingTeamId, setEditingTeamId] = useState(null);
  const [editingFaqId, setEditingFaqId] = useState(null);

  // Data State
  const [overview, setOverview] = useState({
    total_inquiries: 0,
    unresolved_inquiries: 0,
    total_projects: 0,
    featured_projects: 0,
    active_services: 0,
    total_services: 0,
    published_reviews: 0,
    total_reviews: 0,
    active_team: 0,
    total_faqs: 0,
  });
  const [inquiries, setInquiries] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [team, setTeam] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [settingsForm, setSettingsForm] = useState({
    email: 'info.sarentechnology@zohomail.in',
    whatsapp_number: '',
    instagram_url: 'https://www.instagram.com/saren_tech/',
    linkedin_url: '',
    facebook_url: '',
    x_url: '',
    youtube_url: '',
  });
  const [dataLoading, setDataLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // Inquiry Filters & Selection
  const [inquiryFilter, setInquiryFilter] = useState('all');
  const [inquiryQuery, setInquiryQuery] = useState('');
  const [selectedInquiryId, setSelectedInquiryId] = useState(null);

  // Create Forms
  const [projectForm, setProjectForm] = useState({
    title: '',
    slug: '',
    category: 'Client Web App',
    client_name: '',
    tech_stack: 'React.js, Django REST, MySQL',
    thumbnailFile: null,
    thumbnailPreview: '',
    thumbnail_url: '',
    live_url: '',
    summary: '',
    featured: true,
  });
  const [serviceForm, setServiceForm] = useState({
    title: '',
    slug: '',
    visual_label: '',
    order: 0,
    tags: 'React.js, Vite, Responsive UI',
    features: '',
    short_description: '',
    imageFile: null,
    imagePreview: '',
    image_url: '',
    is_active: true,
  });
  const [reviewForm, setReviewForm] = useState({
    client_name: '',
    role: '',
    rating: 5,
    quote: '',
    order: 0,
    is_published: true,
  });
  const [teamForm, setTeamForm] = useState({
    name: '',
    designation: '',
    skills: '',
    imageFile: null,
    imagePreview: '',
    image_url: '',
    description: '',
    order: 0,
    is_active: true,
  });
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
    order: 0,
    is_active: true,
  });

  const showMessage = (type, text) => {
    setFeedback({ type, text });
    window.setTimeout(() => setFeedback({ type: '', text: '' }), 3500);
  };

  const loadDashboard = useCallback(async () => {
    if (!user) return;
    clearSiteContentCache();
    setDataLoading(true);
    try {
      const [ov, inq, proj, srv, rev, tm, fq, st] = await Promise.all([
        ownerService.getOverview(),
        ownerService.getInquiries(),
        ownerService.getProjects(),
        ownerService.getServices(),
        ownerService.getReviews(),
        ownerService.getTeam(),
        ownerService.getFaqs(),
        ownerService.getSettings(),
      ]);
      const toArr = (v) => (Array.isArray(v) ? v : v?.results || []);
      setOverview(ov);
      setInquiries(toArr(inq));
      setProjects(toArr(proj));
      setServices(toArr(srv));
      setReviews(toArr(rev));
      setTeam(toArr(tm));
      setFaqs(toArr(fq));
      if (st) setSettingsForm(st);
    } catch (err) {
      showMessage(
        'error',
        err.response?.data?.detail || 'Could not load studio data.'
      );
    } finally {
      setDataLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) loadDashboard();
  }, [user, loadDashboard]);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setShowCreateForm(false);
    setEditingProjectId(null);
    setEditingServiceId(null);
    setEditingReviewId(null);
    setEditingTeamId(null);
    setEditingFaqId(null);
    setSidebarOpen(false);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      await login(credentials);
      setCredentials({ username: '', password: '' });
    } catch (err) {
      setLoginError(
        err.response?.data?.detail || 'Invalid username or password.'
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((item) => {
      if (inquiryFilter === 'open' && item.is_resolved) return false;
      if (inquiryFilter === 'resolved' && !item.is_resolved) return false;
      if (!inquiryQuery.trim()) return true;
      const q = inquiryQuery.toLowerCase();
      return (
        item.name?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.service_interest?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q)
      );
    });
  }, [inquiries, inquiryFilter, inquiryQuery]);

  // CRUD Handlers
  const handleToggleInquiry = async (item) => {
    try {
      const updated = await ownerService.updateInquiry(item.id, {
        is_resolved: !item.is_resolved,
      });
      setInquiries((prev) => prev.map((r) => (r.id === item.id ? updated : r)));
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to update inquiry.');
    }
  };

  const handleDeleteInquiry = async (id) => {
    try {
      await ownerService.deleteInquiry(id);
      setInquiries((prev) => prev.filter((r) => r.id !== id));
      showMessage('success', 'Inquiry deleted.');
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to delete inquiry.');
    }
  };

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjectForm({
      title: '',
      slug: '',
      category: 'Client Web App',
      client_name: '',
      tech_stack: 'React.js, Django REST, MySQL',
      thumbnailFile: null,
      thumbnailPreview: '',
      thumbnail_url: '',
      live_url: '',
      summary: '',
      featured: true,
    });
  };

  const handleStartEditProject = (proj) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title || '',
      slug: proj.slug || '',
      category: proj.category || 'Client Web App',
      client_name: proj.client_name || '',
      tech_stack: proj.tech_stack || '',
      thumbnailFile: null,
      thumbnailPreview: proj.thumbnail || proj.thumbnail_url || '',
      thumbnail_url: proj.thumbnail_url || '',
      live_url: proj.live_url || '',
      summary: proj.summary || '',
      featured: Boolean(proj.featured),
    });
    setShowCreateForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', projectForm.title);
      formData.append('slug', projectForm.slug.trim() || toSlug(projectForm.title));
      formData.append('category', projectForm.category);
      formData.append('client_name', projectForm.client_name);
      formData.append('tech_stack', projectForm.tech_stack);
      formData.append('thumbnail_url', projectForm.thumbnail_url);
      formData.append('live_url', projectForm.live_url);
      formData.append('summary', projectForm.summary);
      formData.append('featured', projectForm.featured ? 'true' : 'false');
      if (projectForm.thumbnailFile) {
        formData.append('thumbnail', projectForm.thumbnailFile);
      }

      if (editingProjectId) {
        const updated = await ownerService.updateProject(editingProjectId, formData);
        setProjects((prev) =>
          prev.map((r) => (r.id === editingProjectId ? updated : r))
        );
        showMessage('success', 'Project updated.');
      } else {
        const created = await ownerService.createProject(formData);
        setProjects((prev) => [created, ...prev]);
        showMessage('success', 'Project added.');
      }

      resetProjectForm();
      setShowCreateForm(false);
      loadDashboard();
    } catch (err) {
      showMessage(
        'error',
        err.response?.data?.slug?.[0] || 'Could not save project.'
      );
    }
  };

  const handleToggleFeatured = async (proj) => {
    try {
      const updated = await ownerService.updateProject(proj.id, {
        featured: !proj.featured,
      });
      setProjects((prev) => prev.map((r) => (r.id === proj.id ? updated : r)));
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to update project.');
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      await ownerService.deleteProject(id);
      setProjects((prev) => prev.filter((r) => r.id !== id));
      showMessage('success', 'Project removed.');
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to delete project.');
    }
  };

  const resetServiceForm = () => {
    setEditingServiceId(null);
    setServiceForm({
      title: '',
      slug: '',
      visual_label: '',
      order: 0,
      tags: 'React.js, Vite, Responsive UI',
      features: '',
      short_description: '',
      imageFile: null,
      imagePreview: '',
      image_url: '',
      is_active: true,
    });
  };

  const handleStartEditService = (srv) => {
    const fallbackImg = SERVICES_DATA.find((s) => s.id === srv.slug)?.image || '';
    setEditingServiceId(srv.id);
    setServiceForm({
      title: srv.title || '',
      slug: srv.slug || '',
      visual_label: srv.visual_label || '',
      order: srv.order ?? 0,
      tags: srv.tags || '',
      features: srv.features || '',
      short_description: srv.short_description || '',
      imageFile: null,
      imagePreview: srv.image || srv.image_url || fallbackImg,
      image_url: srv.image_url || '',
      is_active: Boolean(srv.is_active),
    });
    setShowCreateForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('title', serviceForm.title);
      formData.append('slug', serviceForm.slug.trim() || toSlug(serviceForm.title));
      formData.append(
        'visual_label',
        (serviceForm.visual_label || serviceForm.title).trim().toUpperCase()
      );
      formData.append('order', String(Number(serviceForm.order) || 0));
      formData.append('tags', serviceForm.tags);
      formData.append('features', serviceForm.features);
      formData.append('short_description', serviceForm.short_description);
      formData.append('image_url', serviceForm.image_url);
      formData.append('is_active', serviceForm.is_active ? 'true' : 'false');
      if (serviceForm.imageFile) {
        formData.append('image', serviceForm.imageFile);
      }

      if (editingServiceId) {
        const updated = await ownerService.updateService(editingServiceId, formData);
        setServices((prev) =>
          prev.map((r) => (r.id === editingServiceId ? updated : r))
        );
        showMessage('success', 'Service updated.');
      } else {
        const created = await ownerService.createService(formData);
        setServices((prev) => [...prev, created]);
        showMessage('success', 'Service added.');
      }

      resetServiceForm();
      setShowCreateForm(false);
      loadDashboard();
    } catch (err) {
      showMessage(
        'error',
        err.response?.data?.slug?.[0] || 'Could not save service.'
      );
    }
  };

  const handleToggleServiceActive = async (srv) => {
    try {
      const updated = await ownerService.updateService(srv.id, {
        is_active: !srv.is_active,
      });
      setServices((prev) => prev.map((r) => (r.id === srv.id ? updated : r)));
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to update service.');
    }
  };

  const handleDeleteService = async (id) => {
    try {
      await ownerService.deleteService(id);
      setServices((prev) => prev.filter((r) => r.id !== id));
      showMessage('success', 'Service removed.');
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to delete service.');
    }
  };

  const resetReviewForm = () => {
    setEditingReviewId(null);
    setReviewForm({
      client_name: '',
      role: '',
      rating: 5,
      quote: '',
      order: 0,
      is_published: true,
    });
  };

  const handleStartEditReview = (rev) => {
    setEditingReviewId(rev.id);
    setReviewForm({
      client_name: rev.client_name || '',
      role: rev.role || '',
      rating: rev.rating ?? 5,
      quote: rev.quote || '',
      order: rev.order ?? 0,
      is_published: Boolean(rev.is_published),
    });
    setShowCreateForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateReview = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...reviewForm,
        rating: Math.min(5, Math.max(1, Number(reviewForm.rating) || 5)),
        order: Number(reviewForm.order) || 0,
      };

      if (editingReviewId) {
        const updated = await ownerService.updateReview(editingReviewId, payload);
        setReviews((prev) =>
          prev.map((r) => (r.id === editingReviewId ? updated : r))
        );
        showMessage('success', 'Client review updated.');
      } else {
        const created = await ownerService.createReview(payload);
        setReviews((prev) => [...prev, created]);
        showMessage('success', 'Client review added.');
      }

      resetReviewForm();
      setShowCreateForm(false);
      loadDashboard();
    } catch {
      showMessage('error', 'Could not save review.');
    }
  };

  const handleToggleReview = async (rev) => {
    try {
      const updated = await ownerService.updateReview(rev.id, {
        is_published: !rev.is_published,
      });
      setReviews((prev) => prev.map((r) => (r.id === rev.id ? updated : r)));
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to update review.');
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await ownerService.deleteReview(id);
      setReviews((prev) => prev.filter((r) => r.id !== id));
      showMessage('success', 'Review deleted.');
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to delete review.');
    }
  };

  const resetTeamForm = () => {
    setEditingTeamId(null);
    setTeamForm({
      name: '',
      designation: '',
      skills: '',
      imageFile: null,
      imagePreview: '',
      image_url: '',
      description: '',
      order: 0,
      is_active: true,
    });
  };

  const handleStartEditTeam = (m) => {
    setEditingTeamId(m.id);
    setTeamForm({
      name: m.name || '',
      designation: m.designation || '',
      skills: m.skills || '',
      imageFile: null,
      imagePreview: m.image || m.image_url || '',
      image_url: m.image_url || '',
      description: m.description || '',
      order: m.order ?? 0,
      is_active: Boolean(m.is_active),
    });
    setShowCreateForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', teamForm.name);
      formData.append('designation', teamForm.designation);
      formData.append('skills', teamForm.skills);
      formData.append('image_url', teamForm.image_url);
      formData.append('description', teamForm.description);
      formData.append('order', String(Number(teamForm.order) || 0));
      formData.append('is_active', teamForm.is_active ? 'true' : 'false');
      if (teamForm.imageFile) {
        formData.append('image', teamForm.imageFile);
      }

      if (editingTeamId) {
        const updated = await ownerService.updateTeamMember(editingTeamId, formData);
        setTeam((prev) => prev.map((r) => (r.id === editingTeamId ? updated : r)));
        showMessage('success', 'Team member updated.');
      } else {
        const created = await ownerService.createTeamMember(formData);
        setTeam((prev) => [...prev, created]);
        showMessage('success', 'Team member added.');
      }
      resetTeamForm();
      setShowCreateForm(false);
      loadDashboard();
    } catch {
      showMessage('error', 'Could not save team member.');
    }
  };

  const handleToggleTeam = async (member) => {
    try {
      const updated = await ownerService.updateTeamMember(member.id, {
        is_active: !member.is_active,
      });
      setTeam((prev) => prev.map((r) => (r.id === member.id ? updated : r)));
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to update team member.');
    }
  };

  const handleDeleteTeam = async (id) => {
    try {
      await ownerService.deleteTeamMember(id);
      setTeam((prev) => prev.filter((r) => r.id !== id));
      showMessage('success', 'Team member removed.');
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to delete team member.');
    }
  };

  const resetFaqForm = () => {
    setEditingFaqId(null);
    setFaqForm({ question: '', answer: '', order: 0, is_active: true });
  };

  const handleStartEditFaq = (f) => {
    setEditingFaqId(f.id);
    setFaqForm({
      question: f.question || '',
      answer: f.answer || '',
      order: f.order ?? 0,
      is_active: Boolean(f.is_active),
    });
    setShowCreateForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateFaq = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...faqForm,
        order: Number(faqForm.order) || 0,
      };
      if (editingFaqId) {
        const updated = await ownerService.updateFaq(editingFaqId, payload);
        setFaqs((prev) => prev.map((r) => (r.id === editingFaqId ? updated : r)));
        showMessage('success', 'FAQ updated.');
      } else {
        const created = await ownerService.createFaq(payload);
        setFaqs((prev) => [...prev, created]);
        showMessage('success', 'FAQ added.');
      }
      resetFaqForm();
      setShowCreateForm(false);
      loadDashboard();
    } catch {
      showMessage('error', 'Could not save FAQ.');
    }
  };

  const handleToggleFaq = async (faq) => {
    try {
      const updated = await ownerService.updateFaq(faq.id, {
        is_active: !faq.is_active,
      });
      setFaqs((prev) => prev.map((r) => (r.id === faq.id ? updated : r)));
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to update FAQ.');
    }
  };

  const handleDeleteFaq = async (id) => {
    try {
      await ownerService.deleteFaq(id);
      setFaqs((prev) => prev.filter((r) => r.id !== id));
      showMessage('success', 'FAQ removed.');
      loadDashboard();
    } catch {
      showMessage('error', 'Failed to delete FAQ.');
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    try {
      const updated = await ownerService.updateSettings(settingsForm);
      setSettingsForm(updated);
      showMessage('success', 'Site settings saved.');
    } catch {
      showMessage('error', 'Failed to save site settings.');
    }
  };

  if (authLoading) {
    return (
      <div className="owner-auth-shell">
        <p className="owner-loading-text">Loading Owner Studio...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="owner-auth-shell">
        <div className="owner-auth-card">
          <div className="owner-auth-head">
            <img src={logo} alt="SAREN TECH" className="owner-auth-logo" />
            <span className="owner-auth-kicker">OWNER ADMIN PANEL</span>
            <h1 className="owner-auth-title">Sign In to Studio</h1>
            <p className="owner-auth-sub">
              Sign in with your Django staff credentials to manage leads,
              projects, services, reviews, team, and settings.
            </p>
          </div>

          {loginError && (
            <div className="owner-alert owner-alert--error" role="alert">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="owner-auth-form">
            <label className="owner-field">
              <span>Username</span>
              <input
                type="text"
                required
                autoComplete="username"
                placeholder="admin"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials((p) => ({ ...p, username: e.target.value }))
                }
              />
            </label>

            <label className="owner-field">
              <span>Password</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                placeholder="Enter password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials((p) => ({ ...p, password: e.target.value }))
                }
              />
            </label>

            <button
              type="submit"
              disabled={loggingIn}
              className="owner-btn-primary owner-auth-submit"
            >
              {loggingIn ? 'Signing In...' : 'Sign In →'}
            </button>
          </form>

          <Link to="/" className="owner-back-link">
            &larr; Back to Website
          </Link>
        </div>
      </div>
    );
  }

  const meta = VIEW_META[activeTab] || VIEW_META.dashboard;
  const canCreate = ['projects', 'services', 'reviews', 'team', 'faqs'].includes(activeTab);

  return (
    <div className="admin-shell">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="admin-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar */}
      <aside className={`admin-sidebar${sidebarOpen ? ' is-open' : ''}`}>
        <div className="admin-sidebar-head">
          <Link to="/" className="admin-brand-link">
            <span className="admin-brand-mark">ST</span>
            <span className="admin-brand-text">
              <strong>SAREN TECH</strong>
              <small>OWNER CONSOLE</small>
            </span>
          </Link>
        </div>

        <nav className="admin-nav" aria-label="Admin Navigation">
          {NAV_GROUPS.map((grp) => (
            <div key={grp.group} className="admin-nav-group">
              <span className="admin-nav-group-label">{grp.group}</span>
              <ul className="admin-nav-list">
                {grp.items.map((item) => {
                  const isActive = activeTab === item.id;
                  const badge =
                    item.badgeKey === 'openInquiries' &&
                    overview.unresolved_inquiries > 0
                      ? overview.unresolved_inquiries
                      : null;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectTab(item.id)}
                        className={`admin-nav-btn${isActive ? ' is-active' : ''}`}
                      >
                        <span className="admin-nav-icon">
                          <NavIcon name={item.icon} />
                        </span>
                        <span className="admin-nav-label">{item.label}</span>
                        {badge !== null && (
                          <span className="admin-nav-badge">{badge}</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-foot">
          <div className="admin-user-card">
            <span className="admin-user-avatar">
              {user.username.slice(0, 2).toUpperCase()}
            </span>
            <div className="admin-user-meta">
              <strong>@{user.username}</strong>
              <span>Owner / Staff</span>
            </div>
          </div>

          <div className="admin-sidebar-links">
            <Link to="/" className="admin-foot-link">
              View Site &#8599;
            </Link>
            <button type="button" onClick={logout} className="admin-foot-logout">
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="admin-workspace">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-toggle"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle sidebar"
            >
              &#9776;
            </button>
            <div>
              <h1 className="admin-page-title">{meta.title}</h1>
              <p className="admin-page-sub">{meta.subtitle}</p>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              onClick={loadDashboard}
              disabled={dataLoading}
              className="owner-btn-sm"
            >
              {dataLoading ? 'Syncing...' : 'Refresh'}
            </button>
            {canCreate && (
              <button
                type="button"
                onClick={() => setShowCreateForm((p) => !p)}
                className="owner-btn-primary"
              >
                {showCreateForm ? 'Close Form' : '+ Add New'}
              </button>
            )}
          </div>
        </header>

        <main className="admin-content">
          {feedback.text && (
            <div
              className={`owner-alert owner-alert--${feedback.type}`}
              role="status"
            >
              {feedback.text}
            </div>
          )}

          {/* DASHBOARD OVERVIEW */}
          {activeTab === 'dashboard' && (
            <div className="admin-dashboard">
              <section className="owner-kpi-grid" aria-label="KPI Overview">
                <button
                  type="button"
                  className="owner-kpi-card ov-kpi-btn"
                  onClick={() => selectTab('inquiries')}
                >
                  <div className="ov-kpi-top">
                    <span className="owner-kpi-label">OPEN INQUIRIES</span>
                    <span className="ov-kpi-icon">
                      <NavIcon name="mail" />
                    </span>
                  </div>
                  <strong className="owner-kpi-value">
                    {overview.unresolved_inquiries}
                  </strong>
                  <span className="owner-kpi-sub">
                    of {overview.total_inquiries} total leads &rarr;
                  </span>
                </button>

                <button
                  type="button"
                  className="owner-kpi-card ov-kpi-btn"
                  onClick={() => selectTab('projects')}
                >
                  <div className="ov-kpi-top">
                    <span className="owner-kpi-label">CLIENT PROJECTS</span>
                    <span className="ov-kpi-icon">
                      <NavIcon name="folder" />
                    </span>
                  </div>
                  <strong className="owner-kpi-value">
                    {overview.total_projects}
                  </strong>
                  <span className="owner-kpi-sub">
                    {overview.featured_projects} featured on site &rarr;
                  </span>
                </button>

                <button
                  type="button"
                  className="owner-kpi-card ov-kpi-btn"
                  onClick={() => selectTab('reviews')}
                >
                  <div className="ov-kpi-top">
                    <span className="owner-kpi-label">PUBLISHED REVIEWS</span>
                    <span className="ov-kpi-icon">
                      <NavIcon name="star" />
                    </span>
                  </div>
                  <strong className="owner-kpi-value">
                    {overview.published_reviews}
                  </strong>
                  <span className="owner-kpi-sub">
                    of {overview.total_reviews} client reviews &rarr;
                  </span>
                </button>

                <button
                  type="button"
                  className="owner-kpi-card owner-kpi-card--dark ov-kpi-btn"
                  onClick={() => selectTab('services')}
                >
                  <div className="ov-kpi-top">
                    <span className="owner-kpi-label">ACTIVE SERVICES</span>
                    <span className="ov-kpi-icon ov-kpi-icon--dark">
                      <NavIcon name="layers" />
                    </span>
                  </div>
                  <strong className="owner-kpi-value">
                    {overview.active_services}
                  </strong>
                  <span className="owner-kpi-sub">
                    of {overview.total_services} total services &rarr;
                  </span>
                </button>
              </section>

              <div className="admin-overview-grid">
                {/* Left: Recent Inquiries Feed */}
                <section className="owner-panel">
                  <div className="admin-panel-head">
                    <div>
                      <h2>Recent Inquiries</h2>
                      <p className="ov-panel-sub">
                        Click any lead to open it in the CRM inbox
                      </p>
                    </div>
                    <button
                      type="button"
                      className="admin-text-link"
                      onClick={() => selectTab('inquiries')}
                    >
                      Open Inbox &rarr;
                    </button>
                  </div>

                  {inquiries.length === 0 ? (
                    <p className="owner-empty">No inquiries received yet.</p>
                  ) : (
                    <div className="ov-lead-list">
                      {inquiries.slice(0, 5).map((item) => {
                        const initials = (item.name || 'CL')
                          .split(' ')
                          .map((w) => w[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase();
                        return (
                          <div
                            key={item.id}
                            className={`ov-lead-row${
                              item.is_resolved ? ' is-resolved' : ''
                            }`}
                          >
                            <button
                              type="button"
                              className="ov-lead-open"
                              onClick={() => {
                                setSelectedInquiryId(item.id);
                                selectTab('inquiries');
                              }}
                            >
                              <span className="inq-avatar">{initials}</span>
                              <div className="ov-lead-info">
                                <div className="ov-lead-head">
                                  <strong>{item.name}</strong>
                                  <span
                                    className={`owner-status-pill${
                                      item.is_resolved ? ' is-resolved' : ' is-open'
                                    }`}
                                  >
                                    {item.is_resolved ? 'Resolved' : 'Open'}
                                  </span>
                                  {item.service_interest && (
                                    <span className="owner-tag-pill">
                                      {item.service_interest}
                                    </span>
                                  )}
                                </div>
                                <p className="ov-lead-msg">{item.message}</p>
                              </div>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleInquiry(item)}
                              className="owner-btn-sm"
                            >
                              {item.is_resolved ? 'Reopen' : 'Resolve'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Right: Studio Health & Quick Actions */}
                <div className="ov-right-stack">
                  <section className="owner-panel">
                    <div className="admin-panel-head">
                      <h2>Website Content Sync</h2>
                      <span className="ov-live-pill">LIVE</span>
                    </div>

                    <div className="ov-health-list">
                      {[
                        {
                          label: 'Services',
                          value: `${overview.active_services} active`,
                          tab: 'services',
                        },
                        {
                          label: 'Client Projects',
                          value: `${overview.total_projects} published`,
                          tab: 'projects',
                        },
                        {
                          label: 'Client Reviews',
                          value: `${overview.published_reviews} live`,
                          tab: 'reviews',
                        },
                        {
                          label: 'Team Members',
                          value: `${overview.active_team} active`,
                          tab: 'team',
                        },
                        {
                          label: 'FAQs',
                          value: `${overview.total_faqs} visible`,
                          tab: 'faqs',
                        },
                        {
                          label: 'WhatsApp & Email',
                          value: settingsForm.whatsapp_number
                            ? 'Configured'
                            : 'Email Only',
                          tab: 'settings',
                        },
                      ].map((row) => (
                        <button
                          key={row.label}
                          type="button"
                          className="ov-health-row"
                          onClick={() => selectTab(row.tab)}
                        >
                          <span className="ov-health-name">{row.label}</span>
                          <span className="ov-health-val">{row.value} &rarr;</span>
                        </button>
                      ))}
                    </div>
                  </section>

                  <section className="owner-panel">
                    <div className="admin-panel-head">
                      <h2>Quick Create</h2>
                    </div>
                    <div className="ov-quick-pills">
                      <button
                        type="button"
                        className="ov-quick-chip"
                        onClick={() => {
                          selectTab('projects');
                          setShowCreateForm(true);
                        }}
                      >
                        + Project
                      </button>
                      <button
                        type="button"
                        className="ov-quick-chip"
                        onClick={() => {
                          selectTab('services');
                          setShowCreateForm(true);
                        }}
                      >
                        + Service
                      </button>
                      <button
                        type="button"
                        className="ov-quick-chip"
                        onClick={() => {
                          selectTab('reviews');
                          setShowCreateForm(true);
                        }}
                      >
                        + Review
                      </button>
                      <button
                        type="button"
                        className="ov-quick-chip"
                        onClick={() => {
                          selectTab('team');
                          setShowCreateForm(true);
                        }}
                      >
                        + Team Member
                      </button>
                      <button
                        type="button"
                        className="ov-quick-chip"
                        onClick={() => {
                          selectTab('faqs');
                          setShowCreateForm(true);
                        }}
                      >
                        + FAQ
                      </button>
                      <button
                        type="button"
                        className="ov-quick-chip"
                        onClick={() => selectTab('settings')}
                      >
                        Site Settings
                      </button>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          )}

          {/* INQUIRIES CRM INBOX */}
          {activeTab === 'inquiries' && (() => {
            const activeInquiry =
              filteredInquiries.find((i) => i.id === selectedInquiryId) ||
              filteredInquiries[0] ||
              null;
            const openCount = inquiries.filter((i) => !i.is_resolved).length;
            const resolvedCount = inquiries.length - openCount;

            return (
              <div className="inq-shell">
                <div className="owner-panel inq-toolbar-card">
                  <div className="owner-panel-toolbar inq-toolbar">
                    <div className="owner-filter-pills">
                      {[
                        { key: 'all', label: `All (${inquiries.length})` },
                        { key: 'open', label: `Open (${openCount})` },
                        { key: 'resolved', label: `Resolved (${resolvedCount})` },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          className={`owner-pill${
                            inquiryFilter === tab.key ? ' is-active' : ''
                          }`}
                          onClick={() => setInquiryFilter(tab.key)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <input
                      type="search"
                      className="owner-search"
                      placeholder="Search by name, email, service..."
                      value={inquiryQuery}
                      onChange={(e) => setInquiryQuery(e.target.value)}
                    />
                  </div>
                </div>

                {filteredInquiries.length === 0 ? (
                  <div className="owner-panel">
                    <p className="owner-empty">
                      No inquiries match your current filter.
                    </p>
                  </div>
                ) : (
                  <div className="inq-inbox-grid">
                    {/* Left: Scannable Lead List */}
                    <div className="inq-list-panel" role="listbox" aria-label="Inquiries">
                      {filteredInquiries.map((item) => {
                        const isSelected = activeInquiry?.id === item.id;
                        const initials = (item.name || 'CL')
                          .split(' ')
                          .map((w) => w[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase();
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`inq-list-item${
                              isSelected ? ' is-selected' : ''
                            }${item.is_resolved ? ' is-resolved' : ''}`}
                            onClick={() => setSelectedInquiryId(item.id)}
                          >
                            <span className="inq-avatar">{initials}</span>
                            <div className="inq-list-main">
                              <div className="inq-list-top">
                                <strong className="inq-list-name">
                                  {item.name}
                                </strong>
                                <span className="inq-list-date">
                                  {new Date(item.created_at).toLocaleDateString(
                                    undefined,
                                    { month: 'short', day: 'numeric' }
                                  )}
                                </span>
                              </div>
                              <div className="inq-list-sub">
                                <span
                                  className={`inq-dot${
                                    item.is_resolved ? ' is-resolved' : ' is-open'
                                  }`}
                                />
                                <span>
                                  {item.service_interest || 'General Inquiry'}
                                </span>
                              </div>
                              <p className="inq-list-preview">{item.message}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Right: Selected Lead Dossier */}
                    {activeInquiry && (
                      <article className="inq-detail-panel">
                        <div className="inq-detail-head">
                          <div className="inq-detail-identity">
                            <span className="inq-avatar inq-avatar--lg">
                              {(activeInquiry.name || 'CL')
                                .split(' ')
                                .map((w) => w[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()}
                            </span>
                            <div>
                              <div className="inq-detail-title-row">
                                <h2 className="inq-detail-name">
                                  {activeInquiry.name}
                                </h2>
                                <span
                                  className={`owner-status-pill${
                                    activeInquiry.is_resolved
                                      ? ' is-resolved'
                                      : ' is-open'
                                  }`}
                                >
                                  {activeInquiry.is_resolved
                                    ? 'Resolved'
                                    : 'Open Lead'}
                                </span>
                              </div>
                              <p className="inq-detail-time">
                                Received{' '}
                                {new Date(
                                  activeInquiry.created_at
                                ).toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="inq-meta-grid">
                          <div className="inq-meta-cell">
                            <span className="inq-meta-label">EMAIL</span>
                            <a
                              href={`mailto:${activeInquiry.email}`}
                              className="inq-meta-link"
                            >
                              {activeInquiry.email}
                            </a>
                          </div>
                          <div className="inq-meta-cell">
                            <span className="inq-meta-label">PHONE</span>
                            {activeInquiry.phone ? (
                              <a
                                href={`tel:${activeInquiry.phone}`}
                                className="inq-meta-link"
                              >
                                {activeInquiry.phone}
                              </a>
                            ) : (
                              <span className="inq-meta-muted">
                                Not provided
                              </span>
                            )}
                          </div>
                          <div className="inq-meta-cell">
                            <span className="inq-meta-label">
                              SERVICE INTEREST
                            </span>
                            <span className="inq-meta-value">
                              {activeInquiry.service_interest || 'General'}
                            </span>
                          </div>
                        </div>

                        <div className="inq-message-box">
                          <span className="inq-meta-label">CLIENT BRIEF</span>
                          <p className="inq-message-text">
                            {activeInquiry.message}
                          </p>
                        </div>

                        <div className="inq-detail-actions">
                          <a
                            href={`mailto:${activeInquiry.email}?subject=${encodeURIComponent(
                              `Re: Your ${activeInquiry.service_interest || 'SAREN TECH'} Inquiry`
                            )}`}
                            className="owner-btn-primary"
                          >
                            Reply via Email &#8599;
                          </a>

                          {activeInquiry.phone && (
                            <a
                              href={`https://wa.me/${activeInquiry.phone.replace(
                                /\D/g,
                                ''
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="owner-btn-sm"
                            >
                              WhatsApp &#8599;
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleInquiry(activeInquiry)}
                            className="owner-btn-sm"
                          >
                            {activeInquiry.is_resolved
                              ? 'Reopen Lead'
                              : 'Mark Resolved'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(activeInquiry.id)}
                            className="owner-btn-sm owner-btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* PROJECTS */}
          {activeTab === 'projects' && (
            <section className="owner-panel">
              {showCreateForm && (
                <form onSubmit={handleCreateProject} className="proj-editor-card">
                  <div className="proj-editor-head">
                    <div>
                      <span className="proj-editor-kicker">
                        {editingProjectId ? 'EDIT CASE STUDY' : 'NEW CASE STUDY'}
                      </span>
                      <h2 className="proj-editor-title">
                        {editingProjectId ? 'Edit Client Project' : 'Add Client Project'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetProjectForm();
                      }}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="proj-editor-grid">
                    {/* Left: Labeled Form Fields */}
                    <div className="proj-editor-fields">
                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Project Title *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Event Booking Platform"
                            value={projectForm.title}
                            onChange={(e) =>
                              setProjectForm((p) => ({ ...p, title: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Category *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Client Web App"
                            value={projectForm.category}
                            onChange={(e) =>
                              setProjectForm((p) => ({ ...p, category: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Client Name</span>
                          <input
                            type="text"
                            placeholder="e.g. Acme Studio"
                            value={projectForm.client_name}
                            onChange={(e) =>
                              setProjectForm((p) => ({
                                ...p,
                                client_name: e.target.value,
                              }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>URL Slug (Optional)</span>
                          <input
                            type="text"
                            placeholder="auto-generated-from-title"
                            value={projectForm.slug}
                            onChange={(e) =>
                              setProjectForm((p) => ({ ...p, slug: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      <label className="proj-field">
                        <span>Live Project URL</span>
                        <input
                          type="url"
                          placeholder="https://client-website.com"
                          value={projectForm.live_url}
                          onChange={(e) =>
                            setProjectForm((p) => ({ ...p, live_url: e.target.value }))
                          }
                        />
                      </label>

                      <div className="proj-field">
                        <span>Tech Stack (comma-separated)</span>
                        <input
                          type="text"
                          placeholder="React.js, Django REST, MySQL"
                          value={projectForm.tech_stack}
                          onChange={(e) =>
                            setProjectForm((p) => ({ ...p, tech_stack: e.target.value }))
                          }
                        />
                        {projectForm.tech_stack.trim() && (
                          <div className="proj-tag-preview">
                            {projectForm.tech_stack
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean)
                              .map((tag) => (
                                <span key={tag} className="proj-tech-chip">
                                  #{tag}
                                </span>
                              ))}
                          </div>
                        )}
                      </div>

                      <label className="proj-field">
                        <span>Project Description *</span>
                        <textarea
                          required
                          rows={3}
                          placeholder="Describe what you built for the client and the impact delivered..."
                          value={projectForm.summary}
                          onChange={(e) =>
                            setProjectForm((p) => ({ ...p, summary: e.target.value }))
                          }
                        />
                      </label>
                    </div>

                    {/* Right: Thumbnail Dropzone & Live Preview */}
                    <div className="proj-editor-media">
                      <span className="proj-media-label">
                        LAPTOP SCREENSHOT (16:10)
                      </span>

                      <label className="proj-dropzone">
                        {projectForm.thumbnailPreview || projectForm.thumbnail_url ? (
                          <div className="proj-dropzone-preview">
                            <img
                              src={
                                projectForm.thumbnailPreview ||
                                projectForm.thumbnail_url
                              }
                              alt="Project thumbnail preview"
                            />
                            <div className="proj-dropzone-actions">
                              <span className="proj-dropzone-change">
                                Replace
                              </span>
                              <button
                                type="button"
                                className="proj-dropzone-remove"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setProjectForm((p) => ({
                                    ...p,
                                    thumbnailFile: null,
                                    thumbnailPreview: '',
                                    thumbnail_url: '',
                                  }));
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="proj-dropzone-empty">
                            <span className="proj-dropzone-icon">&#8679;</span>
                            <strong>Upload Screenshot</strong>
                            <small>PNG, JPG or WEBP &middot; 16:10 ratio</small>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="proj-file-hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setProjectForm((p) => ({
                              ...p,
                              thumbnailFile: file,
                              thumbnailPreview: file
                                ? URL.createObjectURL(file)
                                : '',
                            }));
                          }}
                        />
                      </label>

                      <label className="proj-field">
                        <span>Or Paste Thumbnail URL</span>
                        <input
                          type="url"
                          placeholder="https://example.com/screenshot.png"
                          value={projectForm.thumbnail_url}
                          onChange={(e) =>
                            setProjectForm((p) => ({
                              ...p,
                              thumbnail_url: e.target.value,
                            }))
                          }
                        />
                      </label>

                      <label className="proj-featured-toggle">
                        <input
                          type="checkbox"
                          checked={projectForm.featured}
                          onChange={(e) =>
                            setProjectForm((p) => ({
                              ...p,
                              featured: e.target.checked,
                            }))
                          }
                        />
                        <span>
                          <strong>Feature on Home Page</strong>
                          <small>Highlight in Client Projects section</small>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="proj-editor-footer">
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetProjectForm();
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="owner-btn-primary">
                      {editingProjectId ? 'Save Changes →' : 'Publish Project →'}
                    </button>
                  </div>
                </form>
              )}

              {projects.length === 0 ? (
                <p className="owner-empty">No projects yet. Click &ldquo;+ Add New&rdquo; to create one.</p>
              ) : (
                <div className="owner-list">
                  {projects.map((proj) => {
                    const thumbSrc = proj.thumbnail || proj.thumbnail_url;
                    const tags = proj.tech_stack
                      ? proj.tech_stack
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean)
                      : [];
                    return (
                      <article key={proj.id} className="owner-row-card proj-row-card">
                        {thumbSrc ? (
                          <img
                            src={thumbSrc}
                            alt={proj.title}
                            className="proj-row-thumb"
                          />
                        ) : (
                          <div className="proj-row-thumb proj-row-thumb--empty">
                            NO IMG
                          </div>
                        )}
                        <div className="owner-row-main">
                          <div className="owner-row-top">
                            <h3 className="owner-row-title">{proj.title}</h3>
                            <span className="owner-tag-pill">{proj.category}</span>
                            {proj.featured && (
                              <span className="owner-status-pill is-open">Featured</span>
                            )}
                          </div>
                          <div className="owner-row-meta">
                            <span>/{proj.slug}</span>
                            {proj.client_name && <span>&middot; {proj.client_name}</span>}
                            {proj.live_url && (
                              <a href={proj.live_url} target="_blank" rel="noreferrer">
                                &middot; Live &#8599;
                              </a>
                            )}
                          </div>
                          <p className="owner-row-body">{proj.summary}</p>
                          {tags.length > 0 && (
                            <div className="proj-tag-preview">
                              {tags.map((tag) => (
                                <span key={tag} className="proj-tech-chip">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="owner-row-actions">
                          <button
                            type="button"
                            onClick={() => handleStartEditProject(proj)}
                            className="owner-btn-sm"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(proj)}
                            className="owner-btn-sm"
                          >
                            {proj.featured ? 'Unfeature' : 'Feature'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(proj.id)}
                            className="owner-btn-sm owner-btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* SERVICES */}
          {activeTab === 'services' && (
            <section className="owner-panel">
              {showCreateForm && (
                <form onSubmit={handleCreateService} className="proj-editor-card">
                  <div className="proj-editor-head">
                    <div>
                      <span className="proj-editor-kicker">
                        {editingServiceId ? 'EDIT CAPABILITY' : 'CAPABILITY ENTRY'}
                      </span>
                      <h2 className="proj-editor-title">
                        {editingServiceId ? 'Edit Service' : 'Add Service'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetServiceForm();
                      }}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="proj-editor-grid">
                    {/* Left: Labeled Service Details */}
                    <div className="proj-editor-fields">
                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Service Title *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Website Development"
                            value={serviceForm.title}
                            onChange={(e) =>
                              setServiceForm((p) => ({ ...p, title: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Visual Badge Label</span>
                          <input
                            type="text"
                            placeholder="e.g. WEBSITE"
                            value={serviceForm.visual_label}
                            onChange={(e) =>
                              setServiceForm((p) => ({
                                ...p,
                                visual_label: e.target.value,
                              }))
                            }
                          />
                        </label>
                      </div>

                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>URL Slug (Optional)</span>
                          <input
                            type="text"
                            placeholder="auto-generated-from-title"
                            value={serviceForm.slug}
                            onChange={(e) =>
                              setServiceForm((p) => ({ ...p, slug: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Display Order</span>
                          <input
                            type="number"
                            min="0"
                            placeholder="0"
                            value={serviceForm.order}
                            onChange={(e) =>
                              setServiceForm((p) => ({ ...p, order: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      <div className="proj-field">
                        <span>Tech &amp; Capability Tags (comma-separated)</span>
                        <input
                          type="text"
                          placeholder="React.js, Vite, Responsive UI, SEO Ready"
                          value={serviceForm.tags}
                          onChange={(e) =>
                            setServiceForm((p) => ({ ...p, tags: e.target.value }))
                          }
                        />
                        {serviceForm.tags.trim() && (
                          <div className="proj-tag-preview">
                            {serviceForm.tags
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean)
                              .map((tag) => (
                                <span key={tag} className="proj-tech-chip">
                                  #{tag}
                                </span>
                              ))}
                          </div>
                        )}
                      </div>

                      <label className="proj-field">
                        <span>Short Description *</span>
                        <textarea
                          required
                          rows={2}
                          placeholder="Brief overview of what this service delivers..."
                          value={serviceForm.short_description}
                          onChange={(e) =>
                            setServiceForm((p) => ({
                              ...p,
                              short_description: e.target.value,
                            }))
                          }
                        />
                      </label>

                      <label className="proj-field">
                        <span>Key Deliverables (one per line)</span>
                        <textarea
                          rows={3}
                          placeholder={"Responsive layouts for desktop & mobile\nClean React frontend architecture\nSEO-ready fast page load"}
                          value={serviceForm.features}
                          onChange={(e) =>
                            setServiceForm((p) => ({ ...p, features: e.target.value }))
                          }
                        />
                      </label>
                    </div>

                    {/* Right: Illustration Upload & Preview */}
                    <div className="proj-editor-media">
                      <span className="proj-media-label">
                        SERVICE ILLUSTRATION
                      </span>

                      <label className="proj-dropzone">
                        {serviceForm.imagePreview || serviceForm.image_url ? (
                          <div className="proj-dropzone-preview">
                            <img
                              src={serviceForm.imagePreview || serviceForm.image_url}
                              alt="Service illustration preview"
                            />
                            <div className="proj-dropzone-actions">
                              <span className="proj-dropzone-change">
                                Replace
                              </span>
                              <button
                                type="button"
                                className="proj-dropzone-remove"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setServiceForm((p) => ({
                                    ...p,
                                    imageFile: null,
                                    imagePreview: '',
                                    image_url: '',
                                  }));
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="proj-dropzone-empty">
                            <span className="proj-dropzone-icon">&#8679;</span>
                            <strong>Upload Illustration</strong>
                            <small>Transparent PNG recommended</small>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="proj-file-hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setServiceForm((p) => ({
                              ...p,
                              imageFile: file,
                              imagePreview: file ? URL.createObjectURL(file) : '',
                            }));
                          }}
                        />
                      </label>

                      <label className="proj-field">
                        <span>Or Paste Illustration URL</span>
                        <input
                          type="url"
                          placeholder="https://example.com/service.png"
                          value={serviceForm.image_url}
                          onChange={(e) =>
                            setServiceForm((p) => ({
                              ...p,
                              image_url: e.target.value,
                            }))
                          }
                        />
                      </label>

                      <label className="proj-featured-toggle">
                        <input
                          type="checkbox"
                          checked={serviceForm.is_active}
                          onChange={(e) =>
                            setServiceForm((p) => ({
                              ...p,
                              is_active: e.target.checked,
                            }))
                          }
                        />
                        <span>
                          <strong>Active on Website</strong>
                          <small>Display on Services page &amp; Home</small>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="proj-editor-footer">
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetServiceForm();
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="owner-btn-primary">
                      {editingServiceId ? 'Save Changes →' : 'Publish Service →'}
                    </button>
                  </div>
                </form>
              )}

              {services.length === 0 ? (
                <p className="owner-empty">No services yet. Click &ldquo;+ Add New&rdquo; to create one.</p>
              ) : (
                <div className="owner-list">
                  {services.map((srv) => {
                    const imgSrc =
                      srv.image ||
                      srv.image_url ||
                      SERVICES_DATA.find((s) => s.id === srv.slug)?.image;
                    const tagList = srv.tags
                      ? srv.tags
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean)
                      : [];
                    return (
                      <article
                        key={srv.id}
                        className={`owner-row-card proj-row-card${
                          !srv.is_active ? ' is-muted' : ''
                        }`}
                      >
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={srv.title}
                            className="proj-row-thumb"
                          />
                        ) : (
                          <div className="proj-row-thumb proj-row-thumb--empty">
                            NO IMG
                          </div>
                        )}
                        <div className="owner-row-main">
                          <div className="owner-row-top">
                            <h3 className="owner-row-title">{srv.title}</h3>
                            {srv.visual_label && (
                              <span className="owner-tag-pill">
                                {srv.visual_label}
                              </span>
                            )}
                            <span
                              className={`owner-status-pill${
                                srv.is_active ? ' is-open' : ' is-resolved'
                              }`}
                            >
                              {srv.is_active ? 'Active' : 'Hidden'}
                            </span>
                            <span className="owner-tag-pill">
                              Order #{srv.order}
                            </span>
                          </div>
                          <p className="owner-row-body">{srv.short_description}</p>
                          {tagList.length > 0 && (
                            <div className="proj-tag-preview">
                              {tagList.map((tag) => (
                                <span key={tag} className="proj-tech-chip">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="owner-row-actions">
                          <button
                            type="button"
                            onClick={() => handleStartEditService(srv)}
                            className="owner-btn-sm"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleServiceActive(srv)}
                            className="owner-btn-sm"
                          >
                            {srv.is_active ? 'Hide' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteService(srv.id)}
                            className="owner-btn-sm owner-btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* REVIEWS */}
          {activeTab === 'reviews' && (
            <section className="owner-panel">
              {showCreateForm && (
                <form onSubmit={handleCreateReview} className="proj-editor-card">
                  <div className="proj-editor-head">
                    <div>
                      <span className="proj-editor-kicker">
                        {editingReviewId ? 'EDIT TESTIMONIAL' : 'NEW TESTIMONIAL'}
                      </span>
                      <h2 className="proj-editor-title">
                        {editingReviewId ? 'Edit Client Review' : 'Add Client Review'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetReviewForm();
                      }}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="proj-editor-grid">
                    {/* Left: Labeled Review Fields */}
                    <div className="proj-editor-fields">
                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Client Name *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Rahul Sharma"
                            value={reviewForm.client_name}
                            onChange={(e) =>
                              setReviewForm((p) => ({
                                ...p,
                                client_name: e.target.value,
                              }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Project / Role *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Web Platform Project"
                            value={reviewForm.role}
                            onChange={(e) =>
                              setReviewForm((p) => ({ ...p, role: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Star Rating (1–5)</span>
                          <input
                            type="number"
                            min="1"
                            max="5"
                            value={reviewForm.rating}
                            onChange={(e) =>
                              setReviewForm((p) => ({ ...p, rating: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Display Order</span>
                          <input
                            type="number"
                            min="0"
                            value={reviewForm.order}
                            onChange={(e) =>
                              setReviewForm((p) => ({ ...p, order: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      <label className="proj-field">
                        <span>Client Quote *</span>
                        <textarea
                          required
                          rows={4}
                          placeholder="Write what the client shared about working with SAREN TECH..."
                          value={reviewForm.quote}
                          onChange={(e) =>
                            setReviewForm((p) => ({ ...p, quote: e.target.value }))
                          }
                        />
                      </label>
                    </div>

                    {/* Right: Live Review Card Preview + Publish Toggle */}
                    <div className="proj-editor-media">
                      <span className="proj-media-label">LIVE CARD PREVIEW</span>

                      <div className="rev-preview-card">
                        <div className="rev-preview-top">
                          <span className="rev-preview-stars">
                            {'★'.repeat(
                              Math.min(5, Math.max(1, Number(reviewForm.rating) || 5))
                            )}
                          </span>
                          <span className="rev-preview-role">
                            {reviewForm.role || 'PROJECT ROLE'}
                          </span>
                        </div>

                        <p className="rev-preview-quote">
                          &ldquo;
                          {reviewForm.quote ||
                            'Client testimonial preview will appear here as you type...'}
                          &rdquo;
                        </p>

                        <div className="rev-preview-author">
                          <span className="rev-preview-avatar">
                            {(reviewForm.client_name || 'CR')
                              .split(' ')
                              .map((w) => w[0])
                              .join('')
                              .slice(0, 2)
                              .toUpperCase()}
                          </span>
                          <div>
                            <strong className="rev-preview-name">
                              {reviewForm.client_name || 'Client Name'}
                            </strong>
                            <small className="rev-preview-meta">
                              Verified Client
                            </small>
                          </div>
                        </div>
                      </div>

                      <label className="proj-featured-toggle">
                        <input
                          type="checkbox"
                          checked={reviewForm.is_published}
                          onChange={(e) =>
                            setReviewForm((p) => ({
                              ...p,
                              is_published: e.target.checked,
                            }))
                          }
                        />
                        <span>
                          <strong>Publish on Home Page</strong>
                          <small>Show in Client Reviews stack</small>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="proj-editor-footer">
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetReviewForm();
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="owner-btn-primary">
                      {editingReviewId ? 'Save Changes →' : 'Publish Review →'}
                    </button>
                  </div>
                </form>
              )}

              {reviews.length === 0 ? (
                <p className="owner-empty">No client reviews yet. Click &ldquo;+ Add New&rdquo; to publish one.</p>
              ) : (
                <div className="owner-list">
                  {reviews.map((rev) => (
                    <article
                      key={rev.id}
                      className={`owner-row-card${!rev.is_published ? ' is-muted' : ''}`}
                    >
                      <div className="owner-row-main">
                        <div className="owner-row-top">
                          <h3 className="owner-row-title">{rev.client_name}</h3>
                          <span className="owner-tag-pill">{rev.role}</span>
                          <span className="owner-status-pill is-open">
                            {'★'.repeat(rev.rating)}
                          </span>
                          <span
                            className={`owner-status-pill${
                              rev.is_published ? ' is-open' : ' is-resolved'
                            }`}
                          >
                            {rev.is_published ? 'Published' : 'Hidden'}
                          </span>
                        </div>
                        <p className="owner-row-body">&ldquo;{rev.quote}&rdquo;</p>
                      </div>
                      <div className="owner-row-actions">
                        <button
                          type="button"
                          onClick={() => handleStartEditReview(rev)}
                          className="owner-btn-sm"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleReview(rev)}
                          className="owner-btn-sm"
                        >
                          {rev.is_published ? 'Hide' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(rev.id)}
                          className="owner-btn-sm owner-btn-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* TEAM */}
          {activeTab === 'team' && (
            <section className="owner-panel">
              {showCreateForm && (
                <form onSubmit={handleCreateTeam} className="proj-editor-card">
                  <div className="proj-editor-head">
                    <div>
                      <span className="proj-editor-kicker">
                        {editingTeamId ? 'EDIT MEMBER' : 'STUDIO MEMBER'}
                      </span>
                      <h2 className="proj-editor-title">
                        {editingTeamId ? 'Edit Team Member' : 'Add Team Member'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetTeamForm();
                      }}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="proj-editor-grid">
                    <div className="proj-editor-fields">
                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Full Name *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Ananya Verma"
                            value={teamForm.name}
                            onChange={(e) =>
                              setTeamForm((p) => ({ ...p, name: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Designation *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Full-Stack Engineer"
                            value={teamForm.designation}
                            onChange={(e) =>
                              setTeamForm((p) => ({
                                ...p,
                                designation: e.target.value,
                              }))
                            }
                          />
                        </label>
                      </div>

                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Core Skills (comma-separated)</span>
                          <input
                            type="text"
                            placeholder="e.g. React.js, Python, Django, MySQL"
                            value={teamForm.skills}
                            onChange={(e) =>
                              setTeamForm((p) => ({ ...p, skills: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Display Order</span>
                          <input
                            type="number"
                            min="0"
                            placeholder="0"
                            value={teamForm.order}
                            onChange={(e) =>
                              setTeamForm((p) => ({ ...p, order: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      {teamForm.skills.trim() && (
                        <div className="proj-tag-preview">
                          {teamForm.skills
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean)
                            .map((sk) => (
                              <span key={sk} className="proj-tech-chip">
                                {sk}
                              </span>
                            ))}
                        </div>
                      )}

                      <label className="proj-field">
                        <span>Short Bio *</span>
                        <textarea
                          required
                          rows={3}
                          placeholder="e.g. Leads frontend architecture, responsive UI systems, and client platform delivery."
                          value={teamForm.description}
                          onChange={(e) =>
                            setTeamForm((p) => ({
                              ...p,
                              description: e.target.value,
                            }))
                          }
                        />
                      </label>
                    </div>

                    <div className="proj-editor-media">
                      <span className="proj-media-label">MEMBER PHOTO</span>

                      <label className="proj-dropzone">
                        {teamForm.imagePreview || teamForm.image_url ? (
                          <div className="proj-dropzone-preview">
                            <img
                              src={teamForm.imagePreview || teamForm.image_url}
                              alt="Team member portrait preview"
                              style={{ objectPosition: 'center top' }}
                            />
                            <div className="proj-dropzone-actions">
                              <span className="proj-dropzone-change">
                                Replace
                              </span>
                              <button
                                type="button"
                                className="proj-dropzone-remove"
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  setTeamForm((p) => ({
                                    ...p,
                                    imageFile: null,
                                    imagePreview: '',
                                    image_url: '',
                                  }));
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="proj-dropzone-empty">
                            <span className="proj-dropzone-icon">&#8679;</span>
                            <strong>Upload Portrait Photo</strong>
                            <small>PNG, JPG or WEBP &middot; Square / Portrait</small>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="proj-file-hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0] || null;
                            setTeamForm((p) => ({
                              ...p,
                              imageFile: file,
                              imagePreview: file ? URL.createObjectURL(file) : '',
                            }));
                          }}
                        />
                      </label>

                      <label className="proj-field">
                        <span>Or Paste Photo URL (Optional)</span>
                        <input
                          type="url"
                          placeholder="https://example.com/member-photo.jpg"
                          value={teamForm.image_url}
                          onChange={(e) =>
                            setTeamForm((p) => ({
                              ...p,
                              image_url: e.target.value,
                            }))
                          }
                        />
                      </label>

                      <label className="proj-featured-toggle">
                        <input
                          type="checkbox"
                          checked={teamForm.is_active}
                          onChange={(e) =>
                            setTeamForm((p) => ({
                              ...p,
                              is_active: e.target.checked,
                            }))
                          }
                        />
                        <span>
                          <strong>Active on About Page</strong>
                          <small>Show in THE TEAM directory</small>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="proj-editor-footer">
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetTeamForm();
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="owner-btn-primary">
                      {editingTeamId ? 'Save Changes →' : 'Save Member →'}
                    </button>
                  </div>
                </form>
              )}

              {team.length === 0 ? (
                <p className="owner-empty">No team members yet. Click &ldquo;+ Add New&rdquo; to add one.</p>
              ) : (
                <div className="owner-list">
                  {team.map((m) => {
                    const skillList = m.skills
                      ? m.skills
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean)
                      : [];
                    const memberPhoto = m.image || m.image_url;
                    return (
                      <article
                        key={m.id}
                        className={`owner-row-card proj-row-card${
                          !m.is_active ? ' is-muted' : ''
                        }`}
                      >
                        {memberPhoto ? (
                          <img
                            src={memberPhoto}
                            alt={m.name}
                            className="proj-row-thumb"
                            style={{ objectPosition: 'center top' }}
                          />
                        ) : (
                          <div className="proj-row-thumb proj-row-thumb--empty">
                            NO PHOTO
                          </div>
                        )}
                        <div className="owner-row-main">
                          <div className="owner-row-top">
                            <h3 className="owner-row-title">{m.name}</h3>
                            <span className="owner-tag-pill">{m.designation}</span>
                            <span
                              className={`owner-status-pill${
                                m.is_active ? ' is-open' : ' is-resolved'
                              }`}
                            >
                              {m.is_active ? 'Active' : 'Hidden'}
                            </span>
                            <span className="owner-tag-pill">Order #{m.order}</span>
                          </div>
                          <p className="owner-row-body">{m.description}</p>
                          {skillList.length > 0 && (
                            <div className="proj-tag-preview">
                              {skillList.map((sk) => (
                                <span key={sk} className="proj-tech-chip">
                                  {sk}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="owner-row-actions">
                          <button
                            type="button"
                            onClick={() => handleStartEditTeam(m)}
                            className="owner-btn-sm"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleTeam(m)}
                            className="owner-btn-sm"
                          >
                            {m.is_active ? 'Hide' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTeam(m.id)}
                            className="owner-btn-sm owner-btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* FAQS */}
          {activeTab === 'faqs' && (
            <section className="owner-panel">
              {showCreateForm && (
                <form onSubmit={handleCreateFaq} className="proj-editor-card">
                  <div className="proj-editor-head">
                    <div>
                      <span className="proj-editor-kicker">
                        {editingFaqId ? 'EDIT QUESTION' : 'KNOWLEDGE BASE'}
                      </span>
                      <h2 className="proj-editor-title">
                        {editingFaqId ? 'Edit FAQ' : 'Add FAQ'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetFaqForm();
                      }}
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="proj-editor-grid">
                    <div className="proj-editor-fields">
                      <div className="proj-field-row">
                        <label className="proj-field">
                          <span>Question *</span>
                          <input
                            type="text"
                            required
                            placeholder="e.g. How long does a project take?"
                            value={faqForm.question}
                            onChange={(e) =>
                              setFaqForm((p) => ({ ...p, question: e.target.value }))
                            }
                          />
                        </label>

                        <label className="proj-field">
                          <span>Display Order</span>
                          <input
                            type="number"
                            min="0"
                            value={faqForm.order}
                            onChange={(e) =>
                              setFaqForm((p) => ({ ...p, order: e.target.value }))
                            }
                          />
                        </label>
                      </div>

                      <label className="proj-field">
                        <span>Answer *</span>
                        <textarea
                          required
                          rows={4}
                          placeholder="Clear, concise answer shown in the FAQ accordion..."
                          value={faqForm.answer}
                          onChange={(e) =>
                            setFaqForm((p) => ({ ...p, answer: e.target.value }))
                          }
                        />
                      </label>
                    </div>

                    <div className="proj-editor-media">
                      <span className="proj-media-label">ACCORDION PREVIEW</span>

                      <div className="rev-preview-card">
                        <strong className="rev-preview-name">
                          {faqForm.question || 'Your FAQ question here?'}
                        </strong>
                        <p className="rev-preview-quote">
                          {faqForm.answer || 'FAQ answer preview will appear here...'}
                        </p>
                      </div>

                      <label className="proj-featured-toggle">
                        <input
                          type="checkbox"
                          checked={faqForm.is_active}
                          onChange={(e) =>
                            setFaqForm((p) => ({
                              ...p,
                              is_active: e.target.checked,
                            }))
                          }
                        />
                        <span>
                          <strong>Show on Website</strong>
                          <small>Display in Home FAQs section</small>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="proj-editor-footer">
                    <button
                      type="button"
                      className="owner-btn-sm"
                      onClick={() => {
                        setShowCreateForm(false);
                        resetFaqForm();
                      }}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="owner-btn-primary">
                      {editingFaqId ? 'Save Changes →' : 'Publish FAQ →'}
                    </button>
                  </div>
                </form>
              )}

              {faqs.length === 0 ? (
                <p className="owner-empty">No FAQs yet. Click &ldquo;+ Add New&rdquo; to create one.</p>
              ) : (
                <div className="owner-list">
                  {faqs.map((f) => (
                    <article
                      key={f.id}
                      className={`owner-row-card${!f.is_active ? ' is-muted' : ''}`}
                    >
                      <div className="owner-row-main">
                        <div className="owner-row-top">
                          <h3 className="owner-row-title">{f.question}</h3>
                          <span
                            className={`owner-status-pill${
                              f.is_active ? ' is-open' : ' is-resolved'
                            }`}
                          >
                            {f.is_active ? 'Visible' : 'Hidden'}
                          </span>
                          <span className="owner-tag-pill">Order #{f.order}</span>
                        </div>
                        <p className="owner-row-body">{f.answer}</p>
                      </div>
                      <div className="owner-row-actions">
                        <button
                          type="button"
                          onClick={() => handleStartEditFaq(f)}
                          className="owner-btn-sm"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleFaq(f)}
                          className="owner-btn-sm"
                        >
                          {f.is_active ? 'Hide' : 'Show'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFaq(f.id)}
                          className="owner-btn-sm owner-btn-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* SETTINGS */}
          {activeTab === 'settings' && (
            <section className="owner-panel">
              <form onSubmit={handleSaveSettings} className="proj-editor-card">
                <div className="proj-editor-head">
                  <div>
                    <span className="proj-editor-kicker">CONFIGURATION</span>
                    <h2 className="proj-editor-title">
                      Studio Contact &amp; Social Links
                    </h2>
                  </div>
                </div>
                <div className="proj-editor-grid">
                  <div className="proj-editor-fields">
                    <div className="proj-field-row">
                      <label className="proj-field">
                        <span>Contact Email *</span>
                        <input
                          type="email"
                          required
                          placeholder="info.sarentechnology@zohomail.in"
                          value={settingsForm.email || ''}
                          onChange={(e) =>
                            setSettingsForm((p) => ({ ...p, email: e.target.value }))
                          }
                        />
                      </label>
                      <label className="proj-field">
                        <span>WhatsApp Number (with country code)</span>
                        <input
                          type="text"
                          placeholder="e.g. 919876543210"
                          value={settingsForm.whatsapp_number || ''}
                          onChange={(e) =>
                            setSettingsForm((p) => ({
                              ...p,
                              whatsapp_number: e.target.value,
                            }))
                          }
                        />
                      </label>
                    </div>
                    <div className="proj-field-row">
                      <label className="proj-field">
                        <span>Instagram URL</span>
                        <input
                          type="url"
                          placeholder="https://www.instagram.com/saren_tech/"
                          value={settingsForm.instagram_url || ''}
                          onChange={(e) =>
                            setSettingsForm((p) => ({
                              ...p,
                              instagram_url: e.target.value,
                            }))
                          }
                        />
                      </label>
                      <label className="proj-field">
                        <span>LinkedIn URL</span>
                        <input
                          type="url"
                          placeholder="https://www.linkedin.com/company/..."
                          value={settingsForm.linkedin_url || ''}
                          onChange={(e) =>
                            setSettingsForm((p) => ({
                              ...p,
                              linkedin_url: e.target.value,
                            }))
                          }
                        />
                      </label>
                    </div>
                    <div className="proj-field-row">
                      <label className="proj-field">
                        <span>X (Twitter) URL</span>
                        <input
                          type="url"
                          placeholder="https://x.com/..."
                          value={settingsForm.x_url || ''}
                          onChange={(e) =>
                            setSettingsForm((p) => ({ ...p, x_url: e.target.value }))
                          }
                        />
                      </label>
                      <label className="proj-field">
                        <span>YouTube URL</span>
                        <input
                          type="url"
                          placeholder="https://www.youtube.com/@..."
                          value={settingsForm.youtube_url || ''}
                          onChange={(e) =>
                            setSettingsForm((p) => ({
                              ...p,
                              youtube_url: e.target.value,
                            }))
                          }
                        />
                      </label>
                    </div>
                    <label className="proj-field">
                      <span>Facebook URL</span>
                      <input
                        type="url"
                        placeholder="https://www.facebook.com/..."
                        value={settingsForm.facebook_url || ''}
                        onChange={(e) =>
                          setSettingsForm((p) => ({
                            ...p,
                            facebook_url: e.target.value,
                          }))
                        }
                      />
                    </label>
                  </div>

                  <div className="proj-editor-media">
                    <span className="proj-media-label">LIVE SITE PREVIEW</span>
                    <div className="rev-preview-card">
                      <div>
                        <span className="inq-meta-label">PRIMARY EMAIL</span>
                        <strong className="rev-preview-name">
                          {settingsForm.email || 'info.sarentechnology@zohomail.in'}
                        </strong>
                      </div>
                      <div>
                        <span className="inq-meta-label">WHATSAPP</span>
                        <strong className="rev-preview-name">
                          {settingsForm.whatsapp_number
                            ? `+${settingsForm.whatsapp_number.replace(/\D/g, '')}`
                            : 'Not configured'}
                        </strong>
                      </div>
                      <div>
                        <span className="inq-meta-label">ACTIVE SOCIALS</span>
                        <div className="proj-tag-preview">
                          {[
                            { label: 'Instagram', val: settingsForm.instagram_url },
                            { label: 'LinkedIn', val: settingsForm.linkedin_url },
                            { label: 'X', val: settingsForm.x_url },
                            { label: 'YouTube', val: settingsForm.youtube_url },
                            { label: 'Facebook', val: settingsForm.facebook_url },
                          ]
                            .filter((s) => Boolean(s.val))
                            .map((s) => (
                              <span key={s.label} className="proj-tech-chip">
                                {s.label}
                              </span>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="proj-editor-footer">
                  <button type="submit" className="owner-btn-primary">
                    Save Settings &rarr;
                  </button>
                </div>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
