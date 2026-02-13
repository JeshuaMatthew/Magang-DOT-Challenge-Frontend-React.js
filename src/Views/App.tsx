import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import { AuthProvider } from "./Auth/AuthProvider"
import MainPage from "./Pages/MainPage";
import LoginPage from "./Pages/LoginPage";
import QuizPage from "./Pages/QuizPage";
import ResultPage from "./Pages/ResultPage";
import PublicRoute from "./Auth/PublicRoute";
import PrivateRoute from "./Auth/PrivateRoute";
import { QuizProvider } from "./Auth/QuizProvider";
import QuizStartPage from "./Pages/QuizStartPage";
import OnQuizRoute from "./Auth/OnQuizRoute";
import OutsideQuizRoute from "./Auth/OutsideQuizRoute";
import ResultRoute from "./Auth/ResultRoute";


function App() {

  const route = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/start" element={<OutsideQuizRoute><PrivateRoute><QuizStartPage /></PrivateRoute></OutsideQuizRoute>} />
        <Route index element={<OutsideQuizRoute><PrivateRoute><MainPage /></PrivateRoute></OutsideQuizRoute>} />
        <Route path="/login" element={<OutsideQuizRoute><PublicRoute><LoginPage /></PublicRoute></OutsideQuizRoute>} />
        <Route path="/quiz" element={<OnQuizRoute><PrivateRoute><QuizPage /></PrivateRoute></OnQuizRoute>} />
        <Route path="/result" element={<ResultRoute><PrivateRoute><ResultPage /></PrivateRoute></ResultRoute>} />
      </Route>
    )
  )

  return (
    <>
      <AuthProvider>
        <QuizProvider>
          <RouterProvider router={route} />
        </QuizProvider>
      </AuthProvider>
    </>
  );
}

export default App
