import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Hotels from "@/pages/Hotels";
import PropertyDetail from "@/pages/PropertyDetail";
import Experiences from "@/pages/Experiences";
import Attractions from "@/pages/Attractions";
import Awards from "@/pages/Awards";
import Gallery from "@/pages/Gallery";
import Contact from "@/pages/Contact";

function Router() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-background text-foreground">
      <Navbar />
      <main className="flex-grow flex flex-col w-full">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/hotels" component={Hotels} />
          <Route path="/hotels/:slug" component={PropertyDetail} />
          <Route path="/experiences" component={Experiences} />
          <Route path="/attractions" component={Attractions} />
          <Route path="/awards" component={Awards} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </div>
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
