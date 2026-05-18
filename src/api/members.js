import client from './client'

export const getMembers = () =>
  client.get('/membros').then((r) => r.data)

export const getMember = (id) =>
  client.get(`/membros/${id}`).then((r) => r.data)

export const createMember = (data) =>
  client.post('/membros', data).then((r) => r.data)
