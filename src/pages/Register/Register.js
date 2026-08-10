import React from 'react';
import { useActionState } from 'react';
import classes from './Register.module.css';
import {
  isEmail,
  isNotEmpty,
  hasMinLength,
  isEqualToOtherValue,
} from '../../utilities/validation';
import { signUp } from 'aws-amplify/auth';

const CURRICULUM_LIST = ['Swimming', 'Dance', 'Tennis', 'Art'];

const Register = () => {
  let inputCSS = classes.control;

  const handleSignUp = async (email, password, curriculum) => {
    try {
      const result = await signUp({
        username: email,
        password: password,
        options: {
          userAttributes: {
            email: email,
            'custom:curriculum': curriculum,
          },
        },
      });

      console.log('Registered successfully');
    } catch (error) {
      console.error(error);
    }
  };

  const [formState, formAction] = useActionState(registerAction, {
    errors: null,
  });
  function registerAction(previousFormState, formData) {
    const email = formData.get('email');
    const newPassword = formData.get('newPassword');
    const confirmPassword = formData.get('confirmPassword');
    const curriculum = formData.get('curriculum');

    // console.log('email:', email);
    // console.log('newPassword:', newPassword);
    // console.log('curriculum:', curriculum);

    let registrationResult = {};

    let errors = [];
    if (!isEmail(email)) {
      errors.push('Invalid email address.');
    }

    if (!isNotEmpty(newPassword) || !hasMinLength(newPassword, 8)) {
      errors.push('You must provide a password with atleast eight characters.');
    }

    if (!isEqualToOtherValue(newPassword, confirmPassword)) {
      errors.push('Passwords do not match');
    }

    if (errors.length > 0) {
      // return { errors, enteredValues: { email, newPassword, confirmPassword } };
      return {
        isRegistrationFailed: true,
        errors,
        enteredValues: { email, newPassword, confirmPassword },
      };
    }

    handleSignUp(email, newPassword, curriculum);

    console.log('Registration failed is false');
    //http connect
    return { isRegistrationFailed: false, errors: null };
  }

  const curriculumList = CURRICULUM_LIST.map((curriculum) => (
    <option key={curriculum} value={curriculum}>
      {curriculum}
    </option>
  ));

  return (
    <form action={formAction}>
      <div className={classes.container}>
        <div className={classes.registration}>
          <section className={classes.auth}>
            <h1>Create a new account</h1>
            {formState.isRegistrationFailed == false && (
              <>
                Registered Successfully. Your request is being evaluated. Please
                contact admin regarding registration status.
              </>
            )}
            {(formState.isRegistrationFailed == undefined ||
              formState.isRegistrationFailed == true) && (
              <>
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

                <div className={inputCSS}>
                  <label
                    className={classes.inputLabel}
                    htmlFor="confirmPassword"
                  >
                    Confirm Password
                  </label>
                  <input
                    className={classes.textInput}
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                  />
                </div>
                <div className={classes.control}>
                  <label className={classes.inputLabel} htmlFor="curriculum">
                    Curriculum
                  </label>
                  <select
                    className={classes.selectControl}
                    name="curriculum"
                    id="curriculum"
                  >
                    {curriculumList}
                  </select>
                </div>

                {formState.errors && (
                  <ul className={classes.error}>
                    {formState.errors.map((error) => (
                      <li key={error}>{error}</li>
                    ))}
                  </ul>
                )}

                <div className={classes.actions}>
                  <button>Register</button>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </form>
  );
};

export default Register;
