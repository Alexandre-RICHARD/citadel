// La valeur d'une liste qui n'en a qu'une ; null si elle est vide ou en a plusieurs
export function getOnlyValue<Value>(values: Value[]): Value | null {
	return values.length === 1 ? (values[0] ?? null) : null;
}
