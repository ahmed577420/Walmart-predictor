import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Store, 
  Globe, 
  Users, 
  DollarSign, 
  ArrowRight, 
  BarChart3,
  Sparkles,
  Building2,
  MapPin,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PredictionHistory, PredictionRecord } from '@/components/sales/PredictionHistory';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import walmartLogo from '@/assets/walmart-logo.png';
import walmartStore from '@/assets/walmart-store.jpg';

const HISTORY_STORAGE_KEY = 'sales-prediction-history';

const stats = [
  { icon: Store, value: '10,500+', label: 'Stores Worldwide', color: 'text-blue-500', endValue: 10500 },
  { icon: Globe, value: '24', label: 'Countries', color: 'text-green-500', endValue: 24 },
  { icon: Users, value: '2.1M+', label: 'Associates', color: 'text-purple-500', endValue: 2100000 },
  { icon: DollarSign, value: '$648B', label: 'Annual Revenue', color: 'text-amber-500', endValue: 648 },
];

const features = [
  {
    icon: BarChart3,
    title: 'Data-Driven Predictions',
    description: 'Leverage machine learning to forecast sales with high accuracy based on historical patterns.',
  },
  {
    icon: Store,
    title: 'Store-Level Analysis',
    description: 'Get predictions tailored to specific stores, departments, and time periods.',
  },
  {
    icon: TrendingUp,
    title: 'Economic Factors',
    description: 'Account for CPI, unemployment, fuel prices, and other economic indicators.',
  },
];

const faqs = [
  {
    question: 'How accurate are the sales predictions?',
    answer: 'Our ML model achieves high accuracy by analyzing historical sales data, economic indicators, and seasonal patterns. The model is continuously trained on real Walmart data to improve predictions.',
  },
  {
    question: 'What factors affect the sales forecast?',
    answer: 'The prediction considers multiple factors including store type, department, week of year, holiday effects, temperature, fuel prices, CPI (Consumer Price Index), unemployment rates, and promotional markdowns.',
  },
  {
    question: 'Can I save my prediction history?',
    answer: 'Yes! All your predictions are automatically saved locally in your browser. You can view, analyze, and compare past predictions from the homepage or export them for further analysis.',
  },
  {
    question: 'How often is the model updated?',
    answer: 'The prediction model is regularly updated with the latest data patterns to ensure accurate forecasting. We incorporate new economic data and seasonal trends to maintain prediction quality.',
  },
  {
    question: 'What store types are supported?',
    answer: 'Our system supports all three Walmart store types: Type A (Supercenters), Type B (Discount Stores), and Type C (Neighborhood Markets). Each type has different characteristics that affect sales patterns.',
  },
];

// Animated counter hook
const useAnimatedCounter = (endValue: number, duration: number = 2000, startAnimation: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * endValue));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [endValue, duration, startAnimation]);

  return count;
};

