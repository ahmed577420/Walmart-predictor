import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Store, Calendar, DollarSign, Tag, Fuel, Loader2, AlertCircle, Sparkles, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { StoreSection } from './sections/StoreSection';
import { TimeSection } from './sections/TimeSection';
import { EconomicSection } from './sections/EconomicSection';
import { PromotionSection } from './sections/PromotionSection';
import { FuelCategorySection } from './sections/FuelCategorySection';
import { PredictionResult } from './PredictionResult';
import { SectionNav } from './SectionNav';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PredictionHistory, PredictionRecord } from './PredictionHistory';
import { VariableAnalysis } from './VariableAnalysis';

export interface SalesFormData {
  Store: number;
  Dept: number;
  IsHoliday: boolean;
  Temperature: number;
  Fuel_Price: number;
  MarkDown1: number;
  MarkDown2: number;
  MarkDown3: number;
  MarkDown4: number;
  MarkDown5: number;
  CPI: number;
  Unemployment: number;
  Size: number;
  Num_Customers: number;
  Avg_Spend_per_Customer: number;
  Loyalty_Avg: number;
  HasPromotion: boolean;
  Year: number;
  Month: number;
  Week: number;
  Day: number;
  DayOfWeek: number;
  Sales_Lag_4Weeks: number;
  Type_A: boolean;
  Type_B: boolean;
  Type_C: boolean;
  "Fuel_Category__2_47_2_672_": boolean;
  "Fuel_Category__2_672_2_871_": boolean;
  "Fuel_Category__2_871_3_071_": boolean;
  "Fuel_Category__3_071_3_27_": boolean;
  "Fuel_Category__3_27_3_47_": boolean;
  "Fuel_Category__3_47_3_67_": boolean;
  "Fuel_Category__3_67_3_869_": boolean;
  "Fuel_Category__3_869_4_069_": boolean;
  "Fuel_Category__4_069_4_268_": boolean;
  "Fuel_Category__4_268_4_468_": boolean;
}

const defaultFormData: SalesFormData = {
  Store: 1,
  Dept: 1,
  IsHoliday: false,
  Temperature: 65.5,
  Fuel_Price: 3.25,
  MarkDown1: 5000,
  MarkDown2: 2500,
  MarkDown3: 100,
  MarkDown4: 1500,
  MarkDown5: 3000,
  CPI: 215.5,
  Unemployment: 7.5,
  Size: 150000,
  Num_Customers: 2500,
  Avg_Spend_per_Customer: 45.5,
  Loyalty_Avg: 0.65,
  HasPromotion: true,
  Year: 2024,
  Month: 12,
  Week: 51,
  Day: 20,
  DayOfWeek: 5,
  Sales_Lag_4Weeks: 45000,
  Type_A: true,
  Type_B: false,
  Type_C: false,
  "Fuel_Category__2_47_2_672_": false,
  "Fuel_Category__2_672_2_871_": false,
  "Fuel_Category__2_871_3_071_": false,
  "Fuel_Category__3_071_3_27_": true,
  "Fuel_Category__3_27_3_47_": false,
  "Fuel_Category__3_47_3_67_": false,
  "Fuel_Category__3_67_3_869_": false,
  "Fuel_Category__3_869_4_069_": false,
  "Fuel_Category__4_069_4_268_": false,
  "Fuel_Category__4_268_4_468_": false,
};

const sections = [
  { id: 'store', label: 'Store Info', icon: Store },
  { id: 'time', label: 'Time & Date', icon: Calendar },
  { id: 'economic', label: 'Economic', icon: DollarSign },
  { id: 'promotion', label: 'Promotions', icon: Tag },
  { id: 'fuel', label: 'Fuel Categories', icon: Fuel },
];

const HISTORY_STORAGE_KEY = 'sales-prediction-history';

