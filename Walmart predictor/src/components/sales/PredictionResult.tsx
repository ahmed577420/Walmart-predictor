import { TrendingUp, AlertCircle, DollarSign } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface PredictionResultProps {
  prediction: number | null;
  error: string | null;
}

export function PredictionResult({ prediction, error }: PredictionResultProps) {
  if (error) {
    return (
      <Card className="p-6 border-destructive/50 bg-gradient-to-br from-destructive/10 to-destructive/5">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-destructive/20">
            <AlertCircle className="w-5 h-5 text-destructive" />
          </div>
          <h3 className="font-semibold text-destructive">Prediction Failed</h3>
        </div>
        <p className="text-sm text-muted-foreground">{error}</p>
      </Card>
    );
  }

  if (prediction === null) return null;

  const formattedPrediction = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(prediction);

  return (
    <Card className="p-6 border-primary/30 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent overflow-hidden relative">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
      
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/20">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground">Predicted Sales</h3>
        </div>
        
        <div className="flex items-baseline gap-2">
          <DollarSign className="w-8 h-8 text-primary" />
          <span className="text-4xl font-bold text-foreground tracking-tight">
            {formattedPrediction.replace('$', '')}
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mt-3">
          Estimated weekly sales based on the provided parameters
        </p>
      </div>
    </Card>
  );
}
