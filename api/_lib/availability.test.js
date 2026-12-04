const test = require("node:test");
const assert = require("node:assert/strict");
const { fetchUnavailable, groupOf } = require("./availability");

test("disponibilidad: lee la lista del panel y descarta claves raras", async () => {
  const list = await fetchUnavailable({ ADMIN_API_URL: "https://panel.test/" }, async (url) => {
    assert.equal(url, "https://panel.test/api/store/availability");
    return { ok: true, json: async () => ({ unavailable: ["natural", "geisha", "<script>"] }) };
  });
  assert.deepEqual(list, ["natural", "geisha"]);
});

test("disponibilidad: sin panel o con error devuelve null (la tienda vende normal)", async () => {
  assert.equal(await fetchUnavailable({}, async () => assert.fail()), null);
  assert.equal(await fetchUnavailable({ ADMIN_API_URL: "https://p" }, async () => ({ ok: false })), null);
  assert.equal(await fetchUnavailable({ ADMIN_API_URL: "https://p" }, async () => { throw new Error("x"); }), null);
});

test("disponibilidad: grupo del sku", () => {
  assert.equal(groupOf("natural:454"), "natural");
  assert.equal(groupOf("caja-drips:x20"), "caja-drips");
});
