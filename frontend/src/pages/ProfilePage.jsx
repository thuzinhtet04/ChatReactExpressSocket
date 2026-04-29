import React, { useEffect, useMemo, useState } from 'react'
import { useAuthStore } from '../store/useAuthStore'

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [photoPreview, setPhotoPreview] = useState('')
  const [photoFile, setPhotoFile] = useState(null)
  console.log(authUser)

  useEffect(() => {
    setFullName(authUser?.fullName || '')
    setEmail(authUser?.email || '')
    setPhotoPreview(authUser?.profilePic || '')
    setPhotoFile(null)
  }, [authUser])

  const placeholderPhoto = useMemo(() => {
    return "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><rect width='160' height='160' fill='%23e5e7eb'/><circle cx='80' cy='62' r='26' fill='%239ca3af'/><path d='M30 140c8-28 32-44 50-44s42 16 50 44' fill='%239ca3af'/></svg>"
  }, [])

  const memberSince = useMemo(() => {
    const value = authUser?.createdAt
    if (!value) return '—'
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return '—'
    return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
  }, [authUser?.createdAt])

  const handleSubmit = async (event) => {
    event.preventDefault()
    const payload = { fullName }
    if (photoFile) {
      payload.profilePicFile = photoFile
    }
    await updateProfile(payload)
  }

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const previewUrl = URL.createObjectURL(file)
    setPhotoPreview(previewUrl)
    setPhotoFile(file)
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-base-200 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-lg">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body gap-6 px-8 py-10">
            <div className="flex items-center gap-4">
              <div className="avatar overflow-visible">
                <div className="relative w-20 overflow-visible rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                  <img
                    src={photoPreview || placeholderPhoto}
                    alt="Profile"
                    className="h-full w-full rounded-full object-cover"
                  />
                  <input
                    id="profile-photo-input"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                    disabled={isUpdatingProfile}
                  />
                  <label
                    htmlFor="profile-photo-input"
                    className="btn btn-circle btn-xs absolute -bottom-2 -right-2"
                    aria-label="Change profile photo"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="M14 9l-2-2-2 2" />
                      <path d="M12 7v7" />
                      <rect x="4" y="9" width="16" height="11" rx="2" />
                      <path d="M9 4h6l1 2H8l1-2z" />
                    </svg>
                  </label>
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
                <p className="text-sm text-base-content/70">
                  Manage your personal information
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-base-200/60 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-sm font-semibold">Account information</h2>
                  <p className="text-xs text-base-content/60">
                    Basic details about your account.
                  </p>
                </div>
                <span className="badge badge-success badge-outline">Active</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-base-100 p-3">
                  <p className="text-xs text-base-content/60">Member since</p>
                  <p className="mt-1 font-medium">{memberSince}</p>
                </div>
                <div className="rounded-xl bg-base-100 p-3">
                  <p className="text-xs text-base-content/60">Account status</p>
                  <p className="mt-1 font-medium">Active</p>
                </div>
              </div>
            </div>

            {/* {isUpdatingProfile ? (
              <p className="text-sm text-base-content/60">
                Uploading photo...
              </p>
            ) : null} */}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <label className="form-control gap-2">
                <span className="label-text font-medium">Full name</span>
                <input
                  className="input input-bordered w-full"
                  type="text"
                  placeholder="Your full name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </label>

              <label className="form-control gap-2">
                <span className="label-text font-medium">Email</span>
                <input
                  className="input input-bordered w-full"
                  type="email"
                  value={email}
                  readOnly
                />
              </label>

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={isUpdatingProfile}
              >
                {isUpdatingProfile ? 'Updating...' : 'Update profile'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
