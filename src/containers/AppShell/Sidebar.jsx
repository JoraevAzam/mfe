// SidebarShell.jsx
import React from 'react';
import {Menu, MenuItem} from '@openedx/paragon';
import {
  faBookBookmark,
  faCity,
  faComments,
  faDice,
  faFileWord,
  faPhotoFilm,
  faUserGraduate
} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {isUrlActive} from "./route";

const itemsTop = [
  { to: '/courses', label: 'Уроки',      icon: faBookBookmark,  color: '#ff6b6b' }, // красный
  { to: '/phrases', label: 'Фразы',      icon: faComments,      color: '#6ac44f' }, // зелёный
  { to: '/words',   label: 'Слова',      icon: faFileWord,      color: '#f4a938' }, // оранжевый
  { to: '/city',    label: 'Мой город',  icon: faCity,          color: '#ff5aa5' }, // розовый
  { to: '/games',   label: 'Игры',       icon: faDice,          color: '#9966ff' }, // фиолетовый
  { to: '/media',   label: 'Медиа',      icon: faPhotoFilm,     color: '#4a9dff' }, // синий
  { to: '/plus',    label: 'Курсы Плюс', icon: faUserGraduate,  color: '#8e8e8e' }, // серый
];
function Sidebar() {
  return (
    <aside style={{borderRight: '1px solid #d4d4d4', width: 150}} className="d-flex flex-column min-vh-100 border-end bg-white" >
      <Menu style={{boxShadow: "none", maxHeight: "max-content", paddingTop: "30px"}}>
        {itemsTop.map(it => {
          const active = isUrlActive(it.to, window.location);
          return (
            <a
              key={it.to}
              href={it.to}
              className={`menuLink text-decoration-none  py-2 rounded-3 d-flex flex-column align-items-center text-body`}
              style={{'--menu-color': it.color, width: "100%"}}
            >
              {/* ВАЖНО: активный класс переносим на MenuItem */}
              <MenuItem
                className={active ? 'activeTab' : ''}
                style={{width: "100%"}}
              >
                <FontAwesomeIcon icon={it.icon} className="menuIcon" style={{fontSize: '28px'}}/>
                <div style={{fontSize: '16px'}}>{it.label}</div>
              </MenuItem>
            </a>
          )
        })}
      </Menu>
    </aside>
  );
}

export default Sidebar
