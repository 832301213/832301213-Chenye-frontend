const BASE_PATH = '/addressbook';

async function handleResponse(response) {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP ${response.status}`);
  }
  // GET returns JSON array; others may return empty body
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return await response.json();
  }
  return null;
}

export async function fetchAddressBook() {
  const response = await fetch(`${BASE_PATH}`);
  return await handleResponse(response);
}

export async function addEntry(entry) {
  const response = await fetch(`${BASE_PATH}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: entry.name, phone: entry.phone })
  });
  return await handleResponse(response);
}

export async function updateEntry(entry) {
  const response = await fetch(`${BASE_PATH}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: entry.id, name: entry.name, phone: entry.phone })
  });
  return await handleResponse(response);
}

export async function deleteEntry(id) {
  const response = await fetch(`${BASE_PATH}/${id}`, { method: 'DELETE' });
  return await handleResponse(response);
}


