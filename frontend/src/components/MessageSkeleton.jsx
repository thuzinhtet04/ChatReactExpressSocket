import React from 'react'

const MessageSkeleton = () => {
  const skeletonMessages = Array.from({ length: 6 }, (_, index) => ({
    id: index,
    isOwnMessage: index % 2 === 1,
    widthClass: ['w-24', 'w-40', 'w-32', 'w-52', 'w-28', 'w-44'][index],
  }))

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 ">
      {skeletonMessages.map((message) => (
        <div
          key={message.id}
          className={`chat ${message.isOwnMessage ? 'chat-end' : 'chat-start'}`}
        >
          <div className="chat-image avatar">
            <div className="w-10 rounded-full skeleton shrink-0" />
          </div>

          <div className="chat-header mb-1">
            <div className="skeleton h-3 w-16" />
          </div>

          <div className="chat-bubble bg-transparent p-0 shadow-none">
            <div
              className={`skeleton h-12 ${message.widthClass} rounded-2xl`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default MessageSkeleton
