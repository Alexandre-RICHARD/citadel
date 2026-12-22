import { encode } from "uqr";

import { buildQrCodePath } from "../../../auth/helper/qr/buildQrCodePath";
import styles from "./gameQrCode.module.scss";

// La marge blanche autour du code, en modules : les lecteurs en ont besoin pour le repérer
const QUIET_ZONE = 2;

type Props = { url: string };

// Le QR code qui ouvre l'écran joueurs d'une partie
export function GameQrCode({ url }: Props) {
	const { data, size } = encode(url, { ecc: "M", border: 0 });
	const fullSize = size + QUIET_ZONE * 2;

	return (
		<svg
			className={styles.qrCode}
			viewBox={`0 0 ${fullSize} ${fullSize}`}
			role="img"
			aria-label="QR code de la partie"
			shapeRendering="crispEdges"
		>
			<rect
				width={fullSize}
				height={fullSize}
				fill="#fff"
			/>
			<path
				transform={`translate(${QUIET_ZONE} ${QUIET_ZONE})`}
				d={buildQrCodePath(data)}
				fill="#000"
			/>
		</svg>
	);
}
