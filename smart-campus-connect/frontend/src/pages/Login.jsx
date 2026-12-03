import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (event) => {
    event.preventDefault()
    const role = email.trim().toLowerCase().split('@')[0]
    if (['student', 'faculty', 'admin'].includes(role) && password) {
      setError('')
      onLogin(role)
      navigate(`/${role}`)
    } else {
      setError('Use a campus email beginning with student, faculty, or admin.')
    }
  }

  return (
    <main className="login-screen">
      <div className="login-decoration decoration-left" />
      <div className="login-decoration decoration-right" />
      <div className="login-shell">
        <section className="login-showcase">
          <LinkBrand />
          <div className="showcase-copy">
            <span className="showcase-label"><i /> CAMPUS LIFE, CONNECTED</span>
            <h1>Find your place.<br />Make it <em>matter.</em></h1>
            <p>Your people, your plans, your campus — all in one little corner of the internet.</p>
            <div className="showcase-people">
              <div className="people-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div>
              <p><strong>A campus that feels closer.</strong><br />Made for all the moments in between.</p>
            </div>
          </div>
          <div className="showcase-graphic" aria-hidden="true"><div className="graphic-circle"><span>✦</span></div><i className="graphic-dot dot-a" /><i className="graphic-dot dot-b" /><i className="graphic-dot dot-c" /><span className="graphic-note">your story<br />starts here ↗</span></div>
          <div className="showcase-footer"><span>SMART CAMPUS CONNECT</span><span>LEARN · SHARE · BELONG</span></div>
        </section>

        <section className="login-panel">
          <div className="login-welcome"><span className="welcome-spark">✦</span><p className="eyebrow">WELCOME TO YOUR CAMPUS</p><h2>Good to see you.</h2><p className="login-subtitle">Sign in and pick up where campus life left off.</p></div>
          {error && <div className="login-error" role="alert">{error}</div>}
          <form onSubmit={handleLogin} className="login-form">
            <label htmlFor="campus-email">Campus email</label>
            <input id="campus-email" value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@campus.edu" required autoComplete="username" />
            <div className="password-label"><label htmlFor="campus-password">Password</label><button type="button" onClick={() => setError('For this local demo, any password works with the demo emails below.')}>Forgot password?</button></div>
            <input id="campus-password" value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Enter your password" required autoComplete="current-password" />
            <button type="submit" className="login-submit">Sign in <span>→</span></button>
          </form>
          <div className="demo-access"><span className="demo-divider"><i /> QUICK DEMO ACCESS <i /></span><div className="demo-buttons">{['student', 'faculty', 'admin'].map((role) => <button key={role} onClick={() => { setEmail(`${role}@campus.com`); setPassword('123456'); setError('') }}>{role}</button>)}</div><p>Choose a role to fill the demo sign-in details.</p></div>
          <p className="login-legal">By continuing, you agree to keep our campus community kind and welcoming. <span>✦</span></p>
        </section>
      </div>
    </main>
  )
}

function LinkBrand() {
  return <div className="login-brand"><span className="brand-mark">sc</span><span><strong>campus</strong><small>SMART CONNECT</small></span></div>
}

export default Login
