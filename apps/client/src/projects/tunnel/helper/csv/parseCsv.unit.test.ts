import { describe, expect, it } from "vitest";

import { formatCsv } from "./formatCsv";
import { parseCsv } from "./parseCsv";

describe("parseCsv.ts", () => {
	describe("Reading cells", () => {
		it("SHOULD split rows and cells WHEN the text uses semicolons and CRLF", () => {
			expect(parseCsv("\uFEFFa;b\r\nc;d\r\n")).toEqual([
				["a", "b"],
				["c", "d"],
			]);
		});

		it("SHOULD keep separators, line breaks and doubled quotes WHEN a cell is quoted", () => {
			expect(parseCsv('"a;1";"deux\nlignes";"il dit ""oui"""')).toEqual([
				["a;1", "deux\nlignes", 'il dit "oui"'],
			]);
		});

		it("SHOULD skip empty lines WHEN the file has some", () => {
			expect(parseCsv("a;b\n\n;\nc;d")).toEqual([
				["a", "b"],
				["c", "d"],
			]);
		});

		it("SHOULD read back the same cells WHEN the text was written by formatCsv", () => {
			// Arrange
			const rows = [
				["theme_id", "statement"],
				["12", 'Un "point-virgule" ; et\nun retour'],
			];

			// Act
			const read = parseCsv(formatCsv(rows));

			// Assert
			expect(read).toEqual(rows);
		});
	});
});
