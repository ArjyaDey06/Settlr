import Navbar from "./components/common/Navbar";
import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import TenantExplore from "./pages/TenantExplore";
import PropertyDetails from "./pages/PropertyDetails";
import OwnerList from "./pages/OwnerList";
import UserChat from "./components/chat/UserChat";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/explore" element={<TenantExplore />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/chat/:propertyId" element={<UserChat />} />
        <Route path="/list" element={<OwnerList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
