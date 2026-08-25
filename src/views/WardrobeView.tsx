import React, { useState } from 'react';
import { 
  Layers, 
  Plus, 
  Sparkles, 
  Trash2, 
  Tag, 
  Filter, 
  Check, 
  X, 
  ArrowRight, 
  Eye, 
  UploadCloud,
  Loader2,
  Bookmark
} from 'lucide-react';
import { WardrobeItem, OutfitRecommendation, OccasionType, StyleArchetype } from '../types';

interface WardrobeViewProps {
  wardrobeItems: WardrobeItem[];
  onAddClothingItem: (item: WardrobeItem) => void;
  onDeleteClothingItem: (id: string) => void;
  onViewOutfitDetails: (outfit: OutfitRecommendation) => void;
  onSaveOutfit: (outfit: OutfitRecommendation) => void;
}

export const WardrobeView: React.FC<WardrobeViewProps> = ({
  wardrobeItems,
  onAddClothingItem,
  onDeleteClothingItem,
  onViewOutfitDetails,
  onSaveOutfit
}) => {
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isGeneratorModalOpen, setIsGeneratorModalOpen] = useState(false);
  const [generatorLoading, setGeneratorLoading] = useState(false);
  const [generatedWardrobeOutfits, setGeneratedWardrobeOutfits] = useState<OutfitRecommendation[]>([]);

  // Generator Filters
  const [genOccasion, setGenOccasion] = useState<OccasionType>('Everyday');
  const [genStyle, setGenStyle] = useState<StyleArchetype>('Smart Casual');
  const [genSeason, setGenSeason] = useState<string>('All Season');

  // New Item Form State
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<WardrobeItem['category']>('T-shirts');
  const [newItemColor, setNewItemColor] = useState('White');
  const [newItemBrand, setNewItemBrand] = useState('');
  const [newItemNotes, setNewItemNotes] = useState('');
  const [newItemImageUrl, setNewItemImageUrl] = useState('');

  const CATEGORIES: WardrobeItem['category'][] = [
    'T-shirts',
    'Shirts',
    'Jeans',
    'Trousers',
    'Jackets',
    'Sweaters',
    'Dresses',
    'Skirts',
    'Shoes',
    'Accessories',
    'Other'
  ];

  const filteredItems = selectedCategoryFilter === 'All'
    ? wardrobeItems
    : wardrobeItems.filter(item => item.category === selectedCategoryFilter);

  const handleAddItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const defaultImgMap: Record<string, string> = {
      'T-shirts': 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
      'Shirts': 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop',
      'Jeans': 'https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=600&auto=format&fit=crop',
      'Trousers': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=600&auto=format&fit=crop',
      'Jackets': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop',
      'Sweaters': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop',
      'Dresses': 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=600&auto=format&fit=crop',
      'Skirts': 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=600&auto=format&fit=crop',
      'Shoes': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop',
      'Accessories': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
      'Other': 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=600&auto=format&fit=crop'
    };

    const newItem: WardrobeItem = {
      id: `w-${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCategory,
      color: newItemColor,
      brand: newItemBrand.trim() || undefined,
      notes: newItemNotes.trim() || undefined,
      imageUrl: newItemImageUrl.trim() || defaultImgMap[newItemCategory] || defaultImgMap['T-shirts'],
      dateAdded: new Date().toISOString().split('T')[0]
    };

    onAddClothingItem(newItem);
    setNewItemName('');
    setNewItemBrand('');
    setNewItemNotes('');
    setNewItemImageUrl('');
    setIsAddModalOpen(false);
  };

  const handleGenerateFromWardrobe = async () => {
    setGeneratorLoading(true);
    try {
      const res = await fetch('/api/wardrobe-outfit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wardrobeItems,
          occasion: genOccasion,
          style: genStyle,
          season: genSeason
        })
      });

      if (!res.ok) throw new Error('Wardrobe outfit API failed');
      const data = await res.json();
      setGeneratedWardrobeOutfits(data.outfits || []);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratorLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Header & Main Buttons */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-800 pb-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/40 text-violet-400 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>Virtual Closet & Capsule Engine</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl text-white font-normal">
            My Wardrobe
          </h1>
          <p className="text-sm text-zinc-400 max-w-xl leading-relaxed">
            Add your clothes and let Revyns create outfits from what you already own. Maximize rotation and discover fresh combinations without buying new pieces.
          </p>
        </div>

        {/* Header CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            id="add-clothing-btn"
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold border border-zinc-700 flex items-center gap-2 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4 text-violet-400" />
            <span>Add Clothing</span>
          </button>

          <button
            id="create-outfit-wardrobe-btn"
            onClick={() => {
              setIsGeneratorModalOpen(true);
              if (generatedWardrobeOutfits.length === 0) {
                handleGenerateFromWardrobe();
              }
            }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-violet-600/30 transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-violet-200 animate-pulse" />
            <span>Create Outfit From My Wardrobe</span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          id="filter-wardrobe-all"
          onClick={() => setSelectedCategoryFilter('All')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            selectedCategoryFilter === 'All'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
              : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
          }`}
        >
          All Items ({wardrobeItems.length})
        </button>

        {CATEGORIES.map((cat) => {
          const count = wardrobeItems.filter(i => i.category === cat).length;
          return (
            <button
              key={cat}
              id={`filter-wardrobe-${cat.toLowerCase()}`}
              onClick={() => setSelectedCategoryFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedCategoryFilter === cat
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-600/20'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              <span>{cat}</span>
              {count > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/40 text-violet-300 font-mono">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Wardrobe Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="py-20 text-center space-y-4 bg-[#0e0e12] border border-zinc-800 rounded-3xl p-8">
          <Layers className="w-12 h-12 mx-auto text-zinc-600" />
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">No items found in this category</h3>
            <p className="text-xs text-zinc-400">Add your clothing pieces to start generating personalized capsule combinations.</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Item</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              id={`wardrobe-item-${item.id}`}
              className="bg-[#0e0e12] border border-zinc-800 hover:border-zinc-700 rounded-2xl overflow-hidden shadow-lg group transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-square bg-zinc-950 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-2.5">
                  <button
                    onClick={() => onDeleteClothingItem(item.id)}
                    className="p-1.5 rounded-lg bg-red-950/80 hover:bg-red-800 text-red-300 border border-red-800 transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-[10px] text-zinc-300 font-mono">
                    {item.color}
                  </span>
                </div>
              </div>

              <div className="p-3 text-left space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-violet-400">
                  <span>{item.category}</span>
                  {item.brand && <span className="text-zinc-500 truncate max-w-[60px]">{item.brand}</span>}
                </div>
                <h4 className="text-xs font-semibold text-white truncate" title={item.name}>
                  {item.name}
                </h4>
                {item.notes && (
                  <p className="text-[10px] text-zinc-400 line-clamp-1">
                    {item.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD CLOTHING MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0e0e12] border border-zinc-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95 text-left">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-brand">Add Clothing Item</h3>
                <p className="text-xs text-zinc-400">Catalog a piece from your physical wardrobe</p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddItemSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-zinc-300 block mb-1">
                  Item Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unstructured Navy Linen Blazer"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">
                    Category
                  </label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value as any)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3 py-2.5 text-xs text-white"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">
                    Primary Color
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Navy, Off-White, Olive"
                    value={newItemColor}
                    onChange={(e) => setNewItemColor(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">
                    Brand (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Zara, COS, Vintage"
                    value={newItemBrand}
                    onChange={(e) => setNewItemBrand(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-zinc-300 block mb-1">
                    Image URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={newItemImageUrl}
                    onChange={(e) => setNewItemImageUrl(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-zinc-300 block mb-1">
                  Styling Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Boxy drape, looks best unbuttoned with white tee"
                  value={newItemNotes}
                  onChange={(e) => setNewItemNotes(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 focus:border-violet-500 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider"
                >
                  Save to Wardrobe
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE OUTFIT FROM WARDROBE MODAL / RESULTS */}
      {isGeneratorModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0e0e12] border border-zinc-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 space-y-6 shadow-2xl my-8 text-left">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-brand">Wardrobe Outfit Generator</h3>
                  <p className="text-xs text-zinc-400">Synthesizing combinations using your {wardrobeItems.length} uploaded pieces</p>
                </div>
              </div>
              <button
                onClick={() => setIsGeneratorModalOpen(false)}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filter controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block mb-1">Occasion</label>
                <select
                  value={genOccasion}
                  onChange={(e) => setGenOccasion(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="Everyday">Everyday</option>
                  <option value="Office">Office</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Travel">Travel</option>
                  <option value="Party">Party</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block mb-1">Style</label>
                <select
                  value={genStyle}
                  onChange={(e) => setGenStyle(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="Smart Casual">Smart Casual</option>
                  <option value="Minimal">Minimal</option>
                  <option value="Modern">Modern</option>
                  <option value="Streetwear">Streetwear</option>
                  <option value="Relaxed">Relaxed</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block mb-1">Season</label>
                <select
                  value={genSeason}
                  onChange={(e) => setGenSeason(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="All Season">All Season</option>
                  <option value="Spring / Summer">Spring / Summer</option>
                  <option value="Fall / Winter">Fall / Winter</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                id="regenerate-wardrobe-btn"
                onClick={handleGenerateFromWardrobe}
                disabled={generatorLoading}
                className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-violet-600/25 disabled:opacity-50"
              >
                {generatorLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>Generate Combinations</span>
              </button>
            </div>

            {/* Generated Results Area */}
            {generatorLoading ? (
              <div className="py-16 text-center space-y-3">
                <Loader2 className="w-8 h-8 mx-auto text-violet-400 animate-spin" />
                <p className="text-xs text-zinc-300 font-mono">Analyzing your wardrobe fabrics & color combinations...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <h4 className="text-xs uppercase font-bold tracking-wider font-mono text-zinc-400">
                  Wardrobe Syntheses
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {generatedWardrobeOutfits.map((outfit) => (
                    <div
                      key={outfit.id}
                      className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-violet-950 text-violet-300 border border-violet-800/40">
                            {outfit.style}
                          </span>
                          <span className="text-xs text-zinc-400">{outfit.occasion}</span>
                        </div>

                        <h4 className="text-base font-bold text-white font-brand">
                          {outfit.name}
                        </h4>

                        <p className="text-xs text-zinc-300 leading-relaxed">
                          {outfit.explanation}
                        </p>

                        <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-1 text-zinc-300">
                          <p><strong className="text-zinc-500">TOP:</strong> {outfit.items.top}</p>
                          <p><strong className="text-zinc-500">BOTTOM:</strong> {outfit.items.bottom}</p>
                          {outfit.items.outerwear && <p><strong className="text-zinc-500">OUTER:</strong> {outfit.items.outerwear}</p>}
                          <p><strong className="text-zinc-500">SHOES:</strong> {outfit.items.shoes}</p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-zinc-800 flex items-center gap-2">
                        <button
                          onClick={() => {
                            setIsGeneratorModalOpen(false);
                            onViewOutfitDetails(outfit);
                          }}
                          className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Look</span>
                        </button>
                        <button
                          onClick={() => onSaveOutfit(outfit)}
                          className="p-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
                          title="Save Outfit"
                        >
                          <Bookmark className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
