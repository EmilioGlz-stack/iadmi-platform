CREATE TABLE space_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    icon TEXT,
    capacity_range TEXT NOT NULL,
    base_price DECIMAL(10,2) NOT NULL,
    description TEXT,
    equipment_list JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);