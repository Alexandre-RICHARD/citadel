import { GameQrCode } from "../../../../components/GameQrCode";
import { buildPlayPath } from "../../../../routing/buildPlayPath";
import styles from "./cornerCode.module.scss";

type Props = { code: string };

// Le code et le QR code, dans un coin, sur toutes les scènes : un invité arrivé en retard rejoint à tout moment
export function CornerCode({ code }: Props) {
	return (
		<div className={styles.corner}>
			<div className={styles.qr}>
				<GameQrCode url={`${window.location.origin}${buildPlayPath(code)}`} />
			</div>
			<span className={styles.code}>{code}</span>
		</div>
	);
}
