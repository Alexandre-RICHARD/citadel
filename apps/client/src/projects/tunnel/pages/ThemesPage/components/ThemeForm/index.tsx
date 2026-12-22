import { RequiredMark } from "@citadel/design-system/src/atoms/RequiredMark";
import { createThemeBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/themes/createTheme/createThemeBodySchema";
import { useEffect, useId, useRef, useState } from "react";
import type { z } from "zod";

import { checkInput } from "../../../../../../common/validation/checkInput";
import { tunnelFieldLabels } from "../../../../api/tunnelFieldLabels";
import { ColorPicker } from "../../../../components/ColorPicker";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { useFormShortcuts } from "../../../../hooks/useFormShortcuts";
import styles from "./themeForm.module.scss";
import type { ThemeFormValues } from "./themeFormValues.type";

type Props = {
	initialValues: ThemeFormValues;
	submitLabel: string;
	isPending: boolean;
	onSubmit: (body: z.output<typeof createThemeBodySchema>) => void;
	onCancel: () => void;
};

// Nom, emoji et couleur d'un thème, à sa création comme à sa modification. Échap ferme le formulaire
export function ThemeForm({
	initialValues,
	submitLabel,
	isPending,
	onSubmit,
	onCancel,
}: Props) {
	const nameId = useId();
	const iconId = useId();
	const nameRef = useRef<HTMLInputElement>(null);
	const [values, setValues] = useState(initialValues);
	const check = checkInput(createThemeBodySchema, values, tunnelFieldLabels);
	const nameCheck = checkInput(
		createThemeBodySchema.pick({ name: true }),
		values,
		tunnelFieldLabels,
	);
	const iconCheck = checkInput(
		createThemeBodySchema.pick({ icon: true }),
		values,
		tunnelFieldLabels,
	);

	useEffect(() => nameRef.current?.focus(), []);

	function submit(): void {
		if (check.isValid && !isPending) onSubmit(check.data);
	}

	useFormShortcuts({ onEscape: onCancel, onSubmit: submit });

	return (
		<form
			className={styles.themeForm}
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			<div className={styles.preview}>
				<ThemeTile
					icon={iconCheck.isValid ? iconCheck.data.icon : ""}
					color={values.color}
					size={6.4}
				/>
			</div>
			<div className={styles.fields}>
				<div className={styles.row}>
					<div className={`${globalStyles.field} ${styles.nameField}`}>
						<label htmlFor={nameId}>
							Nom
							<RequiredMark />
						</label>
						<input
							ref={nameRef}
							id={nameId}
							className={globalStyles.input}
							value={values.name}
							onChange={(event) =>
								setValues({ ...values, name: event.target.value })
							}
							aria-invalid={!nameCheck.isValid && values.name.trim() !== ""}
							aria-describedby={`${nameId}-error`}
							required
						/>
						{!nameCheck.isValid && values.name.trim() !== "" && (
							<p
								id={`${nameId}-error`}
								className={globalStyles.inputError}
							>
								{nameCheck.message}
							</p>
						)}
					</div>
					<div className={`${globalStyles.field} ${styles.iconField}`}>
						<label htmlFor={iconId}>
							Emoji
							<RequiredMark />
						</label>
						<input
							id={iconId}
							className={`${globalStyles.input} ${styles.iconInput}`}
							value={values.icon}
							onChange={(event) =>
								setValues({ ...values, icon: event.target.value })
							}
							aria-invalid={!iconCheck.isValid && values.icon.trim() !== ""}
							aria-describedby={`${iconId}-hint`}
							required
						/>
					</div>
				</div>
				{!iconCheck.isValid && values.icon.trim() !== "" ? (
					<p
						id={`${iconId}-hint`}
						className={globalStyles.inputError}
					>
						Un seul emoji, sans texte autour.
					</p>
				) : (
					<p
						id={`${iconId}-hint`}
						className={globalStyles.hint}
					>
						Un seul emoji. Sous Windows, Win + point ouvre le clavier d’emojis ;
						sur Mac, Ctrl + Cmd + Espace.
					</p>
				)}
				<ColorPicker
					label="Couleur"
					value={values.color}
					onChange={(color) => setValues({ ...values, color })}
				/>
				<div className={styles.actions}>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
						onClick={onCancel}
					>
						Fermer
					</button>
					<button
						type="submit"
						className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
						disabled={!check.isValid || isPending}
					>
						{submitLabel}
					</button>
				</div>
			</div>
		</form>
	);
}
