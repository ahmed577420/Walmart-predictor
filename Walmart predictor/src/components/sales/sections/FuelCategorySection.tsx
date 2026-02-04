import { Fuel, Info } from 'lucide-react';
import { SalesFormData } from '../SalesPredictor';
import { ToggleField, SectionCard } from '../FormField';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface FuelCategorySectionProps {
  formData: SalesFormData;
  updateField: <K extends keyof SalesFormData>(field: K, value: SalesFormData[K]) => void;
}

const fuelCategories = [
  { key: "Fuel_Category__2_47_2_672_" as const, label: "$2.47 - $2.67", range: "Low" },
  { key: "Fuel_Category__2_672_2_871_" as const, label: "$2.67 - $2.87", range: "Low-Medium" },
  { key: "Fuel_Category__2_871_3_071_" as const, label: "$2.87 - $3.07", range: "Medium" },
  { key: "Fuel_Category__3_071_3_27_" as const, label: "$3.07 - $3.27", range: "Medium" },
  { key: "Fuel_Category__3_27_3_47_" as const, label: "$3.27 - $3.47", range: "Medium-High" },
  { key: "Fuel_Category__3_47_3_67_" as const, label: "$3.47 - $3.67", range: "High" },
  { key: "Fuel_Category__3_67_3_869_" as const, label: "$3.67 - $3.87", range: "High" },
  { key: "Fuel_Category__3_869_4_069_" as const, label: "$3.87 - $4.07", range: "Very High" },
  { key: "Fuel_Category__4_069_4_268_" as const, label: "$4.07 - $4.27", range: "Very High" },
  { key: "Fuel_Category__4_268_4_468_" as const, label: "$4.27 - $4.47", range: "Extreme" },
];

export function FuelCategorySection({ formData, updateField }: FuelCategorySectionProps) {
  const handleCategoryChange = (key: keyof SalesFormData, checked: boolean) => {
    // Reset all fuel categories first
    fuelCategories.forEach(cat => {
      updateField(cat.key, false);
    });
    // Then set the selected one
    if (checked) {
      updateField(key, true);
    }
  };

  const selectedCategory = fuelCategories.find(cat => formData[cat.key]);

  return (
    <div className="space-y-6">
      <SectionCard
        title="Fuel Price Category"
        description="Select the fuel price range for this prediction period"
        icon={<Fuel className="w-5 h-5" />}
      >
        <Alert className="mb-6 border-primary/20 bg-primary/5">
          <Info className="w-4 h-4 text-primary" />
          <AlertDescription className="text-sm">
            Select <strong>one</strong> fuel price category that matches the current fuel price in your area. 
            This is a categorical feature used by the ML model.
          </AlertDescription>
        </Alert>

        {selectedCategory && (
          <div className="mb-6 p-4 rounded-xl bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground">Currently Selected:</p>
            <p className="text-lg font-semibold text-primary">{selectedCategory.label}</p>
            <p className="text-xs text-muted-foreground">Category: {selectedCategory.range}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {fuelCategories.map((category) => (
            <ToggleField
              key={category.key}
              label={category.label}
              checked={formData[category.key]}
              onChange={(checked) => handleCategoryChange(category.key, checked)}
              description={`${category.range} price range`}
            />
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Fuel Price Impact"
        description="How fuel prices affect retail sales"
        icon={<Fuel className="w-5 h-5" />}
      >
        <div className="bg-muted/50 rounded-xl p-6 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-foreground mb-2">Low Fuel Prices</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• More disposable income for shopping</li>
                <li>• Increased store visits</li>
                <li>• Higher average transaction values</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-2">High Fuel Prices</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Reduced discretionary spending</li>
                <li>• Fewer store visits</li>
                <li>• Focus on essential purchases</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
