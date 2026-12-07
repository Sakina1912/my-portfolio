import Todo from "../assets/TodoProject.webp";
import kanbanBoard from "../assets/KanbanBoardProject.webp";
import movieHub from "../assets/Imdb_cloneProject.webp";
import GroceryList from "../assets/GroceryListProject.webp";
import ExpenseTracker from "../assets/ExpenseTrackerProject.webp";
import Tas_T_Treats from "../assets/Tas_T_Treats.webp";

export const projects = [
  {
    id: 1,
    title: "Tas_T_Treats (E-commerce)",
    description:
      "A responsive React e-commerce website for a homemade Indian snacks business. Users can browse products, select different sizes and variants, manage their cart, and proceed to checkout through WhatsApp. I used Context API and useReducer to manage centralized cart state and implemented localStorage to persist cart data. This project helped me understand complex state management, reducer patterns, and how different components can share application state.",
    image: Tas_T_Treats,
    liveURL: "https://sakina1912.github.io/Tas_T_Treats_ecomm/",
    gitHubURL: "https://github.com/Sakina1912/Tas_T_Treats_ecomm",
    tech_used: [
      "React",
      "Context API",
      "useReducer",
      "Tailwind CSS",
      "localStorage",
    ],
  },
  {
    id: 2,
    title: "Movie Discovery App",
    description:
      "A movie discovery application built with React that fetches movie data from the TMDB API and allows users to explore movies, view detailed information and maintain their own watchlist. I implemented API integration using Axios, React Router for dynamic movie routes, and Context API for managing the watchlist. This project helped me understand working with external APIs, asynchronous data fetching, environment variables and client-side routing.",
    image: movieHub,
    liveURL: "https://sakina1912.github.io/IMDB_Clone/",
    gitHubURL: "https://github.com/Sakina1912/IMDB_Clone",
    tech_used: [
      "React",
      "REST API",
      "Axios",
      "React Router",
      "Context API",
      "Tailwind CSS",
    ],
  },
  {
    id: 3,
    title: "Expense Tracker",
    description:
      "A React expense management application that allows users to add, view and delete expenses while tracking their total spending, remaining budget and number of transactions. I used Context API to share expense data across components and useState and useEffect for state management and localStorage persistence. I also used Recharts to visualize expenses by category. This project helped me understand shared state, derived data, form handling and data visualization in React.",
    image: ExpenseTracker,
    liveURL: "https://sakina1912.github.io/Expense-Tracker/",
    gitHubURL: "https://github.com/Sakina1912/Expense-Tracker",
    tech_used: [
      "React",
      "Context API",
      "useState",
      "useEffect",
      "Recharts",
      "React Router",
      "localStorage",
    ],
  },
  {
    id: 4,
    title: "Visual Workflow Application",
    description:
      "A task management Kanban board built with React that allows users to create, edit and delete tasks and organize them by status. I used React state management to handle task updates and implemented localStorage to persist tasks between sessions. This project helped me understand CRUD-style operations, immutable state updates and managing complex arrays of objects in React.",
    image: kanbanBoard,
    liveURL: "https://sakina1912.github.io/Kanban_board/",
    gitHubURL: "https://github.com/Sakina1912/Kanban_board",
    tech_used: [
      "React",
      "useState",
      "useEffect",
      "Tailwind CSS",
      "localStorage",
    ],
  },
  {
    id: 5,
    title: "Grocero - Grocery Shopping App",
    description:
      "A responsive grocery list application built with React that allows users to add, edit, delete and mark items as completed. I implemented filtering for All, Active and Completed items, sorting by name, and localStorage persistence. This project helped me strengthen my understanding of controlled forms, state updates, filtering and derived data in React.",
    image: GroceryList,
    liveURL: "https://sakina1912.github.io/Grocery-Shopping-App/",
    gitHubURL: "https://github.com/Sakina1912/Grocery-Shopping-App",
    tech_used: [
      "React",
      "Tailwind CSS",
      "LocalStorage",
      "useState",
      "useEffect",
    ],
  },
  {
    id: 6,
    title: "Todo Application",
    description:
      "A responsive Todo application built with React that allows users to add, complete and delete tasks while tracking remaining items. I used React state and event handling to manage task updates and practiced breaking the application into reusable components. This project helped me build a strong foundation in React state management and component-based development.",
    image: Todo,
    liveURL: "https://sakina1912.github.io/react-todo/",
    gitHubURL: "https://github.com/Sakina1912/react-todo",
    tech_used: ["React", "Tailwind CSS", "JavaScript", "LocalStorage"],
  },
];
