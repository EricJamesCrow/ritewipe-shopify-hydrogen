import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction} from '@remix-run/react';
import {useState, useMemo, Fragment} from 'react';
import {seoPayload} from '~/lib/seo.server';
import {useAnalytics} from '@shopify/hydrogen';
import {Dialog, Transition} from '@headlessui/react';
import {XMarkIcon} from '@heroicons/react/24/outline';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const preloadImages = [
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/ritewipe-pouch-transparent-cropped.png',
  ];

  const preloadLinks = preloadImages.map((url) => ({
    tagName: 'link',
    rel: 'preload',
    as: 'image',
    href: url,
  }));

  return [...preloadLinks];
};

export async function loader({
  context: {env, withCache, storefront},
}: LoaderFunctionArgs) {
  const seo = seoPayload.roi();
  return defer({seo});
}

export default function ROICalculator() {
  const {publish} = useAnalytics();

  // State for email dialog
  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [isEmailSending, setIsEmailSending] = useState(false);

  // State for settings
  const [operationalOperatories, setOperationalOperatories] =
    useState<string>('4');
  const [handpiecesPerOp, setHandpiecesPerOp] = useState<string>('3');
  const [patientsPerOpPerDay, setPatientsPerOpPerDay] = useState<string>('8');
  const [openDaysPerWeek, setOpenDaysPerWeek] = useState<string>('4');
  const [weeksOpenPerYear, setWeeksOpenPerYear] = useState<string>('47');
  const [repairFrequencyMonths, setRepairFrequencyMonths] =
    useState<string>('6');
  const [repairCostPerHP, setRepairCostPerHP] = useState<string>('185.00');
  const [numberOfOffices, setNumberOfOffices] = useState('1');
  const [ebitda, setEbitda] = useState('1000000.00');

  // State for wipe costs
  const [
    leadingDisinfectantWipeCanisterCost,
    setleadingDisinfectantWipeCanisterCost,
  ] = useState<string>('17.00');
  const [riteWipePouchCost, setRiteWipePouchCost] = useState<string>('22.99');

  // Parse string values to numbers for calculations
  const parseValue = (value: string): number => {
    const parsed = parseFloat(value.replace(/[^0-9.-]+/g, ''));
    return isNaN(parsed) ? 0 : parsed;
  };

  // Calculate all metrics
  const calculations = useMemo(() => {
    // Parse all values
    const opOps = parseValue(operationalOperatories);
    const hpPerOp = parseValue(handpiecesPerOp);
    const patientsPerDay = parseValue(patientsPerOpPerDay);
    const daysPerWeek = parseValue(openDaysPerWeek);
    const weeksPerYear = parseValue(weeksOpenPerYear);
    const repairFreq = parseValue(repairFrequencyMonths);
    const repairCost = parseValue(repairCostPerHP);
    const offices = parseValue(numberOfOffices);
    const caviCost = parseValue(leadingDisinfectantWipeCanisterCost);
    const riteCost = parseValue(riteWipePouchCost);

    // Calculate total handpieces and annual wipes needed
    const totalHandpieces = opOps * hpPerOp;
    const totalWipesPerYear =
      opOps * patientsPerDay * daysPerWeek * weeksPerYear; // 1 wipe per patient (matching Excel formula)

    // Calculate annual wipe costs based on Excel formulas
    // RiteWipe: ROUND((totalWipesPerYear)/100) * riteCost
    const riteWipePouchesNeeded = Math.round(totalWipesPerYear / 100);
    const riteWipeAnnualCost = riteWipePouchesNeeded * riteCost;

    // leadingDisinfectantWipe: ROUND((totalWipesPerYear)/160) * caviCost
    const leadingDisinfectantWipeCanistersNeeded = Math.round(
      totalWipesPerYear / 160,
    );
    const leadingDisinfectantWipeAnnualCost =
      leadingDisinfectantWipeCanistersNeeded * caviCost;

    // Calculate NET wipe costs (leadingDisinfectantWipe - RiteWipe)
    const annualWipeNet =
      leadingDisinfectantWipeAnnualCost - riteWipeAnnualCost;

    // Calculate Annual Repair Costs per Location based on Excel formulas
    // RiteWipe: ((1/18) * repairCost) * totalHandpieces * 12
    const riteWipeRepairCost = (1 / 18) * repairCost * totalHandpieces * 12;

    // leadingDisinfectantWipe: ((1/repairFreq) * repairCost) * totalHandpieces * 12
    const leadingDisinfectantWipeRepairCost =
      (1 / repairFreq) * repairCost * totalHandpieces * 12;

    // Calculate NET repair costs (leadingDisinfectantWipe - RiteWipe)
    const annualRepairNet =
      leadingDisinfectantWipeRepairCost - riteWipeRepairCost;

    // Calculate totals based on Excel formulas
    const totalSavings = annualRepairNet + annualWipeNet; // E11 = E8 + E4
    const dsoTotal = totalSavings * offices; // E12 = E11 * B17

    // Calculate ROI based on Excel formula: E11/ABS(E4)
    const roi =
      Math.abs(annualWipeNet) > 0
        ? (totalSavings / Math.abs(annualWipeNet)) * 100
        : 0;

    // Calculate EBITDA increase based on Excel formula: E12/B18
    const ebitdaValue = parseValue(ebitda);
    const ebitdaIncrease = ebitdaValue > 0 ? (dsoTotal / ebitdaValue) * 100 : 0;

    return {
      leadingDisinfectantWipeAnnualCost,
      riteWipeAnnualCost,
      annualWipeNet,
      leadingDisinfectantWipeRepairCost,
      riteWipeRepairCost,
      annualRepairNet,
      roi,
      totalSavings,
      dsoTotal,
      ebitdaIncrease,
      totalHandpieces,
      totalWipesPerYear,
    };
  }, [
    operationalOperatories,
    handpiecesPerOp,
    patientsPerOpPerDay,
    openDaysPerWeek,
    weeksOpenPerYear,
    repairFrequencyMonths,
    repairCostPerHP,
    numberOfOffices,
    leadingDisinfectantWipeCanisterCost,
    riteWipePouchCost,
    ebitda,
  ]);

  // Format currency
  const formatCurrency = (value: number): string => {
    const isNegative = value < 0;
    const absoluteValue = Math.abs(value);
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(absoluteValue);

    return isNegative ? `(${formatted})` : formatted;
  };

  // Handle input changes
  const handleInputChange = (
    setter: (value: string) => void,
    decimals?: number,
  ) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value.replace(/[^0-9.]/g, '');

      // Handle decimal places if specified
      if (decimals !== undefined && value.includes('.')) {
        const parts = value.split('.');
        if (parts[1] && parts[1].length > decimals) {
          value = `${parts[0]}.${parts[1].slice(0, decimals)}`;
        }
      }

      setter(value);
    };
  };

  // Format value with decimal places
  const formatInputValue = (value: string, decimals: number): string => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return value;
    return numValue.toFixed(decimals);
  };

  // Handle blur to format decimal places
  const handleInputBlur = (
    value: string,
    setter: (value: string) => void,
    decimals: number,
  ) => {
    return () => {
      if (value && !isNaN(parseFloat(value))) {
        setter(formatInputValue(value, decimals));
      }
    };
  };

  // Component for consistent RiteWipe text rendering
  const RiteWipeText = ({className = 'text-sm'}: {className?: string}) => (
    <span className="inline-block whitespace-nowrap">
      <span className={`${className} text-ritewipe-secondary`}>Rite</span>
      <span className={`${className} text-ritewipe-primary`}>Wipe</span>
    </span>
  );

  // Generate email content
  const generateEmailContent = () => {
    const subject = 'RiteWipe ROI Calculator Results';

    const body = `
Your RiteWipe ROI Results

RiteWipe ROI Calculator

Thank you for your interest in RiteWipe. Below you'll find your potential ROI for switching to RiteWipe in your practice.

Average Annual ROI:
${Math.round(calculations.roi)}%

Additional Annual Net Profit:
${formatCurrency(calculations.totalSavings)}

Annual Cash Flow Increase:
${formatCurrency(calculations.dsoTotal)}

EBITDA Increase:
${calculations.ebitdaIncrease.toFixed(2)}%

Annual Loan Payments:
$0.00


YOUR CALCULATION INPUTS:

Office Information:
• Operational Operatories: ${operationalOperatories}
• Handpieces per Op: ${handpiecesPerOp}
• Patients per Op per Day: ${patientsPerOpPerDay}
• Open Days per Week: ${openDaysPerWeek}
• Weeks Open per Year: ${weeksOpenPerYear}

Handpiece Information:
• Leading Disinfectant Wipe Repair Frequency: ${repairFrequencyMonths} months
• Repair Cost per HP: ${formatCurrency(parseValue(repairCostPerHP))}

Wipe Information:
• Leading Disinfectant Wipe Canister Cost: ${formatCurrency(
      parseValue(leadingDisinfectantWipeCanisterCost),
    )}
• RiteWipe Pouch Cost (MSRP): ${formatCurrency(parseValue(riteWipePouchCost))}

DSO Information:
• Number of Offices: ${numberOfOffices}
• EBITDA: ${formatCurrency(parseValue(ebitda))}


DETAILED RESULTS:

Annual Wipe Costs:
• RiteWipe: ${formatCurrency(calculations.riteWipeAnnualCost)}
• Leading Disinfectant Wipe: ${formatCurrency(
      calculations.leadingDisinfectantWipeAnnualCost,
    )}
• NET Savings: ${formatCurrency(calculations.annualWipeNet)}

Annual Repair Costs per Location:
• RiteWipe: ${formatCurrency(calculations.riteWipeRepairCost)}
• Leading Disinfectant Wipe: ${formatCurrency(
      calculations.leadingDisinfectantWipeRepairCost,
    )}
• NET Savings: ${formatCurrency(calculations.annualRepairNet)}

${customMessage ? `\nYour Message:\n${customMessage}\n` : ''}

If you have any questions or would like more information, reach out to your RiteWipe representative or visit https://ritewipe.com

© 2024 RiteWipe. All rights reserved.`;

    return {subject, body};
  };

  // Handle share via email dialog
  const handleOpenEmailDialog = () => {
    setIsEmailDialogOpen(true);
  };

  // Handle sending email
  const handleSendEmail = () => {
    if (!emailAddress) return;

    setIsEmailSending(true);

    // Publish custom analytics event
    publish('roi_calculator_shared' as any, {
      eventType: 'custom',
      customEventType: 'roi_calculator_shared',
      operationalOperatories: parseValue(operationalOperatories),
      numberOfOffices: parseValue(numberOfOffices),
      totalSavings: calculations.dsoTotal,
      roi: Math.round(calculations.roi),
      ebitdaIncrease: calculations.ebitdaIncrease.toFixed(2),
    });

    // Push event to dataLayer for Google Tag Manager
    if (typeof window !== 'undefined' && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: 'roi_calculator_shared',
        operationalOperatories: parseValue(operationalOperatories),
        numberOfOffices: parseValue(numberOfOffices),
        totalSavings: calculations.dsoTotal,
        roi: Math.round(calculations.roi),
        ebitdaIncrease: parseFloat(calculations.ebitdaIncrease.toFixed(2)),
        annualWipeNet: calculations.annualWipeNet,
        annualRepairNet: calculations.annualRepairNet,
      });
      console.log('ROI Calculator Share Event Sent:', {
        totalSavings: calculations.dsoTotal,
        roi: Math.round(calculations.roi),
      });
    }

    const {subject, body} = generateEmailContent();
    const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    // Small delay to show sending state
    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsEmailSending(false);
      setIsEmailDialogOpen(false);
      setEmailAddress('');
      setCustomMessage('');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
          <div className="inline">
            <span className="text-3xl text-ritewipe-secondary">Rite</span>
            <span className="text-3xl text-ritewipe-primary">Wipe</span>
            <span className="ml-2 text-3xl text-ritewipe-secondary">
              ROI Calculator
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-4 pb-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8">
          {/* Left Column - Settings (appears second on mobile) */}
          <div className="space-y-8 order-2 lg:order-1">
            {/* Office Information */}
            <div>
              <h2
                className="text-lg font-light text-gray-900 mb-3"
                style={{
                  fontFamily: 'Helvetica Neue, Arial, sans-serif',
                  fontWeight: 300,
                }}
              >
                Office Information
              </h2>
              <div className="bg-white rounded-lg p-6 border-2 border-ritewipe-primary">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="operational-operatories"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Operational Operatories
                    </label>
                    <input
                      id="operational-operatories"
                      type="text"
                      value={operationalOperatories}
                      onChange={handleInputChange(setOperationalOperatories)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="handpieces-per-op"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Handpieces per Op
                    </label>
                    <input
                      id="handpieces-per-op"
                      type="text"
                      value={handpiecesPerOp}
                      onChange={handleInputChange(setHandpiecesPerOp)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patients-per-op"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Patients per Op per Day
                    </label>
                    <input
                      id="patients-per-op"
                      type="text"
                      value={patientsPerOpPerDay}
                      onChange={handleInputChange(setPatientsPerOpPerDay)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="open-days"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Open Days per Week
                    </label>
                    <input
                      id="open-days"
                      type="text"
                      value={openDaysPerWeek}
                      onChange={handleInputChange(setOpenDaysPerWeek)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="weeks-open"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Weeks Open per Year
                    </label>
                    <input
                      id="weeks-open"
                      type="text"
                      value={weeksOpenPerYear}
                      onChange={handleInputChange(setWeeksOpenPerYear)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Handpiece Information */}
            <div>
              <h2
                className="text-lg font-light text-gray-900 mb-3"
                style={{
                  fontFamily: 'Helvetica Neue, Arial, sans-serif',
                  fontWeight: 300,
                }}
              >
                Handpiece Information
              </h2>
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-ritewipe-primary">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="repair-frequency"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Leading Disinfectant Wipe Repair Frequency (Months)
                    </label>
                    <input
                      id="repair-frequency"
                      type="text"
                      value={repairFrequencyMonths}
                      onChange={handleInputChange(setRepairFrequencyMonths)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="repair-cost"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Repair Cost per HP
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        id="repair-cost"
                        type="text"
                        value={repairCostPerHP}
                        onChange={handleInputChange(setRepairCostPerHP, 2)}
                        onBlur={handleInputBlur(
                          repairCostPerHP,
                          setRepairCostPerHP,
                          2,
                        )}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Wipe Information */}
            <div>
              <h2
                className="text-lg font-light text-gray-900 mb-3"
                style={{
                  fontFamily: 'Helvetica Neue, Arial, sans-serif',
                  fontWeight: 300,
                }}
              >
                Wipe Information
              </h2>
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-ritewipe-primary">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="leadingDisinfectantWipe-cost"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Leading Disinfectant Wipe Canister Cost
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        id="leadingdisinfectantwipe-cost"
                        type="text"
                        value={leadingDisinfectantWipeCanisterCost}
                        onChange={handleInputChange(
                          setleadingDisinfectantWipeCanisterCost,
                          2,
                        )}
                        onBlur={handleInputBlur(
                          leadingDisinfectantWipeCanisterCost,
                          setleadingDisinfectantWipeCanisterCost,
                          2,
                        )}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ritewipe-cost"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <RiteWipeText /> Pouch Cost (MSRP)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        id="ritewipe-cost"
                        type="text"
                        value={riteWipePouchCost}
                        onChange={handleInputChange(setRiteWipePouchCost, 2)}
                        onBlur={handleInputBlur(
                          riteWipePouchCost,
                          setRiteWipePouchCost,
                          2,
                        )}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* DSO Information */}
            <div>
              <h2
                className="text-lg font-light text-gray-900 mb-3"
                style={{
                  fontFamily: 'Helvetica Neue, Arial, sans-serif',
                  fontWeight: 300,
                }}
              >
                DSO Information
              </h2>
              <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-ritewipe-primary">
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="number-offices"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Number of Offices
                    </label>
                    <input
                      id="number-offices"
                      type="text"
                      value={numberOfOffices}
                      onChange={handleInputChange(setNumberOfOffices)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ebitda"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      EBITDA
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        $
                      </span>
                      <input
                        id="ebitda"
                        type="text"
                        value={ebitda}
                        onChange={handleInputChange(setEbitda, 2)}
                        onBlur={handleInputBlur(ebitda, setEbitda, 2)}
                        className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results (appears first on mobile) */}
          <div className="lg:sticky lg:top-8 h-fit order-2">
            <h2
              className="text-lg font-light text-gray-900 mb-3"
              style={{
                fontFamily: 'Helvetica Neue, Arial, sans-serif',
                fontWeight: 300,
              }}
            >
              Results Summary
            </h2>
            <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-ritewipe-primary">
              {/* Annual Wipe Costs */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Annual Wipe Costs
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  Cost comparison per year
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2">
                    <RiteWipeText />
                    <span className="text-sm font-medium">
                      {formatCurrency(calculations.riteWipeAnnualCost)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-700">
                      Leading Disinfectant Wipe
                    </span>
                    <span className="text-sm font-medium">
                      {formatCurrency(
                        calculations.leadingDisinfectantWipeAnnualCost,
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="text-sm font-semibold text-gray-900">
                      NET
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        calculations.annualWipeNet < 0
                          ? 'text-red-600'
                          : 'text-green-600'
                      }`}
                    >
                      {formatCurrency(calculations.annualWipeNet)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Annual Repair Costs per Location */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Annual Repair Costs per Location
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  Based on handpiece maintenance frequency
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2">
                    <RiteWipeText />
                    <span className="text-sm font-medium">
                      {formatCurrency(calculations.riteWipeRepairCost)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-700">
                      Leading Disinfectant Wipe
                    </span>
                    <span className="text-sm font-medium">
                      {formatCurrency(
                        calculations.leadingDisinfectantWipeRepairCost,
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="text-sm font-semibold text-gray-900">
                      NET
                    </span>
                    <span className="text-sm font-semibold text-green-600">
                      {formatCurrency(calculations.annualRepairNet)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Overall */}
              <div className="-mx-6 -mb-6 px-6 py-6 rounded-b-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Overall Annual Savings
                </h3>
                <p className="text-xs text-gray-500 mb-3">
                  Total impact on your practice
                </p>

                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-700">ROI</span>
                    <span className="text-sm font-semibold">
                      {Math.round(calculations.roi)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-700">Cost Savings</span>
                    <span className="text-sm font-semibold">
                      {formatCurrency(calculations.totalSavings)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-700">Total Savings</span>
                    <span className="text-lg font-semibold text-green-600">
                      {formatCurrency(calculations.dsoTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm text-gray-700">
                      EBITDA Increase
                    </span>
                    <span className="text-sm font-semibold">
                      {calculations.ebitdaIncrease.toFixed(2)}%
                    </span>
                  </div>
                </div>

                {/* Share Button */}
                <div className="mt-6 pt-4 border-t">
                  <button
                    onClick={handleOpenEmailDialog}
                    className="w-full bg-ritewipe-primary hover:bg-ritewipe-primary/90 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 flex items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Share Results via Email
                  </button>
                </div>
              </div>
            </div>

            <img
              src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/ritewipe-pouch-transparent-cropped.png"
              alt="Pouch"
              className="h-140"
            />
          </div>
        </div>
      </div>

      {/* Email Dialog */}
      <Transition appear show={isEmailDialogOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => setIsEmailDialogOpen(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      Email your RiteWipe ROI results
                    </Dialog.Title>
                    <button
                      type="button"
                      className="text-gray-400 hover:text-gray-500"
                      onClick={() => setIsEmailDialogOpen(false)}
                    >
                      <XMarkIcon className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="mb-4">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Email address(es)
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        placeholder="Enter email address"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ritewipe-primary focus:border-ritewipe-primary"
                      />
                    </div>

                    <div className="mb-6">
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Custom message (optional)
                      </label>
                      <textarea
                        id="message"
                        value={customMessage}
                        onChange={(e) => setCustomMessage(e.target.value)}
                        rows={4}
                        placeholder="Add a personal message to your email"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-ritewipe-primary focus:border-ritewipe-primary"
                      />
                    </div>

                    <button
                      type="button"
                      disabled={!emailAddress || isEmailSending}
                      onClick={handleSendEmail}
                      className="w-full inline-flex justify-center rounded-md border border-transparent bg-ritewipe-primary px-4 py-2 text-sm font-medium text-white hover:bg-ritewipe-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ritewipe-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isEmailSending ? 'Sending...' : 'Send'}
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}