export function SalesPredictor() {
  const [formData, setFormData] = useState<SalesFormData>(defaultFormData);
  const [activeSection, setActiveSection] = useState('store');
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<PredictionRecord[]>([]);

  // Load history from localStorage on mount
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
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addToHistory = (pred: number, inputs: SalesFormData) => {
    const record: PredictionRecord = {
      id: Date.now().toString(),
      timestamp: new Date(),
      prediction: pred,
      inputs: { ...inputs },
    };
    setHistory(prev => [record, ...prev].slice(0, 50)); // Keep last 50 records
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const deleteFromHistory = (id: string) => {
    setHistory(prev => prev.filter(r => r.id !== id));
  };

  const updateField = <K extends keyof SalesFormData>(field: K, value: SalesFormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = (): boolean => {
    const numericFields = [
      'Store', 'Dept', 'Temperature', 'Fuel_Price', 'CPI', 'Unemployment',
      'Size', 'Num_Customers', 'Avg_Spend_per_Customer', 'Loyalty_Avg',
      'Year', 'Month', 'Week', 'Day', 'DayOfWeek', 'Sales_Lag_4Weeks',
      'MarkDown1', 'MarkDown2', 'MarkDown3', 'MarkDown4', 'MarkDown5'
    ];

    for (const field of numericFields) {
      const value = formData[field as keyof SalesFormData];
      if (typeof value === 'number' && (isNaN(value) || value < 0)) {
        setError(`Invalid value for ${field}`);
        return false;
      }
    }

    if (formData.Month < 1 || formData.Month > 12) {
      setError('Month must be between 1 and 12');
      return false;
    }

    if (formData.DayOfWeek < 0 || formData.DayOfWeek > 6) {
      setError('Day of Week must be between 0 and 6');
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    setError(null);
    setPrediction(null);

    if (!validateForm()) return;

    setIsLoading(true);

    const payload = {
      ...formData,
      IsHoliday: formData.IsHoliday ? 1 : 0,
      HasPromotion: formData.HasPromotion ? 1 : 0,
      Type_A: formData.Type_A ? 1 : 0,
      Type_B: formData.Type_B ? 1 : 0,
      Type_C: formData.Type_C ? 1 : 0,
      "Fuel_Category__2_47_2_672_": formData["Fuel_Category__2_47_2_672_"] ? 1 : 0,
      "Fuel_Category__2_672_2_871_": formData["Fuel_Category__2_672_2_871_"] ? 1 : 0,
      "Fuel_Category__2_871_3_071_": formData["Fuel_Category__2_871_3_071_"] ? 1 : 0,
      "Fuel_Category__3_071_3_27_": formData["Fuel_Category__3_071_3_27_"] ? 1 : 0,
      "Fuel_Category__3_27_3_47_": formData["Fuel_Category__3_27_3_47_"] ? 1 : 0,
      "Fuel_Category__3_47_3_67_": formData["Fuel_Category__3_47_3_67_"] ? 1 : 0,
      "Fuel_Category__3_67_3_869_": formData["Fuel_Category__3_67_3_869_"] ? 1 : 0,
      "Fuel_Category__3_869_4_069_": formData["Fuel_Category__3_869_4_069_"] ? 1 : 0,
      "Fuel_Category__4_069_4_268_": formData["Fuel_Category__4_069_4_268_"] ? 1 : 0,
      "Fuel_Category__4_268_4_468_": formData["Fuel_Category__4_268_4_468_"] ? 1 : 0,
    };

    try {
      const response = await fetch('https://onita-detachable-nakia.ngrok-free.dev/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
        body: JSON.stringify([payload]), // API expects array of objects
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server error: ${response.status}`);
      }

      const data = await response.json();
      // API returns { prediction: [value] } - get first element
      const predValue = Array.isArray(data.prediction) ? data.prediction[0] : data.prediction;
      const finalPrediction = predValue ?? data.predicted_sales ?? data.result;
      setPrediction(finalPrediction);
      
      // Add to history
      if (finalPrediction !== null && finalPrediction !== undefined) {
        addToHistory(finalPrediction, formData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get prediction');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(defaultFormData);
    setPrediction(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="ghost" size="icon" className="mr-1">
                  <Home className="w-5 h-5" />
                </Button>
              </Link>
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 text-white">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Sales Predictor</h1>
                <p className="text-sm text-muted-foreground">ML-Powered Sales Forecasting</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" size="sm" onClick={resetForm}>
                Reset
              </Button>
              <Button 
                onClick={handleSubmit} 
                disabled={isLoading}
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Predict Sales
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <SectionNav 
              sections={sections} 
              activeSection={activeSection} 
              onSectionChange={setActiveSection} 
            />

            {/* Prediction Result */}
            {(prediction !== null || error) && (
              <div className="mt-6">
                <PredictionResult prediction={prediction} error={error} />
              </div>
            )}
          </div>

          {/* Main Form Area */}
          <div className="lg:col-span-3">
            {error && (
              <Card className="mb-6 p-4 border-destructive/50 bg-destructive/10">
                <div className="flex items-center gap-2 text-destructive">
                  <AlertCircle className="w-5 h-5" />
                  <p className="font-medium">{error}</p>
                </div>
              </Card>
            )}

            <div className="space-y-6">
              {activeSection === 'store' && (
                <StoreSection formData={formData} updateField={updateField} />
              )}
              {activeSection === 'time' && (
                <TimeSection formData={formData} updateField={updateField} />
              )}
              {activeSection === 'economic' && (
                <EconomicSection formData={formData} updateField={updateField} />
              )}
              {activeSection === 'promotion' && (
                <PromotionSection formData={formData} updateField={updateField} />
              )}
              {activeSection === 'fuel' && (
                <FuelCategorySection formData={formData} updateField={updateField} />
              )}
            </div>

            {/* Variable Analysis */}
            <div className="mt-8">
              <VariableAnalysis history={history} />
            </div>

            {/* Prediction History Charts */}
            <div className="mt-6">
              <PredictionHistory 
                history={history} 
                onClear={clearHistory} 
                onDelete={deleteFromHistory} 
              />
            </div>

            {/* Mobile Submit Button */}
            <div className="lg:hidden mt-8">
              <Button 
                onClick={handleSubmit} 
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-primary to-primary/80"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Predicting...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Predict Sales
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
