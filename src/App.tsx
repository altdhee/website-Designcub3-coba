import { useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';
import { ServicesSection } from './components/ServicesSection';
import { SuccessStoriesSection } from './components/SuccessStoriesSection';
import { PortfolioItem, ServiceCategory } from './data/agencyData';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceCategory>('all');
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(
    null
  );
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] =
    useState<ServiceCategory>('graphic-design');

  const handleSelectServiceFromList = (category: ServiceCategory) => {
    setActiveFilter(category);
    const portfolioEl = document.getElementById('portofolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInquiry = (service: ServiceCategory = 'graphic-design') => {
    setInquiryService(service);
    setInquiryOpen(true);
  };

  const handleStartSimilarProject = (category: ServiceCategory) => {
    setSelectedPortfolio(null);
    handleOpenInquiry(category);
  };

  return (
    <div className="flex min-h-screen flex-col bg-light-surface text-light-on-surface">
      <Header onOpenInquiry={() => handleOpenInquiry()} />

      <main id="top" className="flex-1">
        <HeroSection onOpenInquiry={() => handleOpenInquiry()} />

        <ServicesSection onSelectService={handleSelectServiceFromList} />

        <PortfolioSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onSelectPortfolio={setSelectedPortfolio}
        />

        <SuccessStoriesSection onSelectPortfolio={setSelectedPortfolio} />
      </main>

      <FooterSection onOpenInquiry={() => handleOpenInquiry()} />

      <CaseStudyModal
        item={selectedPortfolio}
        onClose={() => setSelectedPortfolio(null)}
        onStartSimilarProject={handleStartSimilarProject}
      />

      <ProjectInquiryModal
        isOpen={inquiryOpen}
        initialService={inquiryService}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
