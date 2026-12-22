import type { QuestionFm } from "../../../../api/model/questionFm.type";
import globalStyles from "../../../../globalStyles.module.scss";
import { QuestionRow } from "../QuestionRow";
import styles from "./questionList.module.scss";

type Props = {
	questions: QuestionFm[];
	// Des questions existent, mais aucune ne passe les filtres
	isFiltered: boolean;
};

export function QuestionList({ questions, isFiltered }: Props) {
	if (questions.length === 0)
		return (
			<p className={globalStyles.emptyState}>
				{isFiltered
					? "Aucune question ne correspond à ces filtres."
					: "Aucune question dans ce thème pour l’instant. En ajouter, ou les importer d’un coup."}
			</p>
		);
	return (
		<ul className={styles.questionList}>
			{questions.map((question) => (
				<QuestionRow
					key={question.id}
					question={question}
				/>
			))}
		</ul>
	);
}
