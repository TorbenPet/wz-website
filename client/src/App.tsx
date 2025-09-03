import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import Router from "./routes/Router";

function App() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: (failureCount, error: any) => {
          // Don't retry on authentication errors
          if (error?.status === 401 || error?.response?.status === 401) {
            return false;
          }
          // Default retry logic for other errors
          return failureCount < 3;
        },
      },
    },
  });

  return (
    <div className="w-screen min-h-screen flex">
      <div className="background-custom-gradient w-full h-full">
        <QueryClientProvider client={queryClient}>
          <Router />
        </QueryClientProvider>
      </div>
    </div>
  );
}

export default App;
