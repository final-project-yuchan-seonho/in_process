import { createBrowserRouter } from "react-router-dom";
import Homelayout from "../layout/homeLayout";
import Home from "../pages/home/home";
import NotFound from "../pages/404/notFound";
import Gameboard from "../pages/game/gameBoard";
import LevelScreen from "../pages/gameLevel/levelScreen";
import NameScreen from "../pages/name/nameScreen";
import Sean from "../pages/story/sean";{/*sean 경로 추가*/}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Homelayout />,
        children: [
            { index: true, element: <Home /> },
            { path: "name", element: <NameScreen /> },
            { path: "level", element: <LevelScreen /> },
            { path: "game", element: <Gameboard /> },
            { path: "sean", element: <Sean /> },{/*경로 추가*/}
        ]
    },
    {
        path: "*",
        element: <NotFound />
    }
]);

export { router };
