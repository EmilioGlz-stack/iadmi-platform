CREATE TABLE mortgage_calculations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    property_id UUID,
    property_price DECIMAL(12,2) NOT NULL,
    down_payment DECIMAL(12,2) NOT NULL,
    loan_amount DECIMAL(12,2) NOT NULL,
    interest_rate DECIMAL(5,4) NOT NULL,
    loan_term_years INTEGER NOT NULL,
    monthly_payment DECIMAL(10,2) NOT NULL,
    total_interest DECIMAL(12,2),
    roi_percentage DECIMAL(5,2),
    calculation_data JSONB DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);