import { useQuery } from "@tanstack/react-query";
import {
	Flag,
	Lightbulb,
	PawPrint,
	Plane,
	Shapes,
	Smile,
	User,
	Utensils,
	Volleyball,
} from "lucide-react";
import { useState } from "react";

import globalStyles from "../../globalStyles.module.scss";
import { filterEmojis } from "../../helper/emoji/filterEmojis";
import { loadEmojis } from "../../helper/emoji/loadEmojis";
import styles from "./emojiPicker.module.scss";

// Les catégories d'Unicode ; la 2 (teintes de peau, chiffres) ne se choisit pas seule
const GROUPS = [
	{ group: 0, label: "Émotions", Icon: Smile },
	{ group: 1, label: "Personnes", Icon: User },
	{ group: 3, label: "Animaux et nature", Icon: PawPrint },
	{ group: 4, label: "Nourriture", Icon: Utensils },
	{ group: 5, label: "Voyages et lieux", Icon: Plane },
	{ group: 6, label: "Activités", Icon: Volleyball },
	{ group: 7, label: "Objets", Icon: Lightbulb },
	{ group: 8, label: "Symboles", Icon: Shapes },
	{ group: 9, label: "Drapeaux", Icon: Flag },
];

type Props = { onPick: (emoji: string) => void };

// Comme le clavier d'un téléphone : une recherche, des catégories, une grille
export function EmojiPicker({ onPick }: Props) {
	const [search, setSearch] = useState("");
	const [openedGroup, setOpenedGroup] = useState(0);
	const { data: emojis = [] } = useQuery({
		queryKey: ["tunnel", "emojis"],
		queryFn: loadEmojis,
		staleTime: Infinity,
	});

	return (
		<div className={styles.emojiPicker}>
			<input
				type="search"
				className={globalStyles.input}
				aria-label="Chercher un emoji"
				placeholder="Chercher un emoji"
				value={search}
				onChange={(event) => setSearch(event.target.value)}
				// Entrée valide la recherche, pas le formulaire autour
				onKeyDown={(event) => {
					if (event.key === "Enter") event.preventDefault();
				}}
			/>
			<div className={styles.groups}>
				{GROUPS.map(({ group, label, Icon }) => (
					<button
						key={group}
						type="button"
						className={styles.group}
						aria-label={label}
						title={label}
						aria-pressed={search === "" && group === openedGroup}
						onClick={() => {
							setSearch("");
							setOpenedGroup(group);
						}}
					>
						<Icon
							size={18}
							aria-hidden
						/>
					</button>
				))}
			</div>
			<div className={styles.grid}>
				{filterEmojis(emojis, search, openedGroup).map(
					({ emoji, annotation }) => (
						<button
							key={emoji}
							type="button"
							className={styles.emoji}
							aria-label={annotation}
							title={annotation}
							onClick={() => onPick(emoji)}
						>
							{emoji}
						</button>
					),
				)}
			</div>
		</div>
	);
}
