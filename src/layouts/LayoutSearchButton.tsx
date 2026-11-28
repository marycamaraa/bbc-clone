import { Outlet } from "react-router-dom";


function SearchButtonLayout() {
  return (
    <div className="page-layout">
      <SearchButtonLayout />

      <main className="main-content">
        <div className="content-container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default SearchButtonLayout;
