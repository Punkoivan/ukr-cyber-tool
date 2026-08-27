import { Link, Route, BrowserRouter, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { DocumentPage } from "./pages/DocumentPage";
import { DocumentOverview } from "./pages/DocumentOverview";
import { SectionPage } from "./pages/SectionPage";
import { SearchPage } from "./pages/SearchPage";

function App() {
  return (
    <BrowserRouter>
      <header className="topbar">
        <Link to="/" className="brand">
          UA Cyber Reference
        </Link>
        <nav>
          <Link to="/search">Пошук</Link>
        </nav>
      </header>
      <div className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/doc/:docId" element={<DocumentPage />}>
            <Route index element={<DocumentOverview />} />
            <Route path=":sectionId" element={<SectionPage />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
