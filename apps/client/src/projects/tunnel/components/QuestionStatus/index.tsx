import { QuestionStateEnum } from "@citadel/specs/src/projects/tunnel/enum/questionState.enum";
import { Check, Hourglass } from "lucide-react";

import type { PublicGameFm } from "../../api/model/publicGameFm.type";
import { TeamChip } from "../TeamChip";
import styles from "./questionStatus.module.scss";

type Props = {
	teams: PublicGameFm["teams"];
	question: PublicGameFm["themes"][number]["questions"][number];
};

type LineProps = { label: string; team: Props["teams"][number] | undefined };

function TeamLine({ label, team }: LineProps) {
	if (team === undefined) return null;
	return (
		<p className={styles.line}>
			{label}{" "}
			<TeamChip
				name={team.name}
				color={team.color}
				solid
			/>
		</p>
	);
}

// Où en est une question réussie : ses points sont encaissés, ou encore en suspens ; et l'équipe qui y a répondu
export function QuestionStatus({ teams, question }: Props) {
	const isValidated = question.state === QuestionStateEnum.VALIDATED;
	const isStolen =
		isValidated && question.answeredByTeamId !== question.validatedByTeamId;
	const points = question.pointsAwarded ?? 0;
	const Icon = isValidated ? Check : Hourglass;

	return (
		<div
			className={styles.status}
			data-state={question.state}
		>
			<Icon
				className={styles.icon}
				aria-hidden
			/>
			<div className={styles.text}>
				<p className={styles.title}>
					{isValidated
						? `Validée · ${points} pt${points > 1 ? "s" : ""}`
						: "En suspens"}
				</p>
				{!isValidated && (
					<p className={styles.line}>Points pas encore encaissés</p>
				)}
				<TeamLine
					label="Réussie par"
					team={teams.find(({ id }) => id === question.answeredByTeamId)}
				/>
				{isStolen && (
					<TeamLine
						label="Encaissée par"
						team={teams.find(({ id }) => id === question.validatedByTeamId)}
					/>
				)}
			</div>
		</div>
	);
}
