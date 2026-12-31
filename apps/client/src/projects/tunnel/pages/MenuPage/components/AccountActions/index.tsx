import { IconButton } from "@citadel/design-system/src/atoms/IconButton";
import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { LogIn, LogOut } from "lucide-react";
import { Link } from "react-router";

import { SignInStateEnum } from "../../../../../auth/api/me/signInState.enum";
import { useSignInState } from "../../../../../auth/api/me/useSignInState";
import { useLogoutWithWarning } from "../../../../../auth/hooks/useLogoutWithWarning";
import { buildLoginPath } from "../../../../../auth/routing/buildLoginPath";
import globalStyles from "../../../../globalStyles.module.scss";
import { TunnelPathEnum } from "../../../../routing/tunnelPath.enum";
import styles from "./accountActions.module.scss";

// Se connecter, avec retour au menu, ou se déconnecter sur place. Rien si la connexion est inconnue
export function AccountActions() {
	const signInState = useSignInState();
	const { requestLogout, isWarning, confirmLogout, cancelLogout, isPending } =
		useLogoutWithWarning();

	if (signInState === SignInStateEnum.SIGNED_OUT)
		return (
			<Link
				to={buildLoginPath(TunnelPathEnum.MENU)}
				className={`${globalStyles.button} ${globalStyles.buttonGhost} ${styles.login}`}
				// Sur téléphone, seule l'icône reste : le nom du lien ne change pas
				aria-label="Se connecter"
			>
				<LogIn
					size={18}
					aria-hidden
				/>
				<span className={styles.label}>Se connecter</span>
			</Link>
		);
	if (signInState !== SignInStateEnum.SIGNED_IN) return null;

	return (
		<>
			<IconButton
				icon={LogOut}
				label="Se déconnecter"
				onClick={requestLogout}
				disabled={isPending}
			/>
			<ConfirmDialog
				open={isWarning}
				title="Se déconnecter maintenant ?"
				description="Des modifications sont encore en cours d’envoi. Si l’une échoue, rien ne le signalera."
				confirmLabel="Se déconnecter"
				onConfirm={confirmLogout}
				onCancel={cancelLogout}
			/>
		</>
	);
}
