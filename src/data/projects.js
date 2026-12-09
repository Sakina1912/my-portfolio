import Todo from "../assets/TodoProject.webp";
import kanbanBoard from "../assets/KanbanBoardProject.webp";
import movieHub from "../assets/Imdb_cloneProject.webp";
import GroceryList from "../assets/GroceryListProject.webp";
import ExpenseTracker from "../assets/ExpenseTrackerProject.webp";
import Tas_T_Treats from "../assets/Tas_T_Treats.webp";

/*
  Fields used by the project cards and the details modal:

  summary     – one short line shown on the card
  description – overview paragraph shown in the modal
  features    – bullet points shown in the modal under "Key Features"
  learnings   – paragraph shown in the modal under "What I Learned"
  image       – main screenshot (card + first image in the modal)
  gallery     – OPTIONAL extra screenshots for the modal, e.g.
                gallery: [movieHub2, movieHub3]
                (import them at the top of this file like the images above)
*/

export const projects = [
  {
    id: 1,
    title: "Tas_T_Treats (E-commerce)",
    summary:
      "An e-commerce store for a homemade Indian snacks business with a persistent cart and WhatsApp checkout.",
    description:
      "A responsive React e-commerce website for a homemade Indian snacks business. Users can browse products, choose sizes and variants, manage their cart and place their order through WhatsApp. Cart state is managed centrally with Context API and useReducer, and saved to localStorage so it survives page reloads.",
    features: [
      "Product catalogue with size and variant selection",
      "Cart to add, update and remove items, with live totals",
      "Checkout that sends the order details via WhatsApp",
      "Cart saved in localStorage so it isn't lost on refresh",
      "Fully responsive layout for mobile and desktop",
    ],
    learnings:
      "Managing complex shared state with Context API and useReducer, writing reducer logic for cart actions, and structuring an app so that many components can read and update the same state.",
    image: Tas_T_Treats,
    gallery: [],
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
    summary:
      "Explore movies from the TMDB API, view detailed info and build your own watchlist.",
    description:
      "A movie discovery application built with React that fetches live movie data from the TMDB API. Users can explore movies, open a detail page for each one and maintain their own watchlist. Data is fetched with Axios, each movie has its own route with React Router, and the watchlist is shared across the app with Context API.",
    features: [
      "Browse movies fetched live from the TMDB API",
      "Dynamic detail page for every movie using React Router",
      "Add and remove movies from a personal watchlist",
      "API key kept in environment variables",
      "Responsive design built with Tailwind CSS",
    ],
    learnings:
      "Integrating an external REST API, handling asynchronous data fetching and loading states, using environment variables for secrets, and setting up client-side routing with dynamic routes.",
    image: movieHub,
    gallery: [],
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
    summary:
      "Track expenses against a budget and see where your money goes with category charts.",
    description:
      "A React expense management application where users can add, view and delete expenses while keeping track of total spending, remaining budget and number of transactions. Expense data is shared across components with Context API, saved to localStorage, and visualised by category with Recharts.",
    features: [
      "Add, view and delete expenses",
      "Live summary of total spent, remaining budget and transaction count",
      "Charts showing spending by category (Recharts)",
      "Data saved in localStorage between visits",
      "Multiple pages with React Router",
    ],
    learnings:
      "Sharing state across components, calculating derived data (totals and budgets) instead of storing it, handling forms in React, and presenting data visually with a charting library.",
    image: ExpenseTracker,
    gallery: [],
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
    summary:
      "A Kanban board to create, edit and organise tasks by status.",
    description:
      "A task management Kanban board built with React. Users can create, edit and delete tasks and organise them into columns by status. Task updates are handled with React state, and the board is saved to localStorage so it's still there in the next session.",
    features: [
      "Create, edit and delete tasks",
      "Organise tasks into columns by status",
      "Board saved in localStorage between sessions",
      "Clean, responsive interface built with Tailwind CSS",
    ],
    learnings:
      "Implementing full CRUD operations, updating state immutably, and managing arrays of objects in React without mutating them.",
    image: kanbanBoard,
    gallery: [],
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
    summary:
      "A grocery list with filtering, sorting and progress you don't lose on refresh.",
    description:
      "A responsive grocery list application built with React. Users can add, edit and delete items and mark them as completed. The list can be filtered by All, Active or Completed, sorted by name, and is saved to localStorage.",
    features: [
      "Add, edit and delete grocery items",
      "Mark items as completed",
      "Filter by All, Active and Completed",
      "Sort items by name",
      "List saved in localStorage",
    ],
    learnings:
      "Building controlled forms, updating state correctly, and filtering and sorting data on the fly from a single source of truth.",
    image: GroceryList,
    gallery: [],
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
    summary: "A clean, responsive todo app to add, complete and track tasks.",
    description:
      "A responsive Todo application built with React. Users can add, complete and delete tasks and see how many items are remaining. The app is split into small reusable components, with React state and event handling managing every update.",
    features: [
      "Add, complete and delete tasks",
      "Counter showing remaining tasks",
      "Built from small, reusable components",
      "Tasks saved in localStorage",
    ],
    learnings:
      "The fundamentals of React: state, event handling, passing data through props and breaking a UI into reusable components.",
    image: Todo,
    gallery: [],
    liveURL: "https://sakina1912.github.io/react-todo/",
    gitHubURL: "https://github.com/Sakina1912/react-todo",
    tech_used: ["React", "Tailwind CSS", "JavaScript", "LocalStorage"],
  },
];
