import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getMembers, createMember } from '../api/members'

export const useMembers = () =>
  useQuery({
    queryKey: ['members'],
    queryFn: getMembers,
  })

export const useCreateMember = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createMember,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['members'] }),
  })
}
