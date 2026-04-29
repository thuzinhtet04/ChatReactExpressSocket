import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { useAuthStore } from '../store/useAuthStore'

const SignUpPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()
  const { signup } = useAuthStore();
  // Submit placeholder: you can wire it to your store/API later.
  const submit = async (values) => {
    await signup(values)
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
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-base-200 px-4 py-12 sm:py-16">
      <div className="w-full max-w-md">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body gap-8 px-8 py-10">
            <div className="space-y-2 text-center">
              <h1 className="text-2xl font-bold tracking-tight">Sign up</h1>
              <p className="text-sm text-base-content/70">Create your account</p>
            </div>

            <form onSubmit={handleSubmit(onValidSubmit, onInvalidSubmit)} className="flex flex-col gap-6">
              <label className="form-control gap-2">
                <span className="label-text font-medium">Full name</span>
                <input
                  className="input input-bordered w-full"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={errors.fullName ? 'true' : 'false'}
                  {...register('fullName', {
                    required: 'Full name is required',
                    minLength: {
                      value: 2,
                      message: 'Full name must be at least 2 characters',
                    },
                  })}
                />
                {errors.fullName?.message ? (
                  <p className="text-error text-xs">{errors.fullName.message}</p>
                ) : null}
              </label>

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
                <span className="label-text font-medium">Password</span>
                <input
                  className="input input-bordered w-full"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Choose a password"
                  aria-invalid={errors.password ? 'true' : 'false'}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters',
                    },
                  })}
                />
                {errors.password?.message ? (
                  <p className="text-error text-xs">{errors.password.message}</p>
                ) : null}
              </label>

              <div className="flex flex-col gap-4 pt-2">
                <button
                  type="submit"
                  className="btn btn-primary w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating…' : 'Create account'}
                </button>

                <p className="text-center text-sm text-base-content/70">
                  Already have an account?{' '}
                  <Link className="link link-primary font-medium" to="/login">
                    Log in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage
