CREATE TABLE property_admin_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL,
    owner_name TEXT NOT NULL,
    owner_email TEXT NOT NULL,
    owner_phone TEXT,
    emergency_contacts JSONB DEFAULT '[]',
    property_instructions TEXT,
    check_in_time TEXT,
    check_out_time TEXT,
    wifi_password TEXT,
    local_recommendations JSONB DEFAULT '[]',
    house_rules TEXT,
    qr_code_url TEXT,
    chatgpt_prompt TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);