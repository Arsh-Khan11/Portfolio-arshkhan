import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const projects = [
  {
    id: 1,
    title: 'Drip It Out',
    subtitle: 'Fashion-Tech Web Application',
    description: 'A premium tailor booking + fashion design web application featuring booking system, fashion catalog with customization, Firebase Firestore backend, Razorpay payment integration, and a minimal premium UI/UX.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Razorpay'],
    features: ['Booking System', 'Fashion Catalog', 'Admin Dashboard', 'Payment Integration'],
    categories: ['e-commerce', 'booking', 'fashion', 'payment-integration', 'firebase'],
  },
  {
    id: 2,
    title: 'Real Estate Portal',
    subtitle: 'Multi-listing Property System',
    description: 'Comprehensive property portal with multi-listing system, search filters, Google Maps integration, nearby amenities display, trending property section, and builder pages.',
    tags: ['HTML', 'CSS', 'JavaScript', 'API Integration'],
    features: ['Property Listings', 'Map Integration', 'Search Filters', 'Builder Pages'],
    categories: ['real-estate', 'maps', 'search', 'listings', 'api-integration'],
  },
  {
    id: 3,
    title: 'Tailor Booking System',
    subtitle: 'Mini Booking Application',
    description: 'Streamlined booking system with date/time selection, WhatsApp inquiry integration, simple admin listing, and custom UI design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    features: ['Date Booking', 'WhatsApp Integration', 'Admin Panel'],
    categories: ['booking', 'messaging', 'admin', 'minimal'],
  },
  {
    id: 4,
    title: 'UI/UX Portfolio Concepts',
    subtitle: 'Design Showcase',
    description: 'Collection of UI/UX design concepts including fashion app redesigns, minimal web dashboards, real estate listing cards, and e-commerce layouts.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    features: ['App Redesigns', 'Dashboard Designs', 'E-commerce Layouts'],
    categories: ['design', 'ui-ux', 'figma', 'prototyping', 'dashboards'],
  },
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { interests } = await req.json();
    
    if (!interests || interests.length === 0) {
      return new Response(JSON.stringify({ 
        recommendations: projects.slice(0, 2),
        reasoning: "Here are some featured projects to get you started!"
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    const prompt = `You are a project recommendation assistant. Based on the visitor's interests, recommend the most relevant projects.

Visitor interests: ${interests.join(', ')}

Available projects:
${projects.map(p => `- ${p.title}: ${p.description} (Categories: ${p.categories.join(', ')})`).join('\n')}

Analyze the visitor's interests and return recommendations. Consider semantic matching - for example, if someone is interested in "online stores" that matches "e-commerce", or "property" matches "real-estate".`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: 'You are a helpful project recommendation assistant. Always respond with valid JSON.' },
          { role: 'user', content: prompt }
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "recommend_projects",
              description: "Return project recommendations based on visitor interests",
              parameters: {
                type: "object",
                properties: {
                  recommended_ids: {
                    type: "array",
                    items: { type: "number" },
                    description: "Array of project IDs (1-4) ordered by relevance"
                  },
                  reasoning: {
                    type: "string",
                    description: "Brief explanation of why these projects match the visitor's interests (1-2 sentences)"
                  }
                },
                required: ["recommended_ids", "reasoning"],
                additionalProperties: false
              }
            }
          }
        ],
        tool_choice: { type: "function", function: { name: "recommend_projects" } }
      }),
    });

    if (!response.ok) {
      console.error('AI gateway error:', response.status);
      // Fallback to simple keyword matching
      const matchedProjects = projects.filter(p => 
        interests.some((interest: string) => 
          p.categories.some(cat => cat.includes(interest.toLowerCase())) ||
          p.description.toLowerCase().includes(interest.toLowerCase())
        )
      );
      return new Response(JSON.stringify({ 
        recommendations: matchedProjects.length > 0 ? matchedProjects : projects.slice(0, 2),
        reasoning: "Based on your interests, here are some relevant projects!"
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    console.log('AI response:', JSON.stringify(data));

    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    if (toolCall?.function?.arguments) {
      const args = JSON.parse(toolCall.function.arguments);
      const recommendedProjects = args.recommended_ids
        .map((id: number) => projects.find(p => p.id === id))
        .filter(Boolean);

      return new Response(JSON.stringify({ 
        recommendations: recommendedProjects,
        reasoning: args.reasoning
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Fallback
    return new Response(JSON.stringify({ 
      recommendations: projects.slice(0, 2),
      reasoning: "Here are some featured projects you might find interesting!"
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in recommend-projects:', error);
    return new Response(JSON.stringify({ 
      error: error instanceof Error ? error.message : 'Unknown error',
      recommendations: projects.slice(0, 2),
      reasoning: "Here are some featured projects!"
    }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
