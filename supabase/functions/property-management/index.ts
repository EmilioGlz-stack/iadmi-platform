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
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Get user from auth header
        const authHeader = req.headers.get('authorization');
        if (!authHeader) {
            throw new Error('No authorization header');
        }

        const token = authHeader.replace('Bearer ', '');
        const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'apikey': serviceRoleKey
            }
        });

        if (!userResponse.ok) {
            throw new Error('Invalid authentication token');
        }

        const userData = await userResponse.json();
        const userId = userData.id;

        if (req.method === 'GET') {
            // Get user's properties and their admin data
            const propertiesResponse = await fetch(`${supabaseUrl}/rest/v1/properties?owner_id=eq.${userId}&select=*`, {
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey
                }
            });

            if (!propertiesResponse.ok) {
                throw new Error('Failed to fetch properties');
            }

            const properties = await propertiesResponse.json();

            // Get admin data for each property
            const propertiesWithAdminData = await Promise.all(
                properties.map(async (property: any) => {
                    const adminResponse = await fetch(`${supabaseUrl}/rest/v1/property_admin_data?property_id=eq.${property.id}`, {
                        headers: {
                            'Authorization': `Bearer ${serviceRoleKey}`,
                            'apikey': serviceRoleKey
                        }
                    });

                    let adminData = null;
                    if (adminResponse.ok) {
                        const adminResult = await adminResponse.json();
                        adminData = adminResult.length > 0 ? adminResult[0] : null;
                    }

                    return {
                        ...property,
                        admin_data: adminData
                    };
                })
            );

            return new Response(JSON.stringify({
                data: propertiesWithAdminData
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        if (req.method === 'POST') {
            const { propertyData, adminData } = await req.json();

            if (!propertyData || !adminData) {
                throw new Error('Property data and admin data are required');
            }

            // Create property
            const propertyResponse = await fetch(`${supabaseUrl}/rest/v1/properties`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify({
                    ...propertyData,
                    owner_id: userId
                })
            });

            if (!propertyResponse.ok) {
                const errorText = await propertyResponse.text();
                throw new Error(`Failed to create property: ${errorText}`);
            }

            const property = await propertyResponse.json();
            const propertyId = property[0].id;

            // Create admin data
            const adminResponse = await fetch(`${supabaseUrl}/rest/v1/property_admin_data`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify({
                    ...adminData,
                    property_id: propertyId
                })
            });

            if (!adminResponse.ok) {
                const errorText = await adminResponse.text();
                throw new Error(`Failed to create admin data: ${errorText}`);
            }

            const adminResult = await adminResponse.json();

            return new Response(JSON.stringify({
                data: {
                    property: property[0],
                    admin_data: adminResult[0]
                }
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        if (req.method === 'PATCH') {
            const { propertyId, propertyData, adminData } = await req.json();

            if (!propertyId) {
                throw new Error('Property ID is required');
            }

            // Update property if data provided
            if (propertyData) {
                const propertyResponse = await fetch(`${supabaseUrl}/rest/v1/properties?id=eq.${propertyId}&owner_id=eq.${userId}`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(propertyData)
                });

                if (!propertyResponse.ok) {
                    const errorText = await propertyResponse.text();
                    throw new Error(`Failed to update property: ${errorText}`);
                }
            }

            // Update admin data if provided
            if (adminData) {
                const adminResponse = await fetch(`${supabaseUrl}/rest/v1/property_admin_data?property_id=eq.${propertyId}`, {
                    method: 'PATCH',
                    headers: {
                        'Authorization': `Bearer ${serviceRoleKey}`,
                        'apikey': serviceRoleKey,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(adminData)
                });

                if (!adminResponse.ok) {
                    const errorText = await adminResponse.text();
                    throw new Error(`Failed to update admin data: ${errorText}`);
                }
            }

            return new Response(JSON.stringify({
                data: { success: true, message: 'Property updated successfully' }
            }), {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
        }

        throw new Error('Method not allowed');

    } catch (error) {
        console.error('Property management error:', error);

        const errorResponse = {
            error: {
                code: 'PROPERTY_MANAGEMENT_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});