// Stat card with animated counter
const AnimatedStatCard = ({ stat, index, isVisible }: { stat: typeof stats[0], index: number, isVisible: boolean }) => {
  const count = useAnimatedCounter(stat.endValue, 2000, isVisible);
  
  const formatValue = (value: number, original: string) => {
    if (original.includes('M+')) return `${(value / 1000000).toFixed(1)}M+`;
    if (original.includes('B')) return `$${value}B`;
    if (original.includes('+')) return `${value.toLocaleString()}+`;
    return value.toString();
  };

  return (
    <Card 
      className="p-6 text-center bg-background/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
      style={{ 
        animationDelay: `${index * 150}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: `all 0.6s ease-out ${index * 150}ms`
      }}
    >
      <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color} transition-transform duration-300 hover:scale-110`} />
      <p className="text-3xl font-bold text-foreground mb-1">
        {isVisible ? formatValue(count, stat.value) : stat.value}
      </p>
      <p className="text-sm text-muted-foreground">{stat.label}</p>
    </Card>
  );
};

export default function Landing() {
  const [history, setHistory] = useState<PredictionRecord[]>([]);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setHistory(parsed.map((r: any) => ({ ...r, timestamp: new Date(r.timestamp) })));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }

    // Intersection observer for stats animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const statsSection = document.getElementById('stats-section');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const clearHistory = () => {
    setHistory([]);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify([]));
  };

  const deleteFromHistory = (id: string) => {
    const updated = history.filter(r => r.id !== id);
    setHistory(updated);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={walmartLogo} alt="Walmart Logo" className="w-10 h-10 object-contain" />
              <div>
                <h1 className="text-xl font-bold text-foreground">Sales Predictor</h1>
                <p className="text-sm text-muted-foreground">Powered by ML</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link to="/predict">
                <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Predicting
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-amber-500/10" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
                <Building2 className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  World's Largest Retailer
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Predict Sales for{' '}
                <span className="bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
                  Walmart Stores
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0">
                Harness the power of machine learning to forecast weekly sales across Walmart's 
                vast retail network. Make data-driven decisions with our advanced prediction model.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/predict">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-lg px-8 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Make a Prediction
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={walmartStore} 
                  alt="Walmart Store" 
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 bg-background/90 backdrop-blur-sm rounded-xl p-4">
                    <img src={walmartLogo} alt="Walmart" className="w-12 h-12 object-contain" />
                    <div>
                      <p className="font-semibold text-foreground">Walmart Inc.</p>
                      <p className="text-sm text-muted-foreground">Fortune #1 Company</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-16 border-y border-border/50 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-2">Walmart at a Glance</h2>
            <p className="text-muted-foreground">The world's largest company by revenue</p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <AnimatedStatCard key={index} stat={stat} index={index} isVisible={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* About Walmart */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 mb-4">
                <MapPin className="w-3 h-3 text-amber-500" />
                <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                  Founded in Bentonville, Arkansas
                </span>
              </div>
              
              <h2 className="text-3xl font-bold text-foreground mb-6">
                The Story of Walmart
              </h2>
              
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded by Sam Walton in 1962, Walmart has grown from a single discount store 
                  in Rogers, Arkansas to become the world's largest retailer. With a mission to 
                  help people save money and live better, Walmart serves millions of customers 
                  every week.
                </p>
                <p>
                  Today, Walmart operates over 10,500 stores and clubs under 46 banners in 24 
                  countries, employing approximately 2.1 million associates worldwide. The company 
                  leads in omnichannel retail, combining physical stores with robust e-commerce 
                  capabilities.
                </p>
                <p>
                  With such a massive operation, accurate sales forecasting is crucial for inventory 
                  management, staffing, and strategic planning. That's where our ML-powered 
                  prediction system comes in.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className="p-6 bg-background/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 h-fit">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-muted/30 border-y border-border/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about our sales prediction system</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-background/50 backdrop-blur border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30 transition-all duration-300"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold text-foreground">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Prediction History */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Prediction History</h2>
            <p className="text-muted-foreground">Track and analyze your past predictions</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <PredictionHistory 
              history={history} 
              onClear={clearHistory} 
              onDelete={deleteFromHistory} 
            />
          </div>
          
          {history.length > 0 && (
            <div className="text-center mt-8">
              <Link to="/predict">
                <Button variant="outline" size="lg" className="hover:scale-105 transition-transform duration-300">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Make Another Prediction
                </Button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="p-8 sm:p-12 bg-gradient-to-br from-blue-600/10 via-background to-amber-500/10 border-primary/20">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Forecast Sales?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Enter your store parameters and get instant sales predictions powered by 
              advanced machine learning algorithms.
            </p>
            <Link to="/predict">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-lg px-10 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                <Sparkles className="w-5 h-5 mr-2" />
                Start Predicting Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8 bg-background/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={walmartLogo} alt="Walmart" className="w-8 h-8 object-contain" />
              <span className="font-semibold text-foreground">Walmart Sales Predictor</span>
            </div>
            <p className="text-sm text-muted-foreground">
              ML-Powered Sales Forecasting System
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
