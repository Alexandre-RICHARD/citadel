import { Skeleton } from "@citadel/design-system/src/atoms/Skeleton";
import { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum";
import { Plus } from "lucide-react";
import { Suspense, useState } from "react";
import { Link, useParams } from "react-router";

import { QueryErrorBoundary } from "../../../../react/QueryErrorBoundary";
import type { ThemeFm } from "../../api/model/themeFm.type";
import { useCreateQuestion } from "../../api/question/useCreateQuestion";
import { useThemeQuestions } from "../../api/question/useThemeQuestions";
import { useThemeList } from "../../api/theme/useThemeList";
import { tunnelErrorReasons } from "../../api/tunnelErrorReasons";
import { TopBar } from "../../components/TopBar";
import globalStyles from "../../globalStyles.module.scss";
import { filterQuestions } from "../../helper/questionFilter/filterQuestions";
import type { QuestionFilters as QuestionFiltersValue } from "../../helper/questionFilter/questionFilters.type";
import { QuestionUsageFilterEnum } from "../../helper/questionFilter/questionUsageFilter.enum";
import { TunnelPathEnum } from "../../routing/tunnelPath.enum";
import { QuestionFilters } from "./components/QuestionFilters";
import { QuestionForm } from "./components/QuestionForm";
import { QuestionList } from "./components/QuestionList";
import { questionListPlaceholder } from "./components/QuestionList/questionListPlaceholder";
import { ThemeHeader } from "./components/ThemeHeader";
import styles from "./themePage.module.scss";

const EMPTY_QUESTION = {
	difficulty: DifficultyEnum.EASY,
	statement: "",
	answer: "",
	explanation: "",
	hostNote: "",
};

const NO_FILTER: QuestionFiltersValue = {
	difficulty: null,
	usage: QuestionUsageFilterEnum.ALL,
};

type QuestionsZoneProps = {
	themeId: number;
	filters: QuestionFiltersValue;
};

function QuestionsZone({ themeId, filters }: QuestionsZoneProps) {
	const questions = useThemeQuestions(themeId);
	const visibleQuestions = filterQuestions(questions, filters);
	return (
		<QuestionList
			questions={visibleQuestions}
			isFiltered={visibleQuestions.length < questions.length}
		/>
	);
}

type ThemeContentProps = {
	theme: ThemeFm;
};

function ThemeContent({ theme }: ThemeContentProps) {
	const [isAdding, setIsAdding] = useState(false);
	const [filters, setFilters] = useState(NO_FILTER);
	const createQuestion = useCreateQuestion(theme.id);

	return (
		<>
			<ThemeHeader theme={theme} />
			{isAdding ? (
				<QuestionForm
					title="Nouvelle question"
					initialValues={EMPTY_QUESTION}
					submitLabel="Ajouter et continuer"
					isPending={createQuestion.isPending}
					keepOpenAfterSubmit
					onSubmit={(body) => createQuestion.mutate(body)}
					onClose={() => setIsAdding(false)}
				/>
			) : (
				<div className={styles.toolbar}>
					<QuestionFilters
						value={filters}
						onChange={setFilters}
					/>
					<button
						type="button"
						className={`${globalStyles.button} ${globalStyles.buttonPrimary}`}
						onClick={() => setIsAdding(true)}
					>
						<Plus
							size={18}
							strokeWidth={2.6}
							aria-hidden
						/>
						Ajouter des questions
					</button>
				</div>
			)}
			<QueryErrorBoundary
				actionLabel="afficher les questions"
				errorReasons={tunnelErrorReasons}
			>
				<Suspense
					fallback={
						<Skeleton label="Chargement des questions…">
							<QuestionList
								questions={questionListPlaceholder}
								isFiltered={false}
							/>
						</Skeleton>
					}
				>
					<QuestionsZone
						themeId={theme.id}
						filters={filters}
					/>
				</Suspense>
			</QueryErrorBoundary>
		</>
	);
}

type ThemeZoneProps = {
	themeId: number;
};

function ThemeZone({ themeId }: ThemeZoneProps) {
	const theme = useThemeList().find(({ id }) => id === themeId);
	if (!theme || theme.isTemporary)
		return (
			<p className={globalStyles.emptyState}>
				Ce thème n’existe pas, ou plus.{" "}
				<Link to={TunnelPathEnum.THEMES}>Revenir aux thèmes</Link>
			</p>
		);
	return (
		<ThemeContent
			key={theme.id}
			theme={theme}
		/>
	);
}

// Mes questions d'un thème : les écrire une à une en série, les filtrer, les modifier
export function ThemePage() {
	const themeId = Number(useParams().themeId);

	return (
		<>
			<TopBar
				back={{ to: TunnelPathEnum.THEMES, label: "Retour aux thèmes" }}
			/>
			<main className={globalStyles.page}>
				<QueryErrorBoundary
					actionLabel="afficher le thème"
					errorReasons={tunnelErrorReasons}
				>
					<Suspense
						fallback={
							<Skeleton label="Chargement du thème…">
								<QuestionList
									questions={questionListPlaceholder}
									isFiltered={false}
								/>
							</Skeleton>
						}
					>
						<ThemeZone themeId={themeId} />
					</Suspense>
				</QueryErrorBoundary>
			</main>
		</>
	);
}
