import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const estacao = searchParams.get('estacao');
  
  try {
    const res = await fetch(
      `https://apitempo.inmet.gov.br/estacao/dados/${estacao}`,
      { headers: { 'Authorization': process.env.INMET_TOKEN || '' } }
    );
    
    if (!res.ok) throw new Error('Falha no INMET');
    const data = await res.json();
    return NextResponse.json(data);

  } catch (error) {
    const coordenadas = {
      'A701': { lat: -2.7500, lon: -42.8167 }, // Barrerinhas
      'A201': { lat: -4.57, lon: -45.13 }, // Lago da Pedra
      'A301': { lat: -2.52105, lon: -45.0829 }  // Pinheiro
    };

    const local = coordenadas[estacao] || coordenadas['A701'];

    // Fallback gratuito usando Open-Meteo dinâmico
    const fallbackRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${local.lat}&longitude=${local.lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m`
    );
    
    const fallbackData = await fallbackRes.json();
    return NextResponse.json(fallbackData);
  }
}