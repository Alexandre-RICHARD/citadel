import { RequiredMark } from "@citadel/design-system/src/atoms/RequiredMark";
import { createQuestionBodySchema } from "@citadel/specs/src/projects/tunnel/endpoint/questions/createQuestion/createQuestionBodySchema";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import type { z } from "zod";

import { checkInput } from "../../../../../../common/validation/checkInput";
import type { InputCheck } from "../../../../../../common/validation/inputCheck.type";
import { tunnelFieldLabels } from "../../../../api/tunnelFieldLabels";
import { DifficultyPicker } from "../../../../components/DifficultyPicker";
import globalStyles from "../../../../globalStyles.module.scss";
import { useFormShortcuts } from "../../../../hooks/useFormShortcuts";
import styles from "./questionForm.module.scss";
import type { QuestionFormValues } from "./questionFormValues.type";

const STATEMENT_SCHEMA = createQuestionBodySchema.pick({ statement: true });
const ANSWER_SCHEMA = createQuestionBodySchema.pick({ answer: true });
const EXPLANATION_SCHEMA = createQuestionBodySchema.pick({ explanation: true });
const HOST_NOTE_SCHEMA = createQuestionBodySchema.pick({ hostNote: true });

// Le message d'un champ, sauf s'il est vide : le bouton désactivé suffit
function visibleError(
	check: InputCheck<unknown>,
	value: string,
): string | undefined {
	return !check.isValid && value.trim() !== "" ? check.message : undefined;
}

type Props = {
	title: string;
	initialValues: QuestionFormValues;
	submitLabel: string;
	isPending: boolean;
	// Saisie en série : après l'envoi, le formulaire se vide et reste ouvert sur le même niveau, curseur dans l'énoncé
	keepOpenAfterSubmit: boolean;
	onSubmit: (body: z.output<typeof createQuestionBodySchema>) => void;
	onClose: () => void;
};

type TextFieldProps = {
	label: string;
	isRequired?: boolean;
	hint?: string;
	error?: string | undefined;
	// Le champ, relié à son libellé par id et à son aide ou à son erreur par describedById
	children: (id: string, describedById: string) => ReactNode;
};

// Le libellé seul dans le <label> : l'aide et l'erreur s'y ajoutent par aria-describedby, sans allonger son nom
function TextField({
	label,
	isRequired,
	hint,
	error,
	children,
}: TextFieldProps) {
	const id = useId();
	const describedById = `${id}-description`;
	return (
		<div className={globalStyles.field}>
			<label htmlFor={id}>
				{label}
				{isRequired && <RequiredMark />}
			</label>
			{children(id, describedById)}
			{error !== undefined ? (
				<p
					id={describedById}
					className={globalStyles.inputError}
				>
					{error}
				</p>
			) : (
				hint && (
					<p
						id={describedById}
						className={globalStyles.hint}
					>
						{hint}
					</p>
				)
			)}
		</div>
	);
}

/**
 * Une question, à sa création comme à sa modification. Échap ou « Fermer » en sortent ; Ctrl + Entrée enregistre
 * depuis n'importe quel champ
 */
export function QuestionForm({
	title,
	initialValues,
	submitLabel,
	isPending,
	keepOpenAfterSubmit,
	onSubmit,
	onClose,
}: Props) {
	const statementRef = useRef<HTMLTextAreaElement>(null);
	const [values, setValues] = useState(initialValues);
	const [savedCount, setSavedCount] = useState(0);
	const check = checkInput(createQuestionBodySchema, values, tunnelFieldLabels);

	const errors = {
		statement: visibleError(
			checkInput(STATEMENT_SCHEMA, values, tunnelFieldLabels),
			values.statement,
		),
		answer: visibleError(
			checkInput(ANSWER_SCHEMA, values, tunnelFieldLabels),
			values.answer,
		),
		explanation: visibleError(
			checkInput(EXPLANATION_SCHEMA, values, tunnelFieldLabels),
			values.explanation,
		),
		hostNote: visibleError(
			checkInput(HOST_NOTE_SCHEMA, values, tunnelFieldLabels),
			values.hostNote,
		),
	};

	useEffect(() => statementRef.current?.focus(), [savedCount]);

	function submit(): void {
		if (!check.isValid || isPending) return;
		onSubmit(check.data);
		if (!keepOpenAfterSubmit) return;
		setValues({ ...initialValues, difficulty: values.difficulty });
		setSavedCount((count) => count + 1);
	}

	useFormShortcuts({ onEscape: onClose, onSubmit: submit });

	function update(field: keyof QuestionFormValues, value: string): void {
		setValues({ ...values, [field]: value });
	}

	return (
		<form
			className={styles.questionForm}
			onSubmit={(event) => {
				event.preventDefault();
				submit();
			}}
		>
			<div className={styles.header}>
				<h2 className={styles.title}>{title}</h2>
				{keepOpenAfterSubmit && savedCount > 0 && (
					<span
						className={globalStyles.badge}
						role="status"
					>
						{savedCount} {savedCount > 1 ? "ajoutées" : "ajoutée"} à la suite
					</span>
				)}
			</div>
			<DifficultyPicker
				label="Niveau"
				value={values.difficulty}
				onChange={(difficulty) => setValues({ ...values, difficulty })}
			/>
			<TextField
				label="Énoncé"
				isRequired
				error={errors.statement}
			>
				{(id, describedById) => (
					<textarea
						ref={statementRef}
						id={id}
						aria-describedby={describedById}
						className={`${globalStyles.input} ${globalStyles.textarea}`}
						value={values.statement}
						onChange={(event) => update("statement", event.target.value)}
						rows={3}
						required
					/>
				)}
			</TextField>
			<TextField
				label="Réponse"
				isRequired
				error={errors.answer}
			>
				{(id, describedById) => (
					<input
						id={id}
						aria-describedby={describedById}
						className={globalStyles.input}
						value={values.answer}
						onChange={(event) => update("answer", event.target.value)}
						required
					/>
				)}
			</TextField>
			<div className={styles.optionalFields}>
				<TextField
					label="Explication"
					hint="Montrée avec la réponse. Markdown accepté : **gras**, *italique*, liens."
					error={errors.explanation}
				>
					{(id, describedById) => (
						<textarea
							id={id}
							aria-describedby={describedById}
							className={`${globalStyles.input} ${globalStyles.textarea}`}
							value={values.explanation}
							onChange={(event) => update("explanation", event.target.value)}
							rows={3}
						/>
					)}
				</TextField>
				<TextField
					label="Note pour le présentateur"
					hint="Jamais montrée aux joueurs : variantes acceptées, prononciation…"
					error={errors.hostNote}
				>
					{(id, describedById) => (
						<textarea
							id={id}
							aria-describedby={describedById}
							className={`${globalStyles.input} ${globalStyles.textarea}`}
							value={values.hostNote}
							onChange={(event) => update("hostNote", event.target.value)}
							rows={3}
						/>
					)}
				</TextField>
			</div>
			<div className={styles.actions}>
				<span className={globalStyles.hint}>
					Ctrl + Entrée pour enregistrer
				</span>
				<button
					type="button"
					className={`${globalStyles.button} ${globalStyles.buttonGhost}`}
					onClick={onClose}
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
		</form>
	);
}
