import { supabase } from "../utils/sql.js";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const locationType = searchParams.get('location_type');

    let query = supabase.from('disability_services').select('*');

    if (search) {
      query = query.or(`company_name.ilike.%${search}%,email.ilike.%${search}%,service_description.ilike.%${search}%`);
    }

    if (locationType) {
      query = query.eq('location_type', locationType);
    }

    query = query.order('company_name', { ascending: true });

    const { data: services, error } = await query;

    if (error) {
      console.error('Supabase error:', error);
      return Response.json({ error: 'Failed to fetch services', details: error.message }, { status: 500 });
    }

    return Response.json({ services: services || [] });
  } catch (error) {
    console.error('Error fetching disability services:', error);
    return Response.json({ error: 'Failed to fetch services', details: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { company_name, contact_number, email, service_description, location_type, source_url } = body;

    if (!company_name) {
      return Response.json({ error: 'Company name is required' }, { status: 400 });
    }

    const { data: newService, error } = await supabase
      .from('disability_services')
      .insert([{
        company_name,
        contact_number,
        email,
        service_description,
        location_type: location_type || 'south_australia',
        source_url
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return Response.json({ error: 'Failed to create service', details: error.message }, { status: 500 });
    }

    return Response.json({ service: newService });
  } catch (error) {
    console.error('Error creating disability service:', error);
    return Response.json({ error: 'Failed to create service', details: error.message }, { status: 500 });
  }
}
