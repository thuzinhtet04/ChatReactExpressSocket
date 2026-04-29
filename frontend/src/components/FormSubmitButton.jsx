import { useFormStatus } from 'react-dom'

/**
 * Must render inside a <form> — reads pending state from React 19's form actions.
 */
export default function FormSubmitButton({
  children,
  pendingLabel,
  className = 'btn btn-primary w-full',
}) {
  const { pending } = useFormStatus()
  console.log(pending , 'pending')


  return (
    <button type="submit" className={className} disabled={pending}>
      {pending ? pendingLabel : children}
    </button>
  )
}
