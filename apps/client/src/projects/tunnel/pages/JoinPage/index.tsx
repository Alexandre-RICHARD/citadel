import { gameCodeRules } from "@citadel/specs/src/projects/tunnel/helper/gameCode/gameCodeRules.ts";
import { isGameCode } from "@citadel/specs/src/projects/tunnel/helper/gameCode/isGameCode.ts";
import { useState } from "react";
import { useNavigate } from "react-router";

import { SignInStateEnum } from "../../../auth/api/me/signInState.enum";
import { useSignInState } from "../../../auth/api/me/useSignInState";
import { Arches } from "../../components/Arches";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { normalizeGameCode } from "../../helper/gameCode/normalizeGameCode";
import { buildPlayPath } from "../../routing/buildPlayPath";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import styles from "./joinPage.module.scss";

// Rejoindre l'écran joueurs d'une partie avec son code : aucun compte, aucun pseudo
export function JoinPage() {
	const navigate = useNavigate();
	const [code, setCode] = useState("");
	const normalized = normalizeGameCode(code);
	const canJoin = isGameCode(normalized);
	const back =
		useSignInState() === SignInStateEnum.SIGNED_IN
			? { to: TunnelPathEnum.MENU, label: "Menu du Tunnel" }
			: undefined;

	return (
		<div className={globalStyles.screenWithBar}>
			<TopBar back={back} />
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
						if (canJoin) void navigate(buildPlayPath(normalized));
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
					<p className={globalStyles.hint}>
						{gameCodeRules.length} caractères, sans 0, O, 1, I ni L.
					</p>
					<button
						type="submit"
						className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
						disabled={!canJoin}
					>
						Rejoindre
					</button>
				</form>
			</main>
		</div>
	);
}
