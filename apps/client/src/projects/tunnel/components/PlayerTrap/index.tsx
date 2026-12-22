import { Outlet } from "react-router";

import { SignInStateEnum } from "../../../auth/api/me/signInState.enum";
import { useSignInState } from "../../../auth/api/me/useSignInState";
import { joinedCode } from "../../helper/device/joinedCode";
import { TriedPage } from "../../pages/TriedPage";

/**
 * Le piège des pages du présentateur : un appareil sans compte qui a déjà ouvert une partie en tant que joueur voit
 * « Bien essayé » au lieu de la connexion. Les autres visiteurs passent, et la garde du projet les envoie se connecter
 */
export function PlayerTrap() {
	const signInState = useSignInState();
	const code = joinedCode.read();
	if (signInState === SignInStateEnum.SIGNED_OUT && code !== null)
		return <TriedPage code={code} />;
	return <Outlet />;
}
