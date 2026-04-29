import React, { useEffect, useMemo, useState } from 'react'
import { useChatStore } from '../store/useChatStore'
import placeholderPhoto from '../../public/avatar.png'
import { useAuthStore } from '../store/useAuthStore'

const SideBar = () => {
    const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading   } = useChatStore()
    const {onlineUsers} = useAuthStore()
    const [showOnlyOnline, setShowOnlyOnline] = useState(false)

    useEffect(() => {
        getUsers()
    }, [getUsers])


    const visibleUsers = useMemo(() => (showOnlyOnline ? users.filter(user => onlineUsers.includes(user._id)) : users), [users, onlineUsers, showOnlyOnline])

    if (isUsersLoading) return <SkeletonSidebar />

    return (
        <aside className="w-full  border-r border-base-300 h-full">
            <div className="p-3 border-b border-base-300 flex items-center justify-between gap-3">
                <div className="font-bold">
                    Contacts <span className="text-sm font-semibold text-base-content/60">(Online: {onlineUsers?.length})</span>
                </div>

                <label className="label cursor-pointer gap-2 p-0">
                    <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={showOnlyOnline}
                        onChange={(e) => setShowOnlyOnline(e.target.checked)}
                    />
                    <span className="label-text text-sm">Only online</span>
                </label>
            </div>

            <div className="p-2 overflow-y-auto h-[calc(100%-56px)]">
                {visibleUsers?.length ? (
                    visibleUsers.map((u) => {
                        const isActive = selectedUser?._id === u?._id
                        return (
                            <button
                                key={u?._id}
                                type="button"
                                onClick={() => setSelectedUser(u)}
                                className={`
                                    w-full flex items-center gap-3 p-2 rounded-lg text-left hover:bg-base-500 transition
                                    ${isActive ? 'bg-gray-600' : ''}
                                    `}
                            >
                                <div className="relative">
                                    <div className="avatar placeholder">
                                        <div className="bg-base-300 text-base-content w-10 rounded-full">
                                            <img className="text-sm font-bold" src={u?.profilePic || placeholderPhoto} alt={u?.fullName || u?.name || 'Unknown'} />
                                        </div>
                                    </div>
                                    <span
                                        className={`
                                            absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-base-100
                                           ${onlineUsers.includes(u._id)  ? 'bg-success' : 'bg-base-300'}
                                        `}
                                        aria-hidden="true"
                                    />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="font-semibold truncate">{u?.fullName || u?.name || 'Unknown'}</div>
                                    <div className="text-xs text-base-content/60">{onlineUsers.includes(u._id) ? 'Online' : 'Offline'}</div>
                                </div>
                            </button>
                        )
                    })
                ) : (
                    <div className="text-sm text-base-content/60 p-3">No users found.</div>
                )}
            </div>
        </aside>
    )
}

export default SideBar

const SkeletonSidebar = () => {
    return (
        <aside className="w-full bg-base-100 border-r border-base-300 h-full">
            <div className="p-3 border-b border-base-300 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <div className="skeleton h-4 w-24" />
                    <div className="skeleton h-3 w-20" />
                </div>
                <div className="flex items-center gap-2">
                    <div className="skeleton h-5 w-5 rounded" />
                    {/* <div className="skeleton h-3 w-16" /> */}
                </div>
            </div>

            <div className="p-2 space-y-2">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg">
                        <div className="skeleton h-10 w-10 rounded-full" />
                        <div className="flex-1">
                            <div className="skeleton h-4 w-32" />
                            <div className="skeleton h-3 w-20 mt-2" />
                        </div>
                    </div>
                ))}
            </div>
        </aside>
    )
}