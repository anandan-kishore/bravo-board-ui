import React from 'react';
import { useActionState, useContext, useEffect } from 'react';
import classes from './Login.module.css';
import { isNotEmpty } from '../../utilities/validation';
import { useNavigate } from 'react-router-dom';
import { BravoContext } from '../../storage/BravoContext';
import { signIn, getCurrentUser, fetchUserAttributes } from 'aws-amplify/auth';

const Login = () => {
  const navigate = useNavigate();

  const { user, updateUser } = useContext(BravoContext);

  const login = (loggedInUser) => {
    updateUser({
      email: loggedInUser.email,
      curriculum: loggedInUser.curriculum,
    });

    if (loggedInUser != null) {
      console.log('Navigation to home called ' + loggedInUser);
      navigate('/home');
    }
  };

  useEffect(() => {
    loginFlow(checkIfUserHasAlreadyLoggedIn)
      .then(() => {
        console.log('No errors while checking Already signed in');
      })
      .catch((error) => {
        console.error('Error while checking alreadySigned in:', error);
      });
  }, []);

  const loginFlow = async (loginMethod) => {
    var isLoggedIn = await loginMethod();

    console.log('isLoggedIn**:' + isLoggedIn);
    if (isLoggedIn) {
      console.log('isLoggedIn is true');
      var loggedInUser = await getLoggedInUser();
      console.log('loggedInUser:' + loggedInUser);
      login(loggedInUser);
      return true;
    } else {
      console.log('login flow returning false');
      return false;
    }
  };

  const handleLogin = async (email, password) => {
    try {
      const loginFunction = async () => {
        try {
          console.log('Before signin function called');

          var user = await signIn({
            username: email,
            password: password,
          });

          console.log('user who has logged in : ' + user);

          return true;
        } catch (error) {
          console.log('Error while signing in :' + error);
          return false;
        }
      };

      return await loginFlow(loginFunction);
    } catch (error) {
      console.log('Login failed:' + error);
      return false;
      //console.log(error);
    }
  };

  async function getLoggedInUser() {
    const attributes = await fetchUserAttributes();
    console.log('user attributes:' + JSON.stringify(attributes));

    const loggedInUser = {};
    loggedInUser.email = attributes.email;
    loggedInUser.curriculum = attributes['custom:curriculum'];

    return loggedInUser;
  }

  async function checkIfUserHasAlreadyLoggedIn() {
    try {
      const user = await getCurrentUser();

      console.log('Already logged in:', JSON.stringify(user));

      return true;

      // Navigate to dashboard
    } catch (err) {
      console.log('User is not logged in');

      // Show login page
    }
    return false;
  }

  async function loginAction(previousFormState, formData) {
    const email = formData.get('email');
    const newPassword = formData.get('newPassword');
    let errors = [];

    if (!isNotEmpty(email) || !isNotEmpty(newPassword)) {
      errors.push('Please provide email and password to login.');
    }

    console.log('Login action to be called');

    var isLoggedInSuccessfully = await handleLogin(email, newPassword);

    // console.log('isLoggedInsuccessfully: ' + isLoggedInSuccessfully);
    if (!isLoggedInSuccessfully) {
      console.log('errors added here');
      errors.push("Couldn't login successfully. Contact customer support.");
    }

    if (errors.length > 0) {
      return { errors, enteredValues: { email, newPassword } };
    }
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
