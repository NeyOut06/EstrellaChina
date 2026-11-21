import assert from "node:assert/strict";
import test from "node:test";
import { getLegalRoute, legalMetadata, legalPaths } from "../src/data/legalRoutes.ts";
import { parseClaimsBookUrl } from "../src/lib/claims.ts";

test("las rutas legales reconocen enlaces directos, barra final y hashes heredados", () => {
  for (const [route, path] of Object.entries(legalPaths)) {
    assert.equal(getLegalRoute(path), route);
    assert.equal(getLegalRoute(path + "/"), route);
  }
  assert.equal(getLegalRoute("/", "#privacidad"), "privacy");
  assert.equal(getLegalRoute("/", "#terminos"), "terms");
  assert.equal(getLegalRoute("/"), null);
  assert.equal(getLegalRoute("/", "#carta"), null);
  assert.equal(getLegalRoute("/desconocida", "#privacidad"), null);
  assert.equal(new Set(Object.values(legalMetadata).map(({ title }) => title)).size, 5);
});

test("el destino del Libro requiere HTTPS y no acepta credenciales ni rutas relativas", () => {
  assert.equal(parseClaimsBookUrl("https://book.example/form"), "https://book.example/form");
  for (const value of [undefined, "", " ", "/form", "http://book.example/", "https://user@book.example/", "javascript:alert(1)"]) {
    assert.equal(parseClaimsBookUrl(value), undefined);
  }
});
