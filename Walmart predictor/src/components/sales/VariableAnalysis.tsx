import { useState, useMemo } from 'react';
import { BarChart3, PieChart, TrendingUp, Activity, Zap, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  ScatterChart,
  Scatter,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area,
  Cell,
} from 'recharts';
import { PredictionRecord } from './PredictionHistory';

interface VariableAnalysisProps {
  history: PredictionRecord[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const COLORS = [
  'hsl(var(--primary))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

type VariableKey = 'Num_Customers' | 'Avg_Spend_per_Customer' | 'Size' | 'Temperature' | 'CPI' | 'Unemployment' | 'Fuel_Price' | 'MarkDown1' | 'Sales_Lag_4Weeks';

const variableLabels: Record<VariableKey, string> = {
  Num_Customers: 'Number of Customers',
  Avg_Spend_per_Customer: 'Avg Spend per Customer',
  Size: 'Store Size',
  Temperature: 'Temperature',
  CPI: 'Consumer Price Index',
  Unemployment: 'Unemployment Rate',
  Fuel_Price: 'Fuel Price',
  MarkDown1: 'Markdown 1',
  Sales_Lag_4Weeks: 'Sales Lag 4 Weeks',
};

export function VariableAnalysis({ history }: VariableAnalysisProps) {
  const [selectedVariable, setSelectedVariable] = useState<VariableKey>('Num_Customers');
  const [activeTab, setActiveTab] = useState('impact');

  const analysisData = useMemo(() => {
    if (history.length === 0) return null;

    // Calculate correlations and impacts
    const variables: VariableKey[] = ['Num_Customers', 'Avg_Spend_per_Customer', 'Size', 'Temperature', 'CPI', 'Unemployment', 'Fuel_Price', 'MarkDown1', 'Sales_Lag_4Weeks'];
    
    const correlations = variables.map(variable => {
      const values = history.map(r => r.inputs[variable] as number);
      const predictions = history.map(r => r.prediction);
      
      const meanX = values.reduce((a, b) => a + b, 0) / values.length;
      const meanY = predictions.reduce((a, b) => a + b, 0) / predictions.length;
      
      let numerator = 0;
      let denomX = 0;
      let denomY = 0;
      
      for (let i = 0; i < values.length; i++) {
        const diffX = values[i] - meanX;
        const diffY = predictions[i] - meanY;
        numerator += diffX * diffY;
        denomX += diffX * diffX;
        denomY += diffY * diffY;
      }
      
      const correlation = denomX === 0 || denomY === 0 ? 0 : numerator / Math.sqrt(denomX * denomY);
      
      return {
        variable,
        label: variableLabels[variable],
        correlation: Math.round(correlation * 100) / 100,
        impact: Math.abs(correlation * 100),
        positive: correlation >= 0,
      };
    });

    // Scatter data for selected variable
    const scatterData = history.map((r, i) => ({
      x: r.inputs[selectedVariable] as number,
      y: r.prediction,
      name: `#${i + 1}`,
    }));

    // Trend over time
    const trendData = history.map((r, i) => ({
      name: `#${i + 1}`,
      prediction: r.prediction,
      [selectedVariable]: r.inputs[selectedVariable] as number,
    }));

    // Radar data for overall variable distribution
    const radarData = variables.slice(0, 6).map(variable => {
      const values = history.map(r => r.inputs[variable] as number);
      const maxVal = Math.max(...values);
      const avgVal = values.reduce((a, b) => a + b, 0) / values.length;
      const normalizedValue = maxVal > 0 ? (avgVal / maxVal) * 100 : 0;
      
      return {
        subject: variableLabels[variable],
        value: Math.round(normalizedValue),
        fullMark: 100,
      };
    });

    // Impact ranking
    const impactRanking = correlations
      .sort((a, b) => b.impact - a.impact)
      .map((item, index) => ({
        ...item,
        rank: index + 1,
        fill: COLORS[index % COLORS.length],
      }));

    // Area data for cumulative trends
    const areaData = history.map((r, i) => {
      const cumulativePrediction = history
        .slice(0, i + 1)
        .reduce((sum, rec) => sum + rec.prediction, 0);
      
      return {
        name: `#${i + 1}`,
        prediction: r.prediction,
        cumulative: cumulativePrediction,
        avgPrediction: cumulativePrediction / (i + 1),
      };
    });

    return {
      correlations,
      scatterData,
      trendData,
      radarData,
      impactRanking,
      areaData,
    };
  }, [history, selectedVariable]);

  if (history.length < 2) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-muted">
            <Activity className="w-5 h-5 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground">Variable Analysis</h3>
        </div>
        <p className="text-sm text-muted-foreground text-center py-8">
          At least 2 predictions are required to display detailed analysis.
        </p>
      </Card>
    );
  }

  if (!analysisData) return null;

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Detailed Variable Analysis</h3>
            <p className="text-xs text-muted-foreground">Discover the impact of each variable on predictions</p>
          </div>
        </div>
        <Select value={selectedVariable} onValueChange={(v) => setSelectedVariable(v as VariableKey)}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select Variable" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(variableLabels).map(([key, label]) => (
              <SelectItem key={key} value={key}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-4">
          <TabsTrigger value="impact" className="flex items-center gap-1 text-xs">
            <Zap className="w-3 h-3" />
            Impact
          </TabsTrigger>
          <TabsTrigger value="scatter" className="flex items-center gap-1 text-xs">
            <Target className="w-3 h-3" />
            Correlation
          </TabsTrigger>
          <TabsTrigger value="radar" className="flex items-center gap-1 text-xs">
            <PieChart className="w-3 h-3" />
            Distribution
          </TabsTrigger>
          <TabsTrigger value="trend" className="flex items-center gap-1 text-xs">
            <TrendingUp className="w-3 h-3" />
            Trend
          </TabsTrigger>
        </TabsList>

        <TabsContent value="impact" className="mt-0 space-y-4">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {analysisData.impactRanking.slice(0, 3).map((item, index) => (
              <div 
                key={item.variable} 
                className="p-3 rounded-lg bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">#{index + 1}</span>
                  {item.positive ? (
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                </div>
                <p className="font-medium text-sm text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">
                  Impact: {item.impact.toFixed(1)}%
                </p>
              </div>
            ))}
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysisData.impactRanking} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  type="number" 
                  domain={[0, 100]}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <YAxis 
                  type="category" 
                  dataKey="label" 
                  width={140}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)}%`, 'Impact']}
                />
                <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                  {analysisData.impactRanking.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="scatter" className="mt-0">
          <div className="mb-4 p-3 rounded-lg bg-muted/30 border border-border/50">
            <p className="text-sm text-foreground">
              <span className="font-medium">{variableLabels[selectedVariable]}</span>
              <span className="text-muted-foreground"> vs Predictions</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Correlation Coefficient: {analysisData.correlations.find(c => c.variable === selectedVariable)?.correlation.toFixed(2) || 'N/A'}
            </p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name={variableLabels[selectedVariable]}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Prediction"
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number, name: string) => {
                    if (name === 'y') return [formatCurrency(value), 'Prediction'];
                    return [value.toFixed(2), variableLabels[selectedVariable]];
                  }}
                />
                <Scatter 
                  data={analysisData.scatterData} 
                  fill="hsl(var(--primary))"
                >
                  {analysisData.scatterData.map((_, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={`hsl(var(--primary) / ${0.4 + (index / analysisData.scatterData.length) * 0.6})`} 
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="radar" className="mt-0">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={analysisData.radarData}>
                <PolarGrid className="stroke-border" />
                <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <PolarRadiusAxis 
                  angle={30} 
                  domain={[0, 100]}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 8 }}
                />
                <Radar
                  name="Relative Value"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.4}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="trend" className="mt-0">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analysisData.areaData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <YAxis 
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number, name: string) => {
                    const labels: Record<string, string> = {
                      prediction: 'Prediction',
                      avgPrediction: 'Average',
                      cumulative: 'Cumulative',
                    };
                    return [formatCurrency(value), labels[name] || name];
                  }}
                />
                <Legend 
                  formatter={(value) => {
                    const labels: Record<string, string> = {
                      prediction: 'Prediction',
                      avgPrediction: 'Average',
                    };
                    return labels[value] || value;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="prediction" 
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                />
                <Area 
                  type="monotone" 
                  dataKey="avgPrediction" 
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
