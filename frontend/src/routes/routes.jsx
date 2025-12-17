import App from "../App";
import Home from "../pages/Home";
import Students from "../pages/Students";
import Teachers from "../pages/Teachers";
import Courses from "../pages/Courses";
import Enrollments from "../pages/Enrollments";

const routes = [
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'students',
                element: <Students />
            },
            {
                path: 'teachers',
                element: <Teachers />
            },
            {
                path: 'courses',
                element: <Courses />
            },
            {
                path: 'enrollments',
                element: <Enrollments />
            }
        ]
    },
];

export default routes;