import { useEffect } from 'react'

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="toast-container" role="alert" aria-live="polite">
      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} remove={() => removeToast(t.id)} />
      ))}
    </div>
  )
}

function ToastItem({ toast, remove }) {
  useEffect(() => {
    const timer = setTimeout(remove, 3500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className={`toast toast-${toast.type}`} onClick={remove}>
      <span>{toast.type === 'success' ? '✅' : '❌'}</span>
      <span>{toast.message}</span>
    </div>
  )
}
