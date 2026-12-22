// Une copie de la liste où l'élément d'index from passe à l'index to (pour l'ordre des thèmes et des équipes)
export function moveItem<Item>(
	items: readonly Item[],
	from: number,
	to: number,
): Item[] {
	const moved = [...items];
	const [item] = moved.splice(from, 1);
	if (item === undefined || to < 0 || to > items.length - 1) return [...items];
	moved.splice(to, 0, item);
	return moved;
}
