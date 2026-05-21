const $ = (id) => document.getElementById(id);

const API_BASE = '/api';

function authHeaders() {
  const token = $('token').value.trim();
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

function setStatus(msg, isError = false) {
  const el = $('status');
  el.style.color = isError ? '#ffb3b3' : 'var(--muted)';
  el.textContent = msg;
}

async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      ...authHeaders(),
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }

  if (!res.ok) {
    throw new Error(typeof data === 'string' ? data : (data?.message || `HTTP ${res.status}`));
  }
  return data;
}

function toRow(p) {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${p.id ?? ''}</td>
    <td>${p.name ?? ''}</td>
    <td>${p.price ?? ''}</td>
    <td>${p.category ?? ''}</td>
    <td>${p.quantity ?? ''}</td>
  `;
  tr.addEventListener('click', () => {
    $('editId').value = p.id;
    $('deleteId').value = p.id;
    $('name').value = p.name ?? '';
    $('price').value = p.price ?? '';
    $('category').value = p.category ?? '';
    $('quantity').value = p.quantity ?? '';
    $('description').value = p.description ?? '';
  });
  return tr;
}

async function loadProducts() {
  try {
    setStatus('Loading products...');
    const data = await api('/products', { method: 'GET' });
    const rows = data?.data || [];
    const tbody = $('tbody');
    tbody.innerHTML = '';
    rows.forEach((p) => tbody.appendChild(toRow(p)));
    setStatus(`Loaded ${rows.length} products.`);
  } catch (e) {
    setStatus(e.message, true);
  }
}

function formValue() {
  return {
    name: $('name').value.trim(),
    description: $('description').value.trim(),
    price: Number($('price').value),
    category: $('category').value.trim(),
    quantity: Number($('quantity').value),
  };
}

async function createProduct() {
  try {
    const body = formValue();
    setStatus('Creating product...');
    const data = await api('/products', { method: 'POST', body });
    setStatus(data?.message || 'Product created.');
    await loadProducts();
  } catch (e) {
    setStatus(e.message, true);
  }
}

async function updateProduct() {
  try {
    const id = $('editId').value;
    if (!id) return setStatus('Enter an id to update.', true);
    const body = formValue();
    // API allows partial updates, but this UI sends full fields (fine)
    setStatus('Updating product...');
    const data = await api(`/products/${id}`, { method: 'PUT', body });
    setStatus(data?.message || 'Product updated.');
    await loadProducts();
  } catch (e) {
    setStatus(e.message, true);
  }
}

async function deleteProduct() {
  try {
    const id = $('deleteId').value;
    if (!id) return setStatus('Enter an id to delete.', true);
    setStatus('Deleting product...');
    const data = await api(`/products/${id}`, { method: 'DELETE' });
    setStatus(data?.message || 'Product deleted.');
    await loadProducts();
  } catch (e) {
    setStatus(e.message, true);
  }
}

$('btnLoad').addEventListener('click', loadProducts);
$('btnCreate').addEventListener('click', createProduct);
$('btnUpdate').addEventListener('click', updateProduct);
$('btnDelete').addEventListener('click', deleteProduct);

// Optional: try to load on start if token exists
window.addEventListener('load', () => {
  if ($('token').value.trim()) loadProducts();
});

