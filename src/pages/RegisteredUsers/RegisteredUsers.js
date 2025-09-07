import React from 'react';
import { useActionState } from 'react';
import classes from './RegisteredUsers.module.css';
import { getRegisteredUsers } from '../../mockdata/mockdata';

const RegisteredUsers = () => {
  function approveHandler(id) {
    console.log('Approve the user with user id', id);
  }

  const registeredUsers = getRegisteredUsers();

  return (
    <div className={classes.container}>
      <div className={classes.registeredUsers}>
        <section className={classes.auth}>
          <h1>Registered Users</h1>
          <div className={classes.tableContainer}>
            <table className={classes.userTable}>
              <thead>
                <tr>
                  <th className={classes.truncateCell}>Email</th>
                  <th>Curriculum</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {registeredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className={
                      user.status === 'approved' ? classes.approved : ''
                    }
                  >
                    <td className={classes.truncateCell}>{user.email}</td>
                    <td className>{user.curriculum}</td>
                    <td className>
                      {user.status !== 'approved' ? (
                        <button
                          className={classes.approveBtn}
                          onClick={() => approveHandler(user.id)}
                        >
                          A
                        </button>
                      ) : (
                        <span className={classes.approvedLabel}>✔</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RegisteredUsers;
