import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/header";
import HeroBanner from "@/components/hero-banner";
import SportsTabs from "@/components/sports-tabs";
import BettingMatches from "@/components/betting-matches";
import AboutSection from "@/components/about-section";
import Betslip from "@/components/betslip";
import Footer from "@/components/footer";
import Home from "@/pages/home";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => (
        <div>
          <Header />
          <HeroBanner />
          <SportsTabs />
          <BettingMatches />
          <AboutSection />
          <Betslip />
          <Footer />
        </div>
      )} />
      <Route path="/home" component={() => (
        <div>
          <Header />
          <Home />
        </div>
      )} />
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
