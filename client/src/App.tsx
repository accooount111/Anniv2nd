import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Flipbook from "@/pages/Flipbook";
import Admin from "@/pages/Admin";
import Album from "@/pages/Album";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Flipbook} />
      <Route path="/album" component={Album} />
      <Route path="/secret-admin-dashboard" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
