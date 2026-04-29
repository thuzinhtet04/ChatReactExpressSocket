import React, { useRef, useState } from 'react'
import { Image, SendHorizontal, X } from 'lucide-react'
import { useChatStore } from '../store/useChatStore'

const MessageInput = () => {
  const fileInputRef = useRef(null)
  const [message, setMessage] = useState('')
  const [selectedImages, setSelectedImages] = useState([])
  const { sendMessage } = useChatStore();

  const handleMessageChange = (event) => {
    setMessage(event.target.value)
    event.target.style.height = 'auto'
    event.target.style.height = `${Math.min(event.target.scrollHeight, 180)}px`
  }

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onloadend = () => {
        resolve(reader.result)
      }

      reader.onerror = () => {
        reject(new Error(`Failed to read file: ${file.name}`))
      }

      reader.readAsDataURL(file)
    })

  const handleImageChange = async (event) => {
    const files = Array.from(event.target.files || [])
    if (!files.length) return

    try {
      const nextImages = await Promise.all(
        files.map(async (file, index) => ({
          id: `${file.name}-${file.size}-${file.lastModified}-${index}`,
          file,
          preview: await readFileAsDataUrl(file),
        })),
      )

      setSelectedImages((currentImages) => [...currentImages, ...nextImages])
    } catch (error) {
      console.error('Failed to preview image:', error)
    } finally {
      event.target.value = ''
    }
  }

  const removeSelectedImage = (imageId) => {
    setSelectedImages((currentImages) =>
      currentImages.filter((image) => image.id !== imageId),
    )
  }

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim() && !selectedImages.length === 0) return;
    try {
      console.log({ text: message.trim(), image: selectedImages[0]?.preview }, selectedImages)
      await sendMessage({ text: message.trim(), image: selectedImages[0]?.preview })
      setMessage('')
      setSelectedImages([])
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (error) {
      console.error('Failed to send message : ', error)
    }
  }

  return (
    <div className="border-t border-base-300  p-4">
      <div className="flex flex-col gap-3">
        {selectedImages.length ? (
          <div className="flex flex-wrap gap-3">
            {selectedImages.map((image) => (
              <div
                key={image.id}
                className="relative h-20 w-20 overflow-hidden rounded-2xl border border-base-300 bg-base-200"
              >
                <img
                  src={image.preview}
                  alt={image.file.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeSelectedImage(image.id)}
                  className="btn btn-xs btn-circle absolute right-1 top-1 min-h-0 h-6 w-6 border-0 bg-base-100/90 hover:bg-base-100"
                  aria-label={`Remove ${image.file.name}`}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        ) : null}

        <div className="flex items-end gap-3">
          <div className="flex-1 rounded-2xl border border-base-300  px-3 py-2">
            <textarea
              value={message}
              onChange={handleMessageChange}
              rows={1}
              placeholder="Type your message..."
              className="w-full resize-none overflow-y-auto bg-transparent outline-none max-h-[180px]"
            />

          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageChange}
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn btn-circle btn-ghost border border-base-300"
            aria-label="Choose image"
          >
            <Image size={20} />
          </button>

          <button
            onClick={handleSendMessage}
            type="button"
            className="btn btn-circle btn-primary"
            aria-label="Send message"
          >
            <SendHorizontal size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default MessageInput
