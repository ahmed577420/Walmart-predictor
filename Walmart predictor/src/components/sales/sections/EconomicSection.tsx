import { DollarSign, TrendingDown, Thermometer, Fuel } from 'lucide-react';
import { SalesFormData } from '../SalesPredictor';
import { NumberField, SectionCard } from '../FormField';

interface EconomicSectionProps {
  formData: SalesFormData;
  updateField: <K extends keyof SalesFormData>(field: K, value: SalesFormData[K]) => void;
}

export function EconomicSection({ formData, updateField }: EconomicSectionProps) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Economic Indicators"
        description="Macroeconomic factors affecting sales"
        icon={<DollarSign className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NumberField
            label="CPI (Consumer Price Index)"
            value={formData.CPI}
            onChange={(v) => updateField('CPI', v)}
            tooltip="Consumer Price Index - measures average change in prices over time"
            min={0}
            step={0.1}
          />
          <NumberField
            label="Unemployment Rate (%)"
            value={formData.Unemployment}
            onChange={(v) => updateField('Unemployment', v)}
            tooltip="Regional unemployment rate as a percentage"
            min={0}
            max={100}
            step={0.1}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Environmental Factors"
        description="Weather and external conditions"
        icon={<Thermometer className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NumberField
            label="Temperature (°F)"
            value={formData.Temperature}
            onChange={(v) => updateField('Temperature', v)}
            tooltip="Average temperature for the week in Fahrenheit"
            min={-50}
            max={150}
            step={0.1}
          />
          <NumberField
            label="Fuel Price ($/gallon)"
            value={formData.Fuel_Price}
            onChange={(v) => updateField('Fuel_Price', v)}
            tooltip="Average fuel price per gallon"
            min={0}
            step={0.01}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Markdown Discounts"
        description="Promotional markdown amounts applied to products"
        icon={<TrendingDown className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <NumberField
            label="MarkDown 1 ($)"
            value={formData.MarkDown1}
            onChange={(v) => updateField('MarkDown1', v)}
            tooltip="Markdown 1 - typically general merchandise discounts"
            min={0}
          />
          <NumberField
            label="MarkDown 2 ($)"
            value={formData.MarkDown2}
            onChange={(v) => updateField('MarkDown2', v)}
            tooltip="Markdown 2 - seasonal clearance items"
            min={0}
          />
          <NumberField
            label="MarkDown 3 ($)"
            value={formData.MarkDown3}
            onChange={(v) => updateField('MarkDown3', v)}
            tooltip="Markdown 3 - promotional events"
            min={0}
          />
          <NumberField
            label="MarkDown 4 ($)"
            value={formData.MarkDown4}
            onChange={(v) => updateField('MarkDown4', v)}
            tooltip="Markdown 4 - holiday discounts"
            min={0}
          />
          <NumberField
            label="MarkDown 5 ($)"
            value={formData.MarkDown5}
            onChange={(v) => updateField('MarkDown5', v)}
            tooltip="Markdown 5 - inventory clearance"
            min={0}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Markdowns represent promotional price reductions. Higher values indicate more aggressive discounting.
        </p>
      </SectionCard>
    </div>
  );
}
