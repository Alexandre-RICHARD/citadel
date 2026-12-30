import { IconButton } from "@citadel/design-system/src/atoms/IconButton";
import { IconLink } from "@citadel/design-system/src/atoms/IconLink";
import { ColorSchemeEnum } from "@citadel/design-system/src/theme/colorScheme/colorScheme.enum";
import { ArrowLeft, Castle, Moon, Sun, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router";

import { buildReturnToHomepagePath } from "../../../../react/appNavigation/buildReturnToHomepagePath";
import { ProjectsEnum } from "../../../../react/appNavigation/projects.enum";
import { useProjectColorScheme } from "../../../../react/projectTheme/useProjectColorScheme";
import { SignInStateEnum } from "../../../auth/api/me/signInState.enum";
import { useSignInState } from "../../../auth/api/me/useSignInState";
import { AuthPathEnum } from "../../../auth/routing/authPath.enum";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { Arches } from "../Arches";
import styles from "./topBar.module.scss";

const returnToHomepagePath = buildReturnToHomepagePath(ProjectsEnum.Tunnel);

type Props = {
	// La page parente, pour le bouton retour ; absent sur le menu
	back?: { to: string; label: string } | undefined;
};

// La barre du Tunnel : retour, logo, clair ou sombre, profil, retour à la Citadel. Sans compte, ni profil ni lien vers
// le menu : un joueur y trouverait la connexion, ou « Bien essayé »
export function TopBar({ back }: Props) {
	const navigate = useNavigate();
	const { colorScheme, toggleColorScheme } = useProjectColorScheme(
		ProjectsEnum.Tunnel,
	);
	const isSignedIn = useSignInState() === SignInStateEnum.SIGNED_IN;
	const brand = (
		<>
			<Arches
				lit={4}
				size={3.4}
			/>
			<span className={styles.brandName}>Le Tunnel</span>
		</>
	);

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
				{isSignedIn ? (
					<Link
						to={TunnelPathEnum.MENU}
						className={styles.brand}
					>
						{brand}
					</Link>
				) : (
					<span className={styles.brand}>{brand}</span>
				)}
			</div>
			<div className={styles.end}>
				<IconButton
					icon={colorScheme === ColorSchemeEnum.Dark ? Moon : Sun}
					label={`Passer au thème ${colorScheme === ColorSchemeEnum.Dark ? "clair" : "sombre"}`}
					onClick={toggleColorScheme}
				/>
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
