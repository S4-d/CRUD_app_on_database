const BASE = "/api/treats";

async function handle(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Request failed");
    err.errors = data.errors || [data.message || "Request failed"];
    throw err;
  }
  return data;
}

const jsonOptions = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const getTreats = () => fetch(BASE).then(handle);
export const createTreat = (treat) => fetch(BASE, jsonOptions("POST", treat)).then(handle);
export const updateTreat = (id, treat) => fetch(`${BASE}/${id}`, jsonOptions("PUT", treat)).then(handle);
export const deleteTreat = (id) => fetch(`${BASE}/${id}`, { method: "DELETE" }).then(handle);
