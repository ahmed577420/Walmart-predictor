import { Store, Users, ShoppingCart } from 'lucide-react';
import { SalesFormData } from '../SalesPredictor';
import { NumberField, ToggleField, SectionCard } from '../FormField';

interface StoreSectionProps {
  formData: SalesFormData;
  updateField: <K extends keyof SalesFormData>(field: K, value: SalesFormData[K]) => void;
}

export function StoreSection({ formData, updateField }: StoreSectionProps) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Store Information"
        description="Basic store details and identification"
        icon={<Store className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <NumberField
            label="Store ID"
            value={formData.Store}
            onChange={(v) => updateField('Store', v)}
            tooltip="Unique identifier for the store"
            min={1}
          />
          <NumberField
            label="Department"
            value={formData.Dept}
            onChange={(v) => updateField('Dept', v)}
            tooltip="Department number within the store"
            min={1}
          />
          <NumberField
            label="Store Size (sq ft)"
            value={formData.Size}
            onChange={(v) => updateField('Size', v)}
            tooltip="Total square footage of the store"
            min={0}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Store Type"
        description="Classification of the store"
        icon={<ShoppingCart className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ToggleField
            label="Type A"
            checked={formData.Type_A}
            onChange={(v) => {
              updateField('Type_A', v);
              if (v) {
                updateField('Type_B', false);
                updateField('Type_C', false);
              }
            }}
            tooltip="Large format stores with full product range"
            description="Full-service superstore"
          />
          <ToggleField
            label="Type B"
            checked={formData.Type_B}
            onChange={(v) => {
              updateField('Type_B', v);
              if (v) {
                updateField('Type_A', false);
                updateField('Type_C', false);
              }
            }}
            tooltip="Medium-sized stores with select products"
            description="Standard retail format"
          />
          <ToggleField
            label="Type C"
            checked={formData.Type_C}
            onChange={(v) => {
              updateField('Type_C', v);
              if (v) {
                updateField('Type_A', false);
                updateField('Type_B', false);
              }
            }}
            tooltip="Smaller neighborhood stores"
            description="Compact convenience format"
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Customer Metrics"
        description="Customer behavior and spending patterns"
        icon={<Users className="w-5 h-5" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <NumberField
            label="Number of Customers"
            value={formData.Num_Customers}
            onChange={(v) => updateField('Num_Customers', v)}
            tooltip="Expected number of customers for the week"
            min={0}
          />
          <NumberField
            label="Avg Spend per Customer ($)"
            value={formData.Avg_Spend_per_Customer}
            onChange={(v) => updateField('Avg_Spend_per_Customer', v)}
            tooltip="Average amount spent per customer visit"
            min={0}
            step={0.01}
          />
          <NumberField
            label="Loyalty Average"
            value={formData.Loyalty_Avg}
            onChange={(v) => updateField('Loyalty_Avg', v)}
            tooltip="Average loyalty program participation rate (0-1)"
            min={0}
            max={1}
            step={0.01}
          />
        </div>
      </SectionCard>
    </div>
  );
}
