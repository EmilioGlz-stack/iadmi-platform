Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { propertyPrice, downPaymentPercent, interestRate, loanTermYears, propertyId, estimatedRent } = await req.json();

        if (!propertyPrice || !downPaymentPercent || !interestRate || !loanTermYears) {
            throw new Error('Property price, down payment, interest rate, and loan term are required');
        }

        // Calculate mortgage details
        const downPayment = propertyPrice * (downPaymentPercent / 100);
        const loanAmount = propertyPrice - downPayment;
        const monthlyInterestRate = interestRate / 100 / 12;
        const numberOfPayments = loanTermYears * 12;

        // Monthly payment calculation using standard mortgage formula
        let monthlyPayment = 0;
        if (monthlyInterestRate > 0) {
            monthlyPayment = loanAmount * 
                (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
                (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
        } else {
            monthlyPayment = loanAmount / numberOfPayments;
        }

        const totalPayments = monthlyPayment * numberOfPayments;
        const totalInterest = totalPayments - loanAmount;
        
        // Calculate ROI if estimated rent is provided
        let roiPercentage = 0;
        let cashFlow = 0;
        if (estimatedRent) {
            cashFlow = estimatedRent - monthlyPayment;
            const annualCashFlow = cashFlow * 12;
            roiPercentage = (annualCashFlow / downPayment) * 100;
        }

        // Calculate property appreciation (assuming 4% annual)
        const appreciationRate = 0.04;
        const futureValue = propertyPrice * Math.pow(1 + appreciationRate, loanTermYears);
        const totalAppreciation = futureValue - propertyPrice;

        // Calculate anti-gentrification impact score
        const impactScore = calculateImpactScore(propertyPrice, downPayment, loanTermYears);

        const calculationData = {
            propertyPrice,
            downPayment,
            downPaymentPercent,
            loanAmount,
            interestRate,
            loanTermYears,
            monthlyPayment: Math.round(monthlyPayment * 100) / 100,
            totalPayments: Math.round(totalPayments * 100) / 100,
            totalInterest: Math.round(totalInterest * 100) / 100,
            roiPercentage: Math.round(roiPercentage * 100) / 100,
            cashFlow: Math.round(cashFlow * 100) / 100,
            futureValue: Math.round(futureValue * 100) / 100,
            totalAppreciation: Math.round(totalAppreciation * 100) / 100,
            impactScore: impactScore
        };

        // Save calculation to database if user is authenticated
        const authHeader = req.headers.get('authorization');
        if (authHeader) {
            try {
                const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
                const supabaseUrl = Deno.env.get('SUPABASE_URL');
                
                const token = authHeader.replace('Bearer ', '');
                const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'apikey': serviceRoleKey
                    }
                });
                
                if (userResponse.ok) {
                    const userData = await userResponse.json();
                    const userId = userData.id;
                    
                    await fetch(`${supabaseUrl}/rest/v1/mortgage_calculations`, {
                        method: 'POST',
                        headers: {
                            'Authorization': `Bearer ${serviceRoleKey}`,
                            'apikey': serviceRoleKey,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            user_id: userId,
                            property_id: propertyId,
                            property_price: propertyPrice,
                            down_payment: downPayment,
                            loan_amount: loanAmount,
                            interest_rate: interestRate,
                            loan_term_years: loanTermYears,
                            monthly_payment: monthlyPayment,
                            total_interest: totalInterest,
                            roi_percentage: roiPercentage,
                            calculation_data: calculationData
                        })
                    });
                }
            } catch (error) {
                console.log('Could not save calculation:', error.message);
            }
        }

        return new Response(JSON.stringify({
            data: calculationData
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Mortgage calculation error:', error);

        const errorResponse = {
            error: {
                code: 'MORTGAGE_CALCULATION_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});

function calculateImpactScore(propertyPrice: number, downPayment: number, loanTermYears: number): number {
    // Calculate impact score based on multiple factors
    let score = 0;
    
    // Lower price properties get higher impact scores (fighting gentrification)
    if (propertyPrice < 2000000) score += 30;
    else if (propertyPrice < 4000000) score += 20;
    else if (propertyPrice < 6000000) score += 10;
    
    // Lower down payments make housing more accessible
    if (downPayment < propertyPrice * 0.1) score += 25;
    else if (downPayment < propertyPrice * 0.2) score += 15;
    else if (downPayment < propertyPrice * 0.3) score += 10;
    
    // Longer terms can mean more stability
    if (loanTermYears >= 25) score += 20;
    else if (loanTermYears >= 20) score += 15;
    else if (loanTermYears >= 15) score += 10;
    
    // Additional community impact factors
    score += 25; // Base community support score
    
    return Math.min(score, 100); // Cap at 100%
}