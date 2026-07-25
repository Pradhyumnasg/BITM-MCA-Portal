'use client'

import React, { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Shield, User as UserIcon, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

type UserRecord = {
  id: string
  name: string
  email: string
  role: 'student' | 'faculty' | 'admin' | 'hod'
  created_at: string
}

interface UserListProps {
  currentUserRole: string
  currentUserId: string
}

export default function UserList({ currentUserRole, currentUserId }: UserListProps) {
  const [users, setUsers] = useState<UserRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'error' } | null>(null)
  
  const supabase = createClient()
  const isAdmin = currentUserRole === 'admin'

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('name', { ascending: true })
      
      if (error) throw error
      setUsers(data || [])
    } catch (err: any) {
      console.error('Error fetching users:', err)
      setFeedback({ text: 'Failed to load users: ' + err.message, type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleRoleChange = async (userId: string, newRole: 'student' | 'faculty' | 'admin' | 'hod') => {
    if (!isAdmin) return
    setUpdatingId(userId)
    setFeedback(null)

    try {
      const { error: userError } = await supabase
        .from('users')
        .update({ role: newRole })
        .eq('id', userId)

      if (userError) throw userError

      if (newRole === 'faculty' || newRole === 'hod') {
        await supabase
          .from('faculty')
          .upsert({ id: userId, department: 'MCA' })
      } else if (newRole === 'student') {
        await supabase
          .from('students')
          .upsert({ id: userId, usn: 'PENDING_' + userId.slice(0, 8).toUpperCase() })
      }

      setUsers(prev =>
        prev.map(u => (u.id === userId ? { ...u, role: newRole } : u))
      )
      setFeedback({ text: 'User role updated successfully.', type: 'success' })
    } catch (err: any) {
      console.error('Error updating role:', err)
      setFeedback({ text: 'Failed to update role: ' + err.message, type: 'error' })
    } finally {
      setUpdatingId(null)
    }
  }

  const getFacultyOrder = (user: UserRecord): number => {
    const email = (user.email || '').toLowerCase()
    const name = (user.name || '').toLowerCase()

    if (email.includes('girish') || name.includes('girish')) return 1
    if (email.includes('hayath') || name.includes('hayath')) return 2
    if (email.includes('sharvan') || name.includes('sharvani')) return 3
    if (email.includes('subhashree') || name.includes('subhashree')) return 4
    if (email.includes('jennifer') || name.includes('jennifer')) return 5
    if (email.includes('prakash') || name.includes('prakash')) return 6
    if (email.includes('harshitha') || name.includes('harshitha')) return 7
    if (email.includes('sreelakshmi') || name.includes('sreelakshmi')) return 8
    if (email.includes('nida') || name.includes('nida')) return 9
    if (email.includes('pradhyumn') || name.includes('pradhyumn')) return 10

    return 99
  }

  const sortedUsers = [...users].sort((a, b) => {
    return getFacultyOrder(a) - getFacultyOrder(b)
  })

  const renderRoleTag = (user: UserRecord) => {
    const cleanEmail = (user.email || '').toLowerCase()
    const isGirish = cleanEmail.includes('girish')
    const isPradhyumn = cleanEmail.includes('pradhyumn')
    const isAdminUser = user.role === 'admin' || isGirish || isPradhyumn

    // 1. Admin / HOD Dual Admin Role — Red Badge
    if (isAdminUser) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black uppercase rounded-lg tracking-wider bg-red-100 text-[#7c0014] border border-red-200 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#7c0014]" />
          {isGirish ? 'HOD & ADMIN' : 'ADMIN'}
        </span>
      )
    }

    // 2. Faculty Role — Purple Badge
    if (user.role === 'faculty' || user.role === 'hod') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black uppercase rounded-lg tracking-wider bg-purple-100 text-purple-900 border border-purple-200 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-purple-600" />
          Faculty
        </span>
      )
    }

    // 3. Student Role — Editable via dropdown for Admin, or Green Tag
    if (isAdmin && user.id !== currentUserId) {
      return (
        <div className="flex items-center gap-2">
          <select
            value={user.role}
            onChange={(e) => handleRoleChange(user.id, e.target.value as any)}
            disabled={updatingId === user.id}
            className="bg-emerald-50 border border-emerald-300 text-emerald-950 hover:border-emerald-500 rounded-lg px-2.5 py-1 text-xs font-black uppercase outline-none focus:border-emerald-600 transition-all cursor-pointer"
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="hod">HOD</option>
            <option value="admin">Admin</option>
          </select>
          {updatingId === user.id && <Loader2 className="h-3.5 w-3.5 animate-spin text-[#7c0014]" />}
        </div>
      )
    }

    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black uppercase rounded-lg tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-200 shadow-xs">
        <span className="w-2 h-2 rounded-full bg-emerald-600" />
        Student
      </span>
    )
  }

  const getFacultyAvatar = (user: UserRecord): string => {
    const email = (user.email || '').toLowerCase()
    const name = (user.name || '').toLowerCase()

    if (email.includes('girish') || name.includes('girish')) return '/faculty/girish-kumar.jpg'
    if (email.includes('hayath') || name.includes('hayath')) return '/faculty/hayath-ali.jpg'
    if (email.includes('sharvan') || name.includes('sharvani')) return '/faculty/sharvani.jpg'
    if (email.includes('subhashree') || name.includes('subhashree')) return '/faculty/subhashree.jpg'
    if (email.includes('jennifer') || name.includes('jennifer')) return '/faculty/jennifer-mary.jpg'
    if (email.includes('prakash') || name.includes('prakash')) return '/faculty/prakash.jpg'
    if (email.includes('harshitha') || name.includes('harshitha')) return '/faculty/mm-harshitha.jpg'
    if (email.includes('sreelakshmi') || name.includes('sreelakshmi')) return '/faculty/sreelakshmi.jpg'
    if (email.includes('nida') || name.includes('nida')) return '/faculty/nida-fatima.jpg'
    if (email.includes('pradhyumn') || name.includes('pradhyumn')) return '/faculty/pradhyumn.jpg'

    return ''
  }

  const getDisplayEmail = (user: UserRecord): string => {
    const email = (user.email || '').toLowerCase()
    const name = (user.name || '').toLowerCase()

    if (email.includes('girish') || name.includes('girish')) return 'girishkumar@bitm.edu.in'
    if (email.includes('hayath') || name.includes('hayath')) return 'dr.hayathali@bitm.edu.in'
    if (email.includes('sharvan') || name.includes('sharvani')) return 'sharvani@bitm.edu.in'
    if (email.includes('subhashree') || name.includes('subhashree')) return 'subhashree@bitm.edu.in'
    if (email.includes('jennifer') || name.includes('jennifer')) return 'jennifermary@bitm.edu.in'
    if (email.includes('prakash') || name.includes('prakash')) return 'prakash@bitm.edu.in'
    if (email.includes('harshitha') || name.includes('harshitha')) return 'harshitha@bitm.edu.in'
    if (email.includes('sreelakshmi') || name.includes('sreelakshmi')) return 'sreelakshmi.j@bitm.edu.in'
    if (email.includes('nida') || name.includes('nida')) return 'nidafatima@bitm.edu.in'
    if (email.includes('pradhyumn') || name.includes('pradhyumn')) return 'pradhyumn@bitm.edu.in'

    return user.email
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#7c0014]" />
            User Role Management
          </h3>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Registered users categorized by role tags (Admin, Faculty & HOD, Student).
          </p>
        </div>
      </div>

      {/* Feedback Messages */}
      {feedback && (
        <div className={`mb-4 px-4 py-3 rounded-xl border flex items-center gap-2 text-sm font-medium ${
          feedback.type === 'success'
            ? 'bg-green-50 border-green-200 text-green-700'
            : 'bg-red-50 border-red-200 text-red-700'
        }`}>
          {feedback.type === 'success' ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center text-gray-500">
          <Loader2 className="h-8 w-8 animate-spin text-[#7c0014] mb-2" />
          <p className="text-sm font-bold">Loading user directory...</p>
        </div>
      ) : sortedUsers.length > 0 ? (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#7c0014] text-white text-xs font-black uppercase tracking-wider">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-5">Email</th>
                <th className="py-3.5 px-5">Role Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-800">
              {sortedUsers.map((user, idx) => {
                const formattedName = (user.email.toLowerCase() === 'pradhyumn@bitm.edu.in' || user.name.toLowerCase() === 'pradhyumn')
                  ? 'Mr. Pradhyumn SG'
                  : user.name

                const avatarUrl = getFacultyAvatar(user)

                return (
                  <tr key={user.id} className={`hover:bg-[#7c0014]/5 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/60'}`}>
                    <td className="py-3.5 px-5 font-bold text-gray-900 flex items-center gap-3">
                      {avatarUrl ? (
                        <img
                          src={avatarUrl}
                          alt={formattedName}
                          className="w-9 h-9 rounded-full object-cover border-2 border-[#7c0014]/20 shadow-xs shrink-0"
                          onError={(e) => {
                            // Fallback to initial avatar if image fails to load
                            (e.target as HTMLElement).style.display = 'none';
                            const fallback = (e.target as HTMLElement).nextElementSibling as HTMLElement;
                            if (fallback) fallback.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div
                        className="w-9 h-9 rounded-full bg-[#7c0014]/10 border border-[#7c0014]/20 flex items-center justify-center text-[#7c0014] shrink-0"
                        style={{ display: avatarUrl ? 'none' : 'flex' }}
                      >
                        <UserIcon className="w-4 h-4" />
                      </div>
                      <span>{formattedName}</span>
                      {user.id === currentUserId && (
                        <span className="text-[10px] bg-[#7c0014] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">YOU</span>
                      )}
                    </td>
                    <td className="py-3.5 px-5 font-mono text-xs font-semibold text-gray-600">{getDisplayEmail(user)}</td>
                    <td className="py-3.5 px-5">
                      {renderRoleTag(user)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="py-12 text-center text-gray-500 font-medium">
          <p className="text-sm">No registered users found.</p>
        </div>
      )}
    </div>
  )
}
