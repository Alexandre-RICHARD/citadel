import { ToastVariantEnum } from "@citadel/design-system/src/organisms/Toaster/toastVariant.enum";
import { Copy, ScrollText } from "lucide-react";

import { toastStore } from "../../../../common/toast/toastStore";
import globalStyles from "../../globalStyles.module.scss";
import { buildRecapPath } from "../../routing/buildRecapPath";
import styles from "./recapLinkActions.module.scss";

type Props = { token: string };

// Le lien permanent du récapitulatif : l'ouvrir, ou le copier pour l'envoyer aux joueurs
export function RecapLinkActions({ token }: Props) {
	const path = buildRecapPath(token);
	return (
		<div className={styles.actions}>
			<a
				className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
				href={path}
				target="_blank"
				rel="noreferrer"
			>
				<ScrollText
					size={18}
					aria-hidden
				/>
				Ouvrir le récapitulatif
			</a>
			<button
				type="button"
				className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
				onClick={() => {
					void navigator.clipboard
						.writeText(new URL(path, window.location.origin).href)
						.then(() =>
							toastStore.push({
								variant: ToastVariantEnum.SUCCESS,
								message: "Lien du récapitulatif copié",
							}),
						);
				}}
			>
				<Copy
					size={18}
					aria-hidden
				/>
				Copier le lien du récapitulatif
			</button>
		</div>
	);
}
