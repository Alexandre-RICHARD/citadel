import { AuthPathEnum } from "./authPath.enum";

// L'inscription, qui ramène ensuite à `redirect`, comme buildLoginPath
export function buildRegisterPath(redirect: string): string {
	return `${AuthPathEnum.REGISTER}?redirect=${encodeURIComponent(redirect)}`;
}
