import { useState } from 'react';
import { History, Trash2, BarChart3, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { SalesFormData } from './SalesPredictor';

export interface PredictionRecord {
  id: string;
  timestamp: Date;
  prediction: number;
  inputs: SalesFormData;
}

interface PredictionHistoryProps {
  history: PredictionRecord[];
  onClear: () => void;
  onDelete: (id: string) => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export function PredictionHistory({ history, onClear, onDelete }: PredictionHistoryProps) {
  const [activeTab, setActiveTab] = useState('chart');

  if (history.length === 0) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-muted">
            <History className="w-5 h-5 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground">Prediction History</h3>
        </div>
        <p className="text-sm text-muted-foreground text-center py-8">
          No predictions yet. Make your first prediction to see the history.
        </p>
      </Card>
    );
  }

  // Prepare chart data
  const chartData = history.map((record, index) => ({
    name: `#${index + 1}`,
    prediction: record.prediction,
    store: record.inputs.Store,
    customers: record.inputs.Num_Customers,
    temperature: record.inputs.Temperature,
  }));

  // Variable impact data - shows how key variables correlate with predictions
  const variableImpactData = [
    {
      name: 'Customers',
      value: history.reduce((sum, r) => sum + r.inputs.Num_Customers, 0) / history.length,
      avgPrediction: history.reduce((sum, r) => sum + r.prediction, 0) / history.length,
    },
    {
      name: 'Avg Spend',
      value: history.reduce((sum, r) => sum + r.inputs.Avg_Spend_per_Customer, 0) / history.length,
      avgPrediction: history.reduce((sum, r) => sum + r.prediction, 0) / history.length,
    },
    {
      name: 'Store Size',
      value: history.reduce((sum, r) => sum + r.inputs.Size, 0) / history.length / 1000,
      avgPrediction: history.reduce((sum, r) => sum + r.prediction, 0) / history.length,
    },
    {
      name: 'MarkDown1',
      value: history.reduce((sum, r) => sum + r.inputs.MarkDown1, 0) / history.length / 100,
      avgPrediction: history.reduce((sum, r) => sum + r.prediction, 0) / history.length,
    },
  ];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <History className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground">Prediction History</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
            {history.length} records
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={onClear}>
          <Trash2 className="w-4 h-4 mr-1" />
          Clear
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-4">
          <TabsTrigger value="chart" className="flex items-center gap-1">
            <BarChart3 className="w-4 h-4" />
            Chart
          </TabsTrigger>
          <TabsTrigger value="trend" className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            Trend
          </TabsTrigger>
          <TabsTrigger value="list" className="flex items-center gap-1">
            <History className="w-4 h-4" />
            List
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chart" className="mt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis 
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  formatter={(value: number) => [formatCurrency(value), 'Prediction']}
                />
                <Bar 
                  dataKey="prediction" 
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="trend" className="mt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="name" className="text-xs" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis 
                  yAxisId="left"
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right"
                  className="text-xs"
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="prediction" 
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--primary))' }}
                  name="Prediction ($)"
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="customers" 
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--chart-2))' }}
                  name="Customers"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="list" className="mt-0">
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {history.map((record) => (
              <div 
                key={record.id} 
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">
                      {formatCurrency(record.prediction)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Store #{record.inputs.Store}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {record.timestamp.toLocaleString()}
                  </p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => onDelete(record.id)}
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </Button>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
