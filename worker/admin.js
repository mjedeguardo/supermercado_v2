const form = document.getElementById('catalog-form');
const zone = document.getElementById('admin-zone');
const items = document.getElementById('admin-items');
const nameField = document.getElementById('admin-name');
const price = document.getElementById('admin-price');
const discount = document.getElementById('admin-discount');
const status = document.getElementById('admin-status');
let catalog = {};

function showZone() {
  const value = catalog[zone.value] ?? defaults.find(entry=>String(entry.id)===zone.value);
  items.value = value.items.join('\n');
  [nameField.value,price.value,discount.value] = value.offer;
}

async function load() {
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw Error();
    catalog = await response.json();
    defaults.forEach(entry=>zone.add(new Option(entry.name,entry.id)));
    showZone();
    for (const field of form.elements) field.disabled=false;
    status.textContent='';
  } catch {
    status.textContent='No se pudo cargar el catálogo. Recarga la página para reintentar.';
  }
}

zone.onchange=()=>{
  showZone();
  status.textContent='';
};
form.onsubmit=async event=>{
  event.preventDefault();
  const id=zone.value;
  const data={
    items:items.value.split('\n').map(value=>value.trim()).filter(Boolean),
    offer:[nameField.value.trim(),price.value.trim(),discount.value.trim()]
  };
  for (const field of form.elements) field.disabled=true;
  status.textContent='Guardando…';
  try {
    const response=await fetch('/api/catalog/'+id,{
      method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
    });
    const result=await response.json();
    if (!response.ok) throw Error(result.error);
    catalog[id]=data;
    status.textContent='Cambios guardados.';
  } catch (error) {
    status.textContent=error.message || 'No se pudo guardar.';
  } finally {
    for (const field of form.elements) field.disabled=false;
  }
};
load();
