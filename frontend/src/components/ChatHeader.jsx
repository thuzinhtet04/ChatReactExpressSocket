import React from 'react'
import { X } from 'lucide-react'
import { useChatStore } from '../store/useChatStore'
import { useAuthStore } from '../store/useAuthStore'
import placeholderPhoto from '../../public/avatar.png'

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore()
  const { onlineUsers } = useAuthStore()

  if (!selectedUser) return null

  const isOnline = onlineUsers.includes(selectedUser?._id) || selectedUser?.isOnline

  return (
    <div className="border-b border-base-300 px-4 py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative shrink-0">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img
                  src={selectedUser?.profilePic || placeholderPhoto}
                  alt={selectedUser?.fullName || selectedUser?.name || 'User'}
                />
              </div>
            </div>
            <span
              className={[
                'absolute bottom-0 right-0 h-3 w-3 rounded-full ring-2 ring-base-100',
                isOnline ? 'bg-success' : 'bg-base-300',
              ].join(' ')}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0">
            <div className="truncate font-semibold">
              {selectedUser?.fullName || selectedUser?.name || 'Unknown user'}
            </div>
            <div className="text-sm text-base-content/60">
              {isOnline ? 'Online' : 'Offline'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSelectedUser(null)}
          className="btn btn-ghost btn-sm btn-circle"
          aria-label="Close chat"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

export default ChatHeader
