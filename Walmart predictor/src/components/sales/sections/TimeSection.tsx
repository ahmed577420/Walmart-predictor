import { Calendar, Clock, History } from 'lucide-react';
import { SalesFormData } from '../SalesPredictor';
import { NumberField, ToggleField, SectionCard } from '../FormField';

interface TimeSectionProps {
  formData: SalesFormData;
  updateField: <K extends keyof SalesFormData>(field: K, value: SalesFormData[K]) => void;
}

export function TimeSection({ formData, updateField }: TimeSectionProps) {
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className="space-y-6">
      <SectionCard
        title="Date Information"
        description="Temporal features for the prediction"
        icon={<Calendar className="w-5 h-5" />}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <NumberField
            label="Year"
            value={formData.Year}
            onChange={(v) => updateField('Year', v)}
            tooltip="The year for the prediction"
            min={2020}
            max={2030}
          />
          <NumberField
            label="Month"
            value={formData.Month}
            onChange={(v) => updateField('Month', v)}
            tooltip="Month of the year (1-12)"
            min={1}
            max={12}
          />
          <NumberField
            label="Week"
            value={formData.Week}
            onChange={(v) => updateField('Week', v)}
            tooltip="Week number of the year (1-52)"
            min={1}
            max={52}
          />
          <NumberField
            label="Day"
            value={formData.Day}
            onChange={(v) => updateField('Day', v)}
            tooltip="Day of the month (1-31)"
            min={1}
            max={31}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Day of Week"
        description="Select the day for prediction"
        icon={<Clock className="w-5 h-5" />}
      >
        <div className="space-y-4">
          <NumberField
            label="Day of Week"
            value={formData.DayOfWeek}
            onChange={(v) => updateField('DayOfWeek', v)}
            tooltip="0 = Sunday, 1 = Monday, ..., 6 = Saturday"
            min={0}
            max={6}
          />
          <div className="flex flex-wrap gap-2">
            {dayNames.map((day, index) => (
              <button
                key={day}
                onClick={() => updateField('DayOfWeek', index)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  formData.DayOfWeek === index
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Special Days & Historical Data"
        description="Holiday indicator and past sales data"
        icon={<History className="w-5 h-5" />}
      >
        <div className="space-y-4">
          <ToggleField
            label="Is Holiday"
            checked={formData.IsHoliday}
            onChange={(v) => updateField('IsHoliday', v)}
            tooltip="Whether this week includes a major holiday"
            description="Major holidays typically affect sales patterns"
          />
          <NumberField
            label="Sales Lag 4 Weeks ($)"
            value={formData.Sales_Lag_4Weeks}
            onChange={(v) => updateField('Sales_Lag_4Weeks', v)}
            tooltip="Sales from 4 weeks ago (used for trend analysis)"
            min={0}
          />
        </div>
      </SectionCard>
    </div>
  );
}
