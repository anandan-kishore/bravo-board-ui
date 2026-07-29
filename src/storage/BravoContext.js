import { createContext, useState } from 'react';
export const BravoContext = createContext();
export const BravoContextProvider = ({ children }) => {
  const [user, setUser] = useState({
    email: 'kishore@gmail.com',
    curriculum: 'Swimming',
  });

  const updateUser = (user) => {
    console.log('Update user called:' + JSON.stringify(user));
    setUser(user);
  };

  return (
    <BravoContext.Provider value={{ user, updateUser }}>
      {children}
    </BravoContext.Provider>
  );
};
