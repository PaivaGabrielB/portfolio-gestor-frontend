import client from './client'

export const getProjects = (params) =>
  client.get('/projetos', { params }).then((r) => r.data)

export const getProject = (id) =>
  client.get(`/projetos/${id}`).then((r) => r.data)

export const createProject = (data) =>
  client.post('/projetos', data).then((r) => r.data)

export const updateProject = (id, data) =>
  client.put(`/projetos/${id}`, data).then((r) => r.data)

export const deleteProject = (id) =>
  client.delete(`/projetos/${id}`)

export const updateProjectStatus = (id, status) =>
  client.patch(`/projetos/${id}/status`, { status }).then((r) => r.data)

export const getProjectMembers = (id) =>
  client.get(`/projetos/${id}/membros`).then((r) => r.data)

export const addProjectMember = (id, membroId) =>
  client.post(`/projetos/${id}/membros`, { membroId })

export const removeProjectMember = (id, membroId) =>
  client.delete(`/projetos/${id}/membros/${membroId}`)
