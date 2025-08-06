export async function fetchProperties({ name = '', address = '', minPrice = '', maxPrice = '' }) {
  const params = new URLSearchParams();
  if (name) params.append('name', name);
  if (address) params.append('address', address);
  if (minPrice) params.append('minPrice', minPrice);
  if (maxPrice) params.append('maxPrice', maxPrice);

  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const url = `${baseUrl}/Properties?${params.toString()}`;

  try {
    const response = await fetch(url, {
      headers: {
        'accept': '*/*',
      },
    });
    if (!response.ok) throw new Error('Error al obtener propiedades');
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}
