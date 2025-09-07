import classes from './Logout.module.css';
import { useContext } from 'react';
import { BravoContext } from '../../storage/BravoContext';

const Logout = () => {
  const { user, updateUser } = useContext(BravoContext);
  updateUser(null);

  return (
    <div className={classes.container}>
      <div className={classes.logout}>
        <section className={classes.auth}>Logged out successfully</section>
      </div>
    </div>
  );
};

export default Logout;
