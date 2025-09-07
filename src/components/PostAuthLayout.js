import HeaderAndMenu from '../components/HeaderAndMenu';
import React, { Fragment } from 'react';
import FlexibleFooter from '../components/FlexibleFooter';

const PostAuthLayout = (props) => {
  return (
    <Fragment>
      <HeaderAndMenu
        preAuth="false"
        menuList={[
          { name: 'Home', url: '/home' },
          { name: 'Registered Users', url: '/registeredUsers' },
          { name: 'Logout', url: '/logout' },
        ]}
      />
      <main>{props.children}</main>
      <FlexibleFooter />
    </Fragment>
  );
};

export default PostAuthLayout;
