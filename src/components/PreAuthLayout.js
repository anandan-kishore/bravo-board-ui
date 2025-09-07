import HeaderAndMenu from '../components/HeaderAndMenu';
import React, { Fragment } from 'react';
import Footer from '../components/Footer';

const PreAuthLayout = (props) => {
  console.log('pre auth');
  return (
    <Fragment>
      <HeaderAndMenu
        preAuth="true"
        menuList={[
          { name: 'Register', url: '/register' },
          { name: 'Login', url: '/' },
        ]}
      />
      <main>{props.children}</main>
      <Footer />
    </Fragment>
  );
};

export default PreAuthLayout;
