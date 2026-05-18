import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  updateProjectStatus,
  getProjectMembers,
  addProjectMember,
  removeProjectMember,
} from '../api/projects'

export const useProjects = (params) =>
  useQuery({
    queryKey: ['projects', params],
    queryFn: () => getProjects(params),
  })

export const useProject = (id) =>
  useQuery({
    queryKey: ['project', id],
    queryFn: () => getProject(id),
    enabled: !!id,
  })

export const useProjectMembers = (id) =>
  useQuery({
    queryKey: ['project-members', id],
    queryFn: () => getProjectMembers(id),
    enabled: !!id,
  })

export const useCreateProject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createProject,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  })
}

export const useUpdateProject = (id) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => updateProject(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] })
      qc.invalidateQueries({ queryKey: ['project', id] })
    },
  })
}

export const useDeleteProject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteProject,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
  })
}

export const useUpdateProjectStatus = (id) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (status) => updateProjectStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['project', id] })
      qc.invalidateQueries({ queryKey: ['projects'] })
      qc.invalidateQueries({ queryKey: ['portfolio-report'] })
    },
  })
}

export const useAddProjectMember = (id) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (membroId) => addProjectMember(id, membroId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['project-members', id] })
      qc.invalidateQueries({ queryKey: ['project', id] })
    },
  })
}

export const useRemoveProjectMember = (id) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (membroId) => removeProjectMember(id, membroId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['project-members', id] })
      qc.invalidateQueries({ queryKey: ['project', id] })
    },
  })
}
