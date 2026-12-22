import { Volume2 } from "lucide-react";
import { useState } from "react";

import { audioOutput } from "../../../../helper/sound/audioOutput";
import styles from "./soundButton.module.scss";

// Les navigateurs bloquent le son tant que personne n'a touché la page : un clic le débloque pour la soirée
export function SoundButton() {
	const [isEnabled, setIsEnabled] = useState(audioOutput.isEnabled());
	if (isEnabled) return null;

	return (
		<button
			type="button"
			className={styles.sound}
			onClick={() => {
				audioOutput.enable();
				setIsEnabled(true);
			}}
		>
			<Volume2
				size="1.2em"
				aria-hidden
			/>
			Activer le son
		</button>
	);
}
