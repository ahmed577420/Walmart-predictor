import { Tag, Megaphone } from 'lucide-react';
import { SalesFormData } from '../SalesPredictor';
import { ToggleField, SectionCard } from '../FormField';

interface PromotionSectionProps {
  formData: SalesFormData;
  updateField: <K extends keyof SalesFormData>(field: K, value: SalesFormData[K]) => void;
}

export function PromotionSection({ formData, updateField }: PromotionSectionProps) {
  return (
    <div className="space-y-6">
      <SectionCard
        title="Active Promotions"
        description="Current promotional campaigns and marketing activities"
        icon={<Tag className="w-5 h-5" />}
      >
        <ToggleField
          label="Has Promotion"
          checked={formData.HasPromotion}
          onChange={(v) => updateField('HasPromotion', v)}
          tooltip="Whether any promotional campaign is active during this period"
          description="Active promotions typically increase foot traffic and sales"
        />
      </SectionCard>

      <SectionCard
        title="Promotion Impact"
        description="Understanding how promotions affect your sales"
        icon={<Megaphone className="w-5 h-5" />}
      >
        <div className="bg-muted/50 rounded-xl p-6 border border-border">
          <h4 className="font-medium text-foreground mb-3">Promotion Types & Effects</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Circular Ads:</strong> Weekly flyers featuring discounted items</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">BOGO Deals:</strong> Buy-one-get-one offers on select products</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Seasonal Sales:</strong> Holiday and end-of-season clearance events</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <span><strong className="text-foreground">Loyalty Rewards:</strong> Special pricing for loyalty program members</span>
            </li>
          </ul>
        </div>
      </SectionCard>
    </div>
  );
}
