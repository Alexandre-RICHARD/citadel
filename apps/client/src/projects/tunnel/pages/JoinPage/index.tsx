import { useState } from "react";
import { useNavigate } from "react-router";

import { Arches } from "../../components/Arches";
import globalStyles from "../../globalStyles.module.scss";
import { buildPlayPath } from "../../routing/buildPlayPath";
import styles from "./joinPage.module.scss";

// Les espaces et tirets d'un code recopié à la main ne comptent pas ; les minuscules non plus
function normalizeCode(raw: string): string {
	return raw.replace(/[\s-]/g, "").toUpperCase();
}

// Rejoindre l'écran joueurs d'une partie avec son code : aucun compte, aucun pseudo
export function JoinPage() {
	const navigate = useNavigate();
	const [code, setCode] = useState("");
	const normalized = normalizeCode(code);

	return (
		<main className={styles.join}>
			<Arches
				lit={4}
				size={9}
			/>
			<h1 className={styles.title}>Rejoindre une partie</h1>
			<form
				className={styles.form}
				onSubmit={(event) => {
					event.preventDefault();
					if (normalized !== "") void navigate(buildPlayPath(normalized));
				}}
			>
				<label className={globalStyles.field}>
					Code de la partie
					<input
						className={`${globalStyles.input} ${styles.code}`}
						value={code}
						maxLength={12}
						autoComplete="off"
						autoCapitalize="characters"
						spellCheck={false}
						placeholder="ABCD2345"
						onChange={(event) => setCode(event.target.value)}
					/>
				</label>
				<button
					type="submit"
					className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
					disabled={normalized === ""}
				>
					Rejoindre
				</button>
			</form>
		</main>
	);
}
