import assert from "node:assert/strict";
import { test } from "node:test";
import { staggerItems } from "./scroll-reveal-stagger.js";

test("staggerItems from a list without a selector can be iterated with forEach", () => {
  const children = {
    0: { id: "a" },
    1: { id: "b" },
    2: { id: "c" },
    length: 3,
  };
  const items = staggerItems({
    getAttribute() {
      return null;
    },
    children,
  });
  const ids = [];
  items.forEach((item) => ids.push(item.id));
  assert.deepEqual(ids, ["a", "b", "c"]);
});
