import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBook,
  faCity,
  faComments,
  faDice,
  faFilePen,
  faPhotoFilm,
  faUserGraduate,
} from "@fortawesome/free-solid-svg-icons";
import React from "react";
import "../LeftPanel/index.scss";

export const LeftPanel = () => {
  return (
    <ul className="ulWrapper">
      <li>
        <FontAwesomeIcon icon={faBook} style={{ fontSize: 34 }} /> Уроки
      </li>
      <li>
        <FontAwesomeIcon icon={faComments} style={{ fontSize: 34 }} /> Фразы
      </li>
      <li>
        <FontAwesomeIcon icon={faFilePen} style={{ fontSize: 34 }} /> Слова
      </li>
      <li>
        <FontAwesomeIcon icon={faCity} style={{ fontSize: 34 }} />
        Мой город
      </li>
      <li>
        <FontAwesomeIcon icon={faDice} style={{ fontSize: 34 }} />
        Игры
      </li>
      <li>
        <FontAwesomeIcon icon={faPhotoFilm} style={{ fontSize: 34 }} /> Медиа
      </li>
      <li>
        <FontAwesomeIcon icon={faUserGraduate} style={{ fontSize: 34 }} />
        Курсы Плюс
      </li>
    </ul>
  );
};

export default LeftPanel;
