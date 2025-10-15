import React from "react";
import "./index.scss";
import Sidebar from "./Sidebar";
import {Outlet} from "react-router-dom";
import Header from '@edx/frontend-component-header';

export const AppShell = () => {
  return (

      <div className="d-flex flex-column min-vh-100  pt-0">
        <Header/>
        <div className="d-flex">
          {/* Левый сайдбар */}
          <div className="d-none d-md-block">
            <Sidebar/>
          </div>
          {/* Контент */}
          <main id="main" className="flex-grow-1 p-4" style={{background:"#F0F0F0"}}>
            {/*<Dashboard/>*/}
            <Outlet/>
          </main>
        </div>

        {/*<FooterSlot />*/}
      </div>
  );
};


export default AppShell;
