import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, ExternalLink, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const interestOptions = [
  { id: 'e-commerce', label: 'E-Commerce', icon: '🛒' },
  { id: 'booking', label: 'Booking Systems', icon: '📅' },
  { id: 'real-estate', label: 'Real Estate', icon: '🏠' },
  { id: 'ui-ux', label: 'UI/UX Design', icon: '🎨' },
  { id: 'payment', label: 'Payment Integration', icon: '💳' },
  { id: 'maps', label: 'Maps & Location', icon: '📍' },
  { id: 'dashboards', label: 'Dashboards', icon: '📊' },
  { id: 'fashion', label: 'Fashion Tech', icon: '👗' },
];

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  features: string[];
}

export default function ProjectRecommender() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<Project[]>([]);
  const [reasoning, setReasoning] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const getRecommendations = async () => {
    setIsLoading(true);
    setHasSearched(true);

    try {
      const { data, error } = await supabase.functions.invoke('recommend-projects', {
        body: { interests: selectedInterests }
      });

      if (error) throw error;

      setRecommendations(data.recommendations || []);
      setReasoning(data.reasoning || '');
    } catch (error) {
      console.error('Error getting recommendations:', error);
      setReasoning('Unable to get AI recommendations. Showing featured projects.');
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setSelectedInterests([]);
    setRecommendations([]);
    setReasoning('');
    setHasSearched(false);
  };

  return (
    <>
      {/* Floating trigger button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring' }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-shadow group"
        aria-label="Get AI project recommendations"
      >
        <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
          AI
        </span>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 glass-card rounded-t-3xl p-6 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-gradient-to-r from-primary to-accent">
                    <Sparkles className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg">AI Project Finder</h3>
                    <p className="text-sm text-muted-foreground">Find projects matching your interests</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Interest selection */}
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-3 block">
                    What are you interested in?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => toggleInterest(option.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          selectedInterests.includes(option.id)
                            ? 'bg-gradient-to-r from-primary to-accent text-primary-foreground scale-105'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                      >
                        <span className="mr-2">{option.icon}</span>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={getRecommendations}
                    disabled={isLoading}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Finding matches...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Get Recommendations
                      </>
                    )}
                  </button>
                  {hasSearched && (
                    <button
                      onClick={reset}
                      className="px-4 py-3 rounded-xl bg-muted text-muted-foreground font-medium hover:bg-muted/80 transition-colors"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {/* Results */}
                <AnimatePresence mode="wait">
                  {hasSearched && !isLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      {reasoning && (
                        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                          <p className="text-sm text-foreground flex items-start gap-2">
                            <Sparkles className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                            {reasoning}
                          </p>
                        </div>
                      )}

                      <div className="space-y-3">
                        {recommendations.map((project, index) => (
                          <motion.div
                            key={project.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/30 transition-colors group"
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h4 className="font-display font-bold text-foreground group-hover:text-primary transition-colors">
                                  {project.title}
                                </h4>
                                <p className="text-sm text-muted-foreground mt-1">
                                  {project.subtitle}
                                </p>
                                <div className="flex flex-wrap gap-1.5 mt-3">
                                  {project.tags.slice(0, 3).map((tag) => (
                                    <span
                                      key={tag}
                                      className="px-2 py-0.5 rounded-full bg-muted text-xs text-muted-foreground"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <button className="p-2 rounded-lg bg-muted hover:bg-primary/20 transition-colors">
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {recommendations.length === 0 && (
                        <p className="text-center text-muted-foreground py-8">
                          No matching projects found. Try selecting different interests!
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
