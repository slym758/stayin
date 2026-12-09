import { expect, it } from "vitest";
import { convertCase } from "./convert";

it("respects Turkish casing", () => {
  expect(convertCase("istanbul ılık", "upper", "tr")).toBe("İSTANBUL ILIK");
  expect(convertCase("İZMİR", "lower", "tr")).toBe("izmir");
});

it("builds identifiers", () => {
  expect(convertCase("Hello big World", "camel", "en")).toBe("helloBigWorld");
  expect(convertCase("Hello big World", "snake", "en")).toBe("hello_big_world");
  expect(convertCase("Hello big World", "kebab", "en")).toBe("hello-big-world");
});

it("capitalises titles and sentences", () => {
  expect(convertCase("the quick fox", "title", "en")).toBe("The Quick Fox");
  expect(convertCase("HELLO. how are YOU?", "sentence", "en")).toBe("Hello. How are you?");
});
