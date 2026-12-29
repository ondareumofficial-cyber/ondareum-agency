import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Footer } from "../components/sections/Footer";

const PHONE_MARKERS = ["01049343828", "010-4934-3828", "4934", "3828", "tel:"];

describe("footer initial HTML", () => {
  it("shows the owner and email without printing phone digits", () => {
    const html = renderToStaticMarkup(createElement(Footer));

    assert.match(html, /대표 강에버/);
    assert.match(html, /ongyeot\.official@gmail\.com/);
    assert.match(html, /mailto:ongyeot\.official@gmail\.com/);
    assert.match(html, /전화 문의/);

    for (const marker of PHONE_MARKERS) {
      assert.equal(
        html.includes(marker),
        false,
        `initial footer HTML must not include ${marker}`,
      );
    }
  });
});
