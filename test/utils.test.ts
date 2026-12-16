import { describe, expect, it } from "vitest";
import { formatDuration } from "../src/utils.js";

describe("formatDuration", () => {
	it.each([
		[250, "250ms"],
		[1500, "1.5s"],
		[59_949, "59.9s"],
		[60_000, "1m 0s"],
		[125_000, "2m 5s"],
	])("formats %i ms as %s", (ms, expected) => {
		expect(formatDuration(ms)).toBe(expected);
	});

	it.each([
		[59_950, "1m 0s"],
		[59_999, "1m 0s"],
		[119_500, "2m 0s"],
		[119_600, "2m 0s"],
	])("carries rounded seconds into minutes for %i ms", (ms, expected) => {
		expect(formatDuration(ms)).toBe(expected);
	});
});
