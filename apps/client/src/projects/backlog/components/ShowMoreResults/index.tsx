import { ChevronDown } from "lucide-react";

import styles from "../../backlog.module.scss";
import { Button } from "../Button";

type Props = {
	isLoading: boolean;
	onClick: () => void;
};

/** Bas de la liste des résultats d'une recherche : lit la page suivante, qui s'ajoute à la suite */
export function ShowMoreResults({ isLoading, onClick }: Props) {
	return (
		<div
			role="presentation"
			className={styles.showMoreResults}
			// Le curseur reste dans le champ pendant le clic
			onMouseDown={(event) => event.preventDefault()}
		>
			<Button
				variant="ghost"
				size="sm"
				icon={ChevronDown}
				isLoading={isLoading}
				disabled={isLoading}
				onClick={onClick}
			>
				Voir plus de résultats
			</Button>
		</div>
	);
}
