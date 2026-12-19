import { useState, useEffect, lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import Layout from "@/components/layout/Layout";
import AppLayout from "@/components/app/AppLayout";
import HeroSection from "@/components/home/HeroSection";
import { useAppMode } from "@/hooks/useAppMode";
import { supabase } from "@/integrations/supabase/client";
import { SEO, StructuredData } from "@/components/seo";
import { getFromPrices } from "@/lib/pricing/engine";
import { CHARGED_PRICES } from "@/lib/pricing/chargedPrices";
import { AvailabilityProvider } from "@/contexts/AvailabilityContext";

// Lazy-load the below-fold V2 home page sections
const HomeV2Sections = lazy(() => import("@/components/home/v2/HomeV2Sections"));
const AppHome = lazy(() => import("@/components/app/AppHome"));
const AppWelcome = lazy(() => import("@/components/app/AppWelcome"));

const Index = () => {
  const { isAppMode } = useAppMode();
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  // App mode: show app-like UI
  if (isAppMode) {
    if (!user && !isLoading) {
      return <Suspense fallback={null}><AppWelcome /></Suspense>;
    }
    
    return (
      <AppLayout>
        <Suspense fallback={null}><AppHome /></Suspense>
      </AppLayout>
    );
  }

  // Browser mode: show full website
  return (
    <AvailabilityProvider>
      <Layout>
        <SEO
          title="No-Contract Broadband, SIM & Digital Voice"
          description={`No-contract UK broadband from £${CHARGED_PRICES.essential.flex30.toFixed(2)}/mo, leave on 30 days' notice. Or lock your price for 24 months from £${getFromPrices().broadband}. SIM from £${getFromPrices().sim}, home phone from £${getFromPrices().landline}.`}
          canonical="/"
          keywords="UK broadband, flexible broadband, price lock broadband, affordable internet UK, 5G SIM UK, SIM deals UK, fibre broadband UK, digital home phone UK, OCCTA broadband"
          price={getFromPrices().broadband}
        />
        <StructuredData
          type="all"
          customSchema={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: "OCCTA broadband",
            serviceType: "Broadband",
            url: "https://www.occta.co.uk/broadband",
            provider: { "@id": "https://www.occta.co.uk/#organization" },
            areaServed: { "@type": "Country", name: "United Kingdom" },
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "GBP",
              lowPrice: Math.min(...Object.values(CHARGED_PRICES).map((p) => p.lock24)).toFixed(2),
              highPrice: Math.max(...Object.values(CHARGED_PRICES).map((p) => p.lock24)).toFixed(2),
              offerCount: Object.keys(CHARGED_PRICES).length,
            },
          }}
        />
        {/* Section reveals honour the visitor's reduced-motion setting */}
        <MotionConfig reducedMotion="user">
          <HeroSection />
          <Suspense fallback={null}>
            <HomeV2Sections />
          </Suspense>
        </MotionConfig>
      </Layout>
    </AvailabilityProvider>
  );
};

export default Index;
