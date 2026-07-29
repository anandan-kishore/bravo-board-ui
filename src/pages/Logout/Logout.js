import classes from './Logout.module.css';
import { useContext, useEffect } from 'react';
import { BravoContext } from '../../storage/BravoContext';
import { signOut } from 'aws-amplify/auth';

const Logout = () => {
  const { user, updateUser } = useContext(BravoContext);
  //updateUser(null);
  //handleSignOut();

  // const handleSignOut = async () => {
  //   try {
  //     await signOut();
  //     console.log('Signed out successfully');
  //   } catch (error) {
  //     console.error('Error signing out:', error);
  //   }
  // };

  useEffect(() => {
    const handleSignOut = async () => {
      try {
        await signOut();
        updateUser(null);
        console.log('Signed out successfully');
      } catch (error) {
        console.error(error);
      }
    };

    handleSignOut();
  }, [updateUser]);

  return (
    <div className={classes.container}>
      <div className={classes.logout}>
        <section className={classes.auth}>Logged out successfully</section>
      </div>
    </div>
  );
};

export default Logout;
