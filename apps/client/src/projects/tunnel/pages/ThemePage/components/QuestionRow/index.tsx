import { pluralize } from "@citadel/common/src/universal/string/pluralize";
import { IconButton } from "@citadel/design-system/src/atoms/IconButton";
import { difficultyRules } from "@citadel/specs/src/projects/tunnel/helper/difficulty/difficultyRules";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

import type { QuestionFm } from "../../../../api/model/questionFm.type";
import { useDeleteQuestion } from "../../../../api/question/useDeleteQuestion";
import { useUpdateQuestion } from "../../../../api/question/useUpdateQuestion";
import { DifficultyArches } from "../../../../components/DifficultyArches";
import { Markdown } from "../../../../components/Markdown";
import globalStyles from "../../../../globalStyles.module.scss";
import { difficultyLabels } from "../../../../helper/difficulty/difficultyLabels";
import { QuestionForm } from "../QuestionForm";
import styles from "./questionRow.module.scss";

type Props = {
	question: QuestionFm;
};

// Une question du thème. Elle se supprime sans confirmation : rien ne part avec elle, et les parties gardent leur copie
export function QuestionRow({ question }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const updateQuestion = useUpdateQuestion(question.themeId, question.id);
	const deleteQuestion = useDeleteQuestion(question.themeId, question.id);

	if (isEditing)
		return (
			<li>
				<QuestionForm
					title="Modifier la question"
					initialValues={{
						difficulty: question.difficulty,
						statement: question.statement,
						answer: question.answer,
						explanation: question.explanation ?? "",
						hostNote: question.hostNote ?? "",
					}}
					submitLabel="Enregistrer"
					isPending={updateQuestion.isPending}
					keepOpenAfterSubmit={false}
					onSubmit={(body) => {
						updateQuestion.mutate(body);
						setIsEditing(false);
					}}
					onClose={() => setIsEditing(false)}
				/>
			</li>
		);

	return (
		<li
			className={`${styles.questionRow} ${question.isTemporary ? globalStyles.temporary : ""}`}
			inert={question.isTemporary}
		>
			<div className={styles.level}>
				<DifficultyArches
					difficulty={question.difficulty}
					size={3.2}
				/>
				<span className={styles.levelName}>
					{difficultyLabels[question.difficulty]}
				</span>
				<span className={styles.levelPoints}>
					{pluralize(difficultyRules[question.difficulty].points, "pt")}
				</span>
			</div>
			<div className={styles.content}>
				<p className={styles.statement}>{question.statement}</p>
				<p className={styles.answer}>{question.answer}</p>
				{question.explanation && (
					<div className={styles.explanation}>
						<Markdown>{question.explanation}</Markdown>
					</div>
				)}
				{question.hostNote && (
					<p className={styles.hostNote}>
						<span className={styles.hostNoteLabel}>Note :</span>{" "}
						{question.hostNote}
					</p>
				)}
				{question.isUsed && (
					<span
						className={`${globalStyles.badge} ${globalStyles.badgePending}`}
					>
						Déjà utilisée
					</span>
				)}
			</div>
			<div className={styles.actions}>
				<IconButton
					icon={Pencil}
					label="Modifier la question"
					size="sm"
					onClick={() => setIsEditing(true)}
				/>
				<IconButton
					icon={Trash2}
					label="Supprimer la question"
					size="sm"
					variant="destructive"
					disabled={deleteQuestion.isPending}
					onClick={() => deleteQuestion.mutate()}
				/>
			</div>
		</li>
	);
}
