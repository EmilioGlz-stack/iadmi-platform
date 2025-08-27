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
        const { propertyId, hostData, propertyData } = await req.json();

        if (!propertyId || !hostData || !propertyData) {
            throw new Error('Property ID, host data, and property data are required');
        }

        // Create ChatGPT prompt with all property information
        const chatGptPrompt = `You are an AI assistant for ${hostData.hostName}'s property: "${propertyData.name}" located at ${propertyData.address}.

Property Information:
- Check-in: ${hostData.checkInInstructions || 'Please contact host'}
- Check-out: ${hostData.checkOutInstructions || 'Please contact host'}
- WiFi Password: ${hostData.wifiPassword || 'Ask host for password'}
- House Rules: ${hostData.houseRules || 'Please respect the property'}

Emergency Contacts:
${hostData.emergencyContacts?.map(contact => `- ${contact.name}: ${contact.phone}`).join('\n') || '- Host: ' + hostData.hostPhone}

Local Recommendations:
${hostData.localRecommendations?.map(rec => `- ${rec.category}: ${rec.recommendation}`).join('\n') || 'Ask me for local recommendations!'}

Please help guests with:
1. Property instructions and amenities
2. Local recommendations for dining, attractions, and transportation
3. Emergency information and contacts
4. General questions about the area

Always be helpful, friendly, and provide accurate information about the property and local area.`;

        // Generate QR code URL that opens ChatGPT with the pre-loaded prompt
        const encodedPrompt = encodeURIComponent(chatGptPrompt);
        const chatGptUrl = `https://chat.openai.com/?q=${encodedPrompt}`;
        
        // Create QR code using a simple QR service
        const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(chatGptUrl)}`;

        // Get Supabase credentials
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Update the property admin data with QR code and ChatGPT prompt
        const updateResponse = await fetch(`${supabaseUrl}/rest/v1/property_admin_data`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify({
                qr_code_url: qrCodeUrl,
                chatgpt_prompt: chatGptPrompt
            })
        });

        if (!updateResponse.ok) {
            const errorText = await updateResponse.text();
            console.error('Failed to update property admin data:', errorText);
        }

        return new Response(JSON.stringify({
            data: {
                qrCodeUrl: qrCodeUrl,
                chatGptUrl: chatGptUrl,
                chatGptPrompt: chatGptPrompt
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('QR generation error:', error);

        const errorResponse = {
            error: {
                code: 'QR_GENERATION_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});