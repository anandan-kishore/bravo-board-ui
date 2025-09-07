import React from 'react';
import { useActionState, useContext } from 'react';
import classes from './Login.module.css';
import { isNotEmpty } from '../../utilities/validation';
import { useNavigate } from 'react-router-dom';
import { BravoContext } from '../../storage/BravoContext';
const Login = () => {
  const navigate = useNavigate();

  const { user, updateUser } = useContext(BravoContext);

  function loginAction(previousFormState, formData) {
    const email = formData.get('email');
    const newPassword = formData.get('newPassword');
    let errors = [];

    if (!isNotEmpty(email) || !isNotEmpty(newPassword)) {
      errors.push('Please provide email and password to login.');
    }

    console.log('Login action to be called');
    if (errors.length > 0) {
      return { errors, enteredValues: { email, newPassword } };
    }

    updateUser({ email: email, curriculam: 'Swimming' });

    navigate('/home');
    //http connect
    return { errors: null };
  }

  let inputCSS = classes.control;

  const [formState, formAction] = useActionState(loginAction, {
    errors: null,
  });

  return (
    <form action={formAction}>
      <div className={classes.container}>
        <div className={classes.login}>
          <section className={classes.auth}>
            <h1>Login</h1>
            <div className={inputCSS}>
              <label className={classes.inputLabel} htmlFor="email">
                Enter your email
              </label>
              <input
                className={classes.textInput}
                type="text"
                id="email"
                name="email"
                defaultValue={formState.enteredValues?.email}
              />
            </div>
            <div className={inputCSS}>
              <label className={classes.inputLabel} htmlFor="newPassword">
                Enter Password
              </label>
              <input
                className={classes.textInput}
                type="password"
                id="newPassword"
                name="newPassword"
              />
            </div>

            {formState.errors && (
              <ul className={classes.error}>
                {formState.errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            )}

            <div className={classes.actions}>
              <button>Login</button>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
};

export default Login;
