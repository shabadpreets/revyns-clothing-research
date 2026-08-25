import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingChat } from './components/FloatingChat';
import { HomeView } from './views/HomeView';
import { AIStylistView } from './views/AIStylistView';
import { StyleDiscoveryView } from './views/StyleDiscoveryView';
import { ColorAssistantView } from './views/ColorAssistantView';
import { WardrobeView } from './views/WardrobeView';
import { SavedOutfitsView } from './views/SavedOutfitsView';
import { OutfitDetailsView } from './views/OutfitDetailsView';
import { CustomizeOutfitView } from './views/CustomizeOutfitView';
import { AboutView } from './views/AboutView';
import { PrivacyView } from './views/PrivacyView';
import { FAQView } from './views/FAQView';
import { ContactView } from './views/ContactView';
import { 
  OutfitRecommendation, 
  WardrobeItem, 
  FashionCategory, 
  StyleArchetype, 
  ColorPalette, 
  ColorName 
} from './types';
import { INITIAL_WARDROBE_ITEMS, SAMPLE_OUTFITS } from './data/mockData';
import { CheckCircle2, Bookmark } from 'lucide-react';

export default function App() {
  // Navigation
  const [currentView, setCurrentView] = useState<string>('home');
  const [previousView, setPreviousView] = useState<string>('home');

  // Selected Outfit for Details & Customizer
  const [activeOutfit, setActiveOutfit] = useState<OutfitRecommendation | null>(null);

  // Quick launch parameters for AI Stylist
  const [stylistInitialCategory, setStylistInitialCategory] = useState<FashionCategory | undefined>(undefined);
  const [stylistInitialColors, setStylistInitialColors] = useState<ColorName[] | undefined>(undefined);

  // Persistent Saved Outfits
  const [savedOutfits, setSavedOutfits] = useState<OutfitRecommendation[]>(() => {
    try {
      const stored = localStorage.getItem('revyns_saved_outfits');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return [SAMPLE_OUTFITS[0], SAMPLE_OUTFITS[2]];
  });

  // Persistent Wardrobe Items
  const [wardrobeItems, setWardrobeItems] = useState<WardrobeItem[]>(() => {
    try {
      const stored = localStorage.getItem('revyns_wardrobe_items');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_WARDROBE_ITEMS;
  });

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('revyns_saved_outfits', JSON.stringify(savedOutfits));
    } catch (e) {
      console.error(e);
    }
  }, [savedOutfits]);

  useEffect(() => {
    try {
      localStorage.setItem('revyns_wardrobe_items', JSON.stringify(wardrobeItems));
    } catch (e) {
      console.error(e);
    }
  }, [wardrobeItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleNavigate = (view: string) => {
    setPreviousView(currentView);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Outfit Actions
  const handleViewOutfitDetails = (outfit: OutfitRecommendation) => {
    setActiveOutfit(outfit);
    setPreviousView(currentView);
    setCurrentView('outfit-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCustomizeOutfit = (outfit: OutfitRecommendation) => {
    setActiveOutfit(outfit);
    setPreviousView(currentView);
    setCurrentView('customize-outfit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveOutfit = (outfit: OutfitRecommendation) => {
    const exists = savedOutfits.some(s => s.id === outfit.id);
    if (exists) {
      setSavedOutfits(prev => prev.filter(s => s.id !== outfit.id));
      showToast(`Removed "${outfit.name}" from saved outfits`);
    } else {
      setSavedOutfits(prev => [outfit, ...prev]);
      showToast(`Saved "${outfit.name}" to your lookbook!`);
    }
  };

  const handleRemoveSavedOutfit = (id: string) => {
    setSavedOutfits(prev => prev.filter(o => o.id !== id));
    showToast('Removed outfit from collection');
  };

  const handleAddClothingItem = (item: WardrobeItem) => {
    setWardrobeItems(prev => [item, ...prev]);
    showToast(`Added "${item.name}" to your virtual wardrobe!`);
  };

  const handleDeleteClothingItem = (id: string) => {
    setWardrobeItems(prev => prev.filter(item => item.id !== id));
    showToast('Removed clothing piece from wardrobe');
  };

  // Cross-Navigation Shortcuts
  const handleExploreCategory = (category: FashionCategory) => {
    setStylistInitialCategory(category);
    handleNavigate('ai-stylist');
  };

  const handleExploreStyle = (style: StyleArchetype) => {
    setStylistInitialCategory('Explore All');
    handleNavigate('ai-stylist');
  };

  const handleBuildWithPalette = (palette: ColorPalette) => {
    const colorNames = palette.colors.map(c => c.name as ColorName);
    setStylistInitialColors(colorNames);
    handleNavigate('ai-stylist');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col selection:bg-violet-600 selection:text-white font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 p-3.5 rounded-2xl bg-[#0e0e12] border border-violet-500/50 text-white text-xs font-medium shadow-2xl shadow-violet-950/80 flex items-center gap-2.5 animate-in slide-in-from-top-4 duration-200">
          <Bookmark className="w-4 h-4 text-violet-400 fill-violet-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        savedCount={savedOutfits.length}
        wardrobeCount={wardrobeItems.length}
      />

      {/* View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onExploreCategory={handleExploreCategory}
            onExploreStyle={handleExploreStyle}
            onBuildWithPalette={handleBuildWithPalette}
          />
        )}

        {currentView === 'ai-stylist' && (
          <AIStylistView
            onViewOutfitDetails={handleViewOutfitDetails}
            onSaveOutfit={handleSaveOutfit}
            savedOutfits={savedOutfits}
            wardrobeItems={wardrobeItems}
            initialCategory={stylistInitialCategory}
            initialColors={stylistInitialColors}
          />
        )}

        {currentView === 'style-discovery' && (
          <StyleDiscoveryView
            onExploreStyle={handleExploreStyle}
          />
        )}

        {currentView === 'color-assistant' && (
          <ColorAssistantView
            onBuildOutfitWithPalette={handleBuildWithPalette}
          />
        )}

        {currentView === 'wardrobe' && (
          <WardrobeView
            wardrobeItems={wardrobeItems}
            onAddClothingItem={handleAddClothingItem}
            onDeleteClothingItem={handleDeleteClothingItem}
            onViewOutfitDetails={handleViewOutfitDetails}
            onSaveOutfit={handleSaveOutfit}
          />
        )}

        {currentView === 'saved-outfits' && (
          <SavedOutfitsView
            savedOutfits={savedOutfits}
            onRemoveSavedOutfit={handleRemoveSavedOutfit}
            onViewOutfitDetails={handleViewOutfitDetails}
            onCustomizeOutfit={handleCustomizeOutfit}
            onNavigateToStylist={() => handleNavigate('ai-stylist')}
          />
        )}

        {currentView === 'outfit-details' && activeOutfit && (
          <OutfitDetailsView
            outfit={activeOutfit}
            onBack={() => handleNavigate(previousView === 'outfit-details' ? 'ai-stylist' : previousView)}
            onCustomize={handleCustomizeOutfit}
            onSaveOutfit={handleSaveOutfit}
            isSaved={savedOutfits.some(s => s.id === activeOutfit.id)}
            onOpenChat={(outfit) => {
              // Floating chat already tracks activeOutfit
            }}
            onGenerateSimilar={(outfit) => {
              setStylistInitialColors(outfit.colors as ColorName[]);
              handleNavigate('ai-stylist');
            }}
          />
        )}

        {currentView === 'customize-outfit' && activeOutfit && (
          <CustomizeOutfitView
            outfit={activeOutfit}
            onBack={() => handleNavigate('outfit-details')}
            onSaveOutfit={handleSaveOutfit}
            onViewOutfitDetails={handleViewOutfitDetails}
          />
        )}

        {currentView === 'about' && (
          <AboutView onNavigateToStylist={() => handleNavigate('ai-stylist')} />
        )}

        {currentView === 'privacy' && (
          <PrivacyView />
        )}

        {currentView === 'faq' && (
          <FAQView onNavigateToStylist={() => handleNavigate('ai-stylist')} />
        )}

        {currentView === 'contact' && (
          <ContactView />
        )}
      </main>

      {/* Floating AI Stylist Chat Assistant */}
      <FloatingChat currentOutfit={activeOutfit} />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
