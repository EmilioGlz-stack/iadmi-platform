CREATE TABLE space_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    property_id UUID NOT NULL,
    space_type_id UUID NOT NULL,
    booking_date DATE NOT NULL,
    person_count INTEGER NOT NULL,
    selected_equipment JSONB DEFAULT '[]',
    total_cost DECIMAL(10,2) NOT NULL,
    status TEXT DEFAULT 'pending',
    special_requests TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);