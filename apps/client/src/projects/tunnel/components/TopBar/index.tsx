import { IconLink } from "@citadel/design-system/src/atoms/IconLink";
import { ArrowLeft, Castle, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router";

import { buildReturnToHomepagePath } from "../../../../react/appNavigation/buildReturnToHomepagePath";
import { ProjectsEnum } from "../../../../react/appNavigation/projects.enum";
import { SignInStateEnum } from "../../../auth/api/me/signInState.enum";
import { useSignInState } from "../../../auth/api/me/useSignInState";
import { AuthPathEnum } from "../../../auth/routing/authPath.enum";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { Arches } from "../Arches";
import { ColorSchemeButton } from "../ColorSchemeButton";
import styles from "./topBar.module.scss";

const returnToHomepagePath = buildReturnToHomepagePath(ProjectsEnum.Tunnel);

type Props = {
	// La page parente, pour le bouton retour ; absent sur le menu
	back?: { to: string; label: string } | undefined;
	// Actions propres à la page, avant les boutons communs
	children?: ReactNode;
};

// La barre du Tunnel : retour, logo vers le menu, clair ou sombre, profil du compte connecté, retour à la Citadel
export function TopBar({ back, children }: Props) {
	const navigate = useNavigate();
	const isSignedIn = useSignInState() === SignInStateEnum.SIGNED_IN;

	return (
		<header className={styles.topBar}>
			<div className={styles.start}>
				{back && (
					<IconLink
						icon={ArrowLeft}
						label={back.label}
						href={back.to}
						onNavigate={() => {
							void navigate(back.to);
						}}
					/>
				)}
				<Link
					to={TunnelPathEnum.MENU}
					className={styles.brand}
				>
					<Arches
						lit={4}
						size={3.4}
					/>
					<span className={styles.brandName}>Le Tunnel</span>
				</Link>
			</div>
			<div className={styles.end}>
				{children}
				<ColorSchemeButton />
				{isSignedIn && (
					<IconLink
						icon={UserRound}
						label="Mon profil"
						href={AuthPathEnum.PROFILE}
						onNavigate={() => {
							void navigate(AuthPathEnum.PROFILE);
						}}
					/>
				)}
				<IconLink
					icon={Castle}
					label="Retour à la Citadel"
					href={returnToHomepagePath}
					onNavigate={() => {
						void navigate(returnToHomepagePath);
					}}
				/>
			</div>
		</header>
	);
}
