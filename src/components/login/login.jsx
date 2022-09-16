import './login.css'
import { useLogin, useRedirectWhenLoggedIn } from 'services/auth'
import { NavLink } from 'react-router-dom'
import signin from '../creat-acc/signin1'

const Login = () => {
  const { login, loading, error } = useLogin()
  useRedirectWhenLoggedIn()

  function submit(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const data = Object.fromEntries(formData)
    login(data.email, data.password)
  }

  return (
    <div className="main">
      <form className="log" onSubmit={submit} method="post">
        <h1 className="head">Servini .</h1>
        <h2 className="down-head">make your life easier with our site</h2>
        <input
          id="adress"
          className="ff"
          type="email"
          placeholder="email-adress"
          name="email"
          disabled={loading}
        />
        <input
          id="password"
          className="ff"
          type="password"
          placeholder="password"
          name="password"
          disabled={loading}
        />

        {error ? (
          <span
            style={{
              color: 'red',
              fontSize: '1.2rem',
              display: 'block',
            }}
          >
            {error}
          </span>
        ) : null}

        <button className="form-button" type="submit" disabled={loading}>
          Login
        </button>
        <button className="form-button-f" type="button" disabled={loading}>
          Forgot Password?
        </button>
      </form>
      <p className="text">You don't have an account ?</p>
      <NavLink to="/signin ">
        <button className="creat-acc" type="submit">
          Create Accout!
        </button>
      </NavLink>
    </div>
  )
}

export default Login
