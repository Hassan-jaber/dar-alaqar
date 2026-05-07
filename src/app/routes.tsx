import { createBrowserRouter } from "react-router";
import { Root } from './pages/Root';
import { Home } from './pages/Home';
import { PropertyDetails } from './pages/PropertyDetails';
import { Listings } from './pages/Listings';
import { Agents } from './pages/Agents';
import { AgentProfile } from './pages/AgentProfile';
import { AddProperty } from './pages/AddProperty';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Favorites } from './pages/Favorites';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "properties", Component: Listings },
      { path: "property/:id", Component: PropertyDetails },
      { path: "agents", Component: Agents },
      { path: "agent/:id", Component: AgentProfile },
      { path: "add-property", Component: AddProperty },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "favorites", Component: Favorites },
      { path: "about", Component: About },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
