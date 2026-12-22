import api from './api';

export const ownerService = {
  async getOverview() {
    const { data } = await api.get('/owner/overview/');
    return data;
  },

  // Inquiries
  async getInquiries() {
    const { data } = await api.get('/owner/inquiries/');
    return data;
  },
  async updateInquiry(id, payload) {
    const { data } = await api.patch(`/owner/inquiries/${id}/`, payload);
    return data;
  },
  async deleteInquiry(id) {
    await api.delete(`/owner/inquiries/${id}/`);
  },

  // Projects
  async getProjects() {
    const { data } = await api.get('/owner/projects/');
    return data;
  },
  async createProject(payload) {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const { data } = await api.post(
      '/owner/projects/',
      payload,
      isFormData
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : undefined
    );
    return data;
  },
  async updateProject(id, payload) {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const { data } = await api.patch(
      `/owner/projects/${id}/`,
      payload,
      isFormData
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : undefined
    );
    return data;
  },
  async deleteProject(id) {
    await api.delete(`/owner/projects/${id}/`);
  },

  // Services
  async getServices() {
    const { data } = await api.get('/owner/services/');
    return data;
  },
  async createService(payload) {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const { data } = await api.post(
      '/owner/services/',
      payload,
      isFormData
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : undefined
    );
    return data;
  },
  async updateService(id, payload) {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const { data } = await api.patch(
      `/owner/services/${id}/`,
      payload,
      isFormData
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : undefined
    );
    return data;
  },
  async deleteService(id) {
    await api.delete(`/owner/services/${id}/`);
  },

  // Client Reviews
  async getReviews() {
    const { data } = await api.get('/owner/reviews/');
    return data;
  },
  async createReview(payload) {
    const { data } = await api.post('/owner/reviews/', payload);
    return data;
  },
  async updateReview(id, payload) {
    const { data } = await api.patch(`/owner/reviews/${id}/`, payload);
    return data;
  },
  async deleteReview(id) {
    await api.delete(`/owner/reviews/${id}/`);
  },

  // Team Members
  async getTeam() {
    const { data } = await api.get('/owner/team/');
    return data;
  },
  async createTeamMember(payload) {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const { data } = await api.post(
      '/owner/team/',
      payload,
      isFormData
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : undefined
    );
    return data;
  },
  async updateTeamMember(id, payload) {
    const isFormData = typeof FormData !== 'undefined' && payload instanceof FormData;
    const { data } = await api.patch(
      `/owner/team/${id}/`,
      payload,
      isFormData
        ? { headers: { 'Content-Type': 'multipart/form-data' } }
        : undefined
    );
    return data;
  },
  async deleteTeamMember(id) {
    await api.delete(`/owner/team/${id}/`);
  },

  // FAQs
  async getFaqs() {
    const { data } = await api.get('/owner/faqs/');
    return data;
  },
  async createFaq(payload) {
    const { data } = await api.post('/owner/faqs/', payload);
    return data;
  },
  async updateFaq(id, payload) {
    const { data } = await api.patch(`/owner/faqs/${id}/`, payload);
    return data;
  },
  async deleteFaq(id) {
    await api.delete(`/owner/faqs/${id}/`);
  },

  // Site Settings
  async getSettings() {
    const { data } = await api.get('/owner/settings/');
    return data;
  },
  async updateSettings(payload) {
    const { data } = await api.patch('/owner/settings/', payload);
    return data;
  },
};
