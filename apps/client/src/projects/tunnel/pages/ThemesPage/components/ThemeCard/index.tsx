import { IconButton } from "@citadel/design-system/src/atoms/IconButton";
import { ConfirmDialog } from "@citadel/design-system/src/molecules/ConfirmDialog";
import { Globe, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

import type { ThemeFm } from "../../../../api/model/themeFm.type";
import { useDeleteTheme } from "../../../../api/theme/useDeleteTheme";
import { useUpdateTheme } from "../../../../api/theme/useUpdateTheme";
import { ThemeCounts } from "../../../../components/ThemeCounts";
import { ThemeTile } from "../../../../components/ThemeTile";
import globalStyles from "../../../../globalStyles.module.scss";
import { describeThemeDeletion } from "../../../../helper/deletion/describeThemeDeletion";
import { describeThemeUsage } from "../../../../helper/usage/describeThemeUsage";
import { buildThemePath } from "../../../../routing/buildThemePath";
import { ThemeForm } from "../ThemeForm";
import styles from "./themeCard.module.scss";

type Props = {
	theme: ThemeFm;
};

// Un thème de la liste : la carte entière mène à ses questions. Un thème public ne se modifie pas depuis l'application
export function ThemeCard({ theme }: Props) {
	const [isEditing, setIsEditing] = useState(false);
	const [isConfirmingDeletion, setIsConfirmingDeletion] = useState(false);
	const updateTheme = useUpdateTheme(theme.id);
	const deleteTheme = useDeleteTheme(theme.id);

	if (isEditing)
		return (
			<li className={styles.editing}>
				<ThemeForm
					initialValues={{
						name: theme.name,
						icon: theme.icon,
						color: theme.color,
					}}
					submitLabel="Enregistrer"
					isPending={updateTheme.isPending}
					onSubmit={(body) => {
						updateTheme.mutate(body);
						setIsEditing(false);
					}}
					onCancel={() => setIsEditing(false)}
				/>
			</li>
		);

	return (
		<li
			className={`${styles.themeCard} ${theme.isTemporary ? globalStyles.temporary : ""}`}
			inert={theme.isTemporary}
		>
			<div className={styles.header}>
				<ThemeTile
					icon={theme.icon}
					color={theme.color}
				/>
				<div className={styles.titles}>
					<Link
						to={buildThemePath(theme.id)}
						className={styles.name}
					>
						{theme.name}
					</Link>
					<div className={styles.badges}>
						{theme.isPublic && (
							<span className={globalStyles.badge}>
								<Globe
									size={12}
									aria-hidden
								/>
								Public
							</span>
						)}
						{/* L'identifiant sert à l'import : les questions s'y rattachent par lui, jamais par le nom */}
						<span
							className={`${globalStyles.badge} ${globalStyles.mono}`}
							title="Identifiant du thème, pour l'import"
						>
							id {theme.isTemporary ? "…" : theme.id}
						</span>
					</div>
				</div>
				{!theme.isPublic && (
					<div className={styles.actions}>
						<IconButton
							icon={Pencil}
							label={`Modifier le thème ${theme.name}`}
							size="sm"
							onClick={() => setIsEditing(true)}
						/>
						<IconButton
							icon={Trash2}
							label={`Supprimer le thème ${theme.name}`}
							size="sm"
							variant="destructive"
							disabled={deleteTheme.isPending}
							onClick={() => setIsConfirmingDeletion(true)}
						/>
					</div>
				)}
			</div>
			<ThemeCounts countByDifficulty={theme.questionCountByDifficulty} />
			<p className={styles.summary}>{describeThemeUsage(theme)}</p>
			<ConfirmDialog
				open={isConfirmingDeletion}
				title={`Supprimer le thème ${theme.name} ?`}
				description={describeThemeDeletion(theme.questionCount)}
				confirmLabel="Supprimer"
				destructive
				onConfirm={() => {
					setIsConfirmingDeletion(false);
					deleteTheme.mutate();
				}}
				onCancel={() => setIsConfirmingDeletion(false)}
			/>
		</li>
	);
}
