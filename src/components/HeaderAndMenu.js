import { useRef, useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';

import './HeaderAndMenu.css';
// import AuthContext from '../store/auth-context';

const HeaderAndMenu = (props) => {
  // const ctx = useContext(AuthContext);
  const menuToggleRef = useRef();

  let homeURL = props.preAuth === 'true' ? '/' : '/home';

  console.log('props.preAuth :' + props.preAuth);
  console.log('homeURL : ' + homeURL);

  let liList = '';
  const { menuList } = props;
  const test = true;
  const linkClickHandler = (e) => {
    menuToggleRef.current.checked = false;
    // console.log(
    //  ' menuToggleRef.current.checked  ',
    //   menuToggleRef.current.checked
    // );
    // if (e.target.toString().includes('logout')) {
    //   ctx.onLogOff();
    // }
  };
  if (menuList) {
    liList = menuList.map((menu) => (
      <li key={menu.name} onClick={linkClickHandler}>
        <NavLink
          to={menu.url}
          className={({ isActive }) => (isActive ? 'active' : 'inactive')}
        >
          {menu.name}
        </NavLink>
      </li>
    ));
  }

  return (
    <section className="top-nav">
      <div className="top-nav-logo">
        <Link to={homeURL} className="homeHeader">
          Bravo Board
        </Link>
      </div>
      {/* <input id="menu-toggle" checked={test} type="checkbox" /> */}
      <input id="menu-toggle" ref={menuToggleRef} type="checkbox" />
      <label className="menu-button-container" htmlFor="menu-toggle">
        <div className="menu-button"></div>
      </label>

      <ul className="menu">{liList}</ul>
    </section>
  );
};

export default HeaderAndMenu;
