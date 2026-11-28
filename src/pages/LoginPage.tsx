import { useState, type FormEvent } from 'react'
import { Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { errorMessage } from '../lib/errors'
import { Button } from '../components/ui/Button'
import { StatusMessage } from '../components/ui/StatusMessage'
import { AuthBrand } from '../components/auth/AuthBrand'

export function LoginPage() {
  const { session, loading, error: sessionError, recovering, signIn, requestPasswordReset } = useAuth()
  const [mode, setMode] = useState<'login' | 'forgot'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  if (loading) return <div className="auth-screen"><div className="panel auth-panel auth-loading">Cargando sesión…</div></div>
  if (session && !recovering) return <Navigate to="/" replace/>
  if (session && recovering) return <Navigate to="/restablecer-clave" replace/>

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    setMessage(null)
    try {
      if (mode === 'login') await signIn(email.trim(), password)
      else {
        await requestPasswordReset(email.trim())
        setMessage('Si existe una cuenta con ese correo y podemos enviar el mensaje, recibirás un enlace. Si no llega, intentá más tarde.')
      }
    } catch (failure) {
      const message = errorMessage(failure)
      setError(/invalid login credentials/i.test(message)
        ? 'El correo o la contraseña no son correctos.' : message)
    } finally {
      setBusy(false)
    }
  }

  return <div className="auth-screen"><div className="panel auth-panel">
    <AuthBrand/>
    <div className="auth-content">
      <h1>{mode === 'login' ? 'Iniciá sesión' : 'Recuperar contraseña'}</h1>
      <p>{mode === 'login' ? 'Ingresá a la gestión comercial de Punto Drinks.' : 'Solicitá un enlace para restablecer tu contraseña.'}</p>
      {sessionError && <StatusMessage message={sessionError}/>}
      {error && <StatusMessage message={error}/>}
      {message && <StatusMessage tone="success" message={message}/>}
      <form onSubmit={submit} className="auth-form" aria-busy={busy}>
        <label className="field"><span>Correo electrónico</span><div><input type="email" autoComplete="email" inputMode="email" required disabled={busy} value={email} onChange={event => { setEmail(event.target.value); setError(null) }}/></div></label>
        {mode === 'login' && <>
          <label className="field" htmlFor="login-password"><span>Contraseña</span></label>
          <div className="auth-password-field">
            <input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required disabled={busy} value={password}
              onChange={event => { setPassword(event.target.value); setError(null) }}
              onKeyDown={event => setCapsLock(event.getModifierState('CapsLock'))}
              onKeyUp={event => setCapsLock(event.getModifierState('CapsLock'))}
              onBlur={() => setCapsLock(false)}/>
            <button type="button" disabled={busy} aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} aria-pressed={showPassword}
              onClick={() => setShowPassword(value => !value)}>{showPassword ? 'Ocultar' : 'Mostrar'}</button>
          </div>
          {capsLock && <p className="auth-hint" role="status">Bloq Mayús está activado.</p>}
        </>}
        <Button className="confirm" disabled={busy || Boolean(sessionError)} type="submit">{busy ? mode === 'login' ? 'Ingresando…' : 'Enviando…' : mode === 'login' ? 'Ingresar' : 'Enviar enlace'}</Button>
      </form>
      <div className="auth-help"><button type="button" className="text-link auth-link" disabled={busy} onClick={() => { setMode(mode === 'login' ? 'forgot' : 'login'); setError(null); setMessage(null); setPassword(''); setShowPassword(false); setCapsLock(false) }}>
        {mode === 'login' ? 'Olvidé mi contraseña' : 'Volver al ingreso'}
      </button></div>
    </div>
  </div></div>
}
