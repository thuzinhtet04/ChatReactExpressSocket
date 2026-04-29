import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { useAuthStore } from '../store/useAuthStore'

const LoginPage = () => {

  const { login } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  // Submit placeholder: you can wire it to your store/API later.
  const submit = async (values) => {
    await login(values)
  }

  const onValidSubmit = async (values) => {
    try {
      await submit(values)
    } catch (err) {
      toast.error(err?.message || 'Submit failed')
    }
  }

  const onInvalidSubmit = () => {
    toast.error('Please fix the form errors and try again.')
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-base-200 px-4 py-12 sm:py-16">
      <div className="mx-auto grid w-full max-w-5xl items-stretch justify-center ">
        <div className="card bg-base-100 shadow-xl min-w-sm">
          <div className="card-body gap-8 px-8 py-10">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <h1 className="text-2xl font-bold tracking-tight">Log in</h1>
                <span className="badge badge-outline">Secure</span>
              </div>
              <p className="text-sm text-base-content/70">
                Welcome back. Please sign in to continue.
              </p>
            </div>

            <form onSubmit={handleSubmit(onValidSubmit, onInvalidSubmit)} className="flex flex-col gap-6">
              <label className="form-control gap-2">
                <span className="label-text font-medium">Email</span>
                <input
                  className="input input-bordered w-full"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: 'Enter a valid email address',
                    },
                  })}
                />
                {errors.email?.message ? (
                  <p className="text-error text-xs">{errors.email.message}</p>
                ) : null}
              </label>

              <label className="form-control gap-2">
                <div className="flex items-center justify-between gap-3">
                  <span className="label-text font-medium">Password</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-xs"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="relative">
                  <input
                    className="input input-bordered w-full"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Your password"
                    aria-invalid={errors.password ? 'true' : 'false'}
                    {...register('password', {
                      required: 'Password is required',
                    })}
                  />
                </div>
                {errors.password?.message ? (
                  <p className="text-error text-xs">{errors.password.message}</p>
                ) : null}
              </label>

              <div className="flex items-center justify-between gap-4">
                <label className="label cursor-pointer justify-start gap-3 px-0">
                  <input type="checkbox" className="checkbox checkbox-sm" />
                  <span className="label-text text-sm">Remember me</span>
                </label>
                <span className="text-xs text-base-content/60">
                  Tip: use a strong password
                </span>
              </div>

              <div className="flex flex-col gap-4 pt-1">
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="loading loading-spinner loading-sm" />
                      Signing in…
                    </span>
                  ) : (
                    'Sign in'
                  )}
                </button>

                <p className="text-center text-sm text-base-content/70">
                  Don&apos;t have an account?{' '}
                  <Link className="link link-primary font-medium" to="/signup">
                    Sign up
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* <div className="hidden md:block">
          <div className="card h-full bg-base-100 shadow-xl">
            <div className="card-body px-10 py-10">
              <div className="flex h-full flex-col justify-between gap-10">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    Your account, protected
                  </div>
                  <h2 className="text-3xl font-bold leading-tight">
                    Sign in and pick up right where you left off.
                  </h2>
                  <p className="text-sm text-base-content/70">
                    Manage your profile, update your photo, and keep your account details up to date.
                  </p>
                </div>

                <div className="stats stats-vertical bg-base-200/60 shadow">
                  <div className="stat">
                    <div className="stat-title">Fast</div>
                    <div className="stat-value text-lg">1-click access</div>
                    <div className="stat-desc">Stay signed in on trusted devices</div>
                  </div>
                  <div className="stat">
                    <div className="stat-title">Secure</div>
                    <div className="stat-value text-lg">Private</div>
                    <div className="stat-desc">Your data stays in your account</div>
                  </div>
                </div>

                <p className="text-xs text-base-content/50">
                  By logging in, you agree to our terms and privacy policy.
                </p>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default LoginPage
