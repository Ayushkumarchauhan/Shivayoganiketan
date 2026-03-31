import { createBrowserRouter } from "react-router";

import YogaLandingPage    from "./components/YogaLandingPage";
import ContactPage        from "./components/ContactPage";
import TeachersPage       from "./components/TeachersPage";
import TeacherProfilePage from "./components/TeacherProfilePage";
import ProgramsPage       from "./components/ProgramsPage";
import ProgramDetailPage  from "./components/ProgramDetailPage";
import AboutPage          from "./components/AboutPage";

export const router = createBrowserRouter([
  { path: "/",                 Component: YogaLandingPage    },
  { path: "/contact",          Component: ContactPage        },
  { path: "/teachers",         Component: TeachersPage       },
  { path: "/teachers/:slug",   Component: TeacherProfilePage },
  { path: "/programs",         Component: ProgramsPage       },
  { path: "/programs/:slug",   Component: ProgramDetailPage  },
  { path: "/about",            Component: AboutPage          },
]);
