import type { DifficultyEnum } from "@citadel/specs/src/projects/tunnel/enum/difficulty.enum.ts";
import {
	type CreationOptional,
	DataTypes,
	type InferAttributes,
	type InferCreationAttributes,
	Model,
	type NonAttribute,
} from "sequelize";

import { sequelize } from "../../../configuration/sequelize.ts";
import { TunnelTheme } from "./TunnelTheme.ts";

// Question de la banque : toujours à son auteur, même rangée dans un thème public
export class TunnelQuestion extends Model<
	InferAttributes<TunnelQuestion>,
	InferCreationAttributes<TunnelQuestion>
> {
	declare id: CreationOptional<number>;
	declare userId: number;
	declare themeId: number;
	declare difficulty: DifficultyEnum;
	declare statement: string;
	declare answer: string;
	declare explanation: string | null;
	declare hostNote: string | null;
	declare createdAt: CreationOptional<Date>;
	declare updatedAt: CreationOptional<Date>;
	declare theme?: NonAttribute<TunnelTheme>;
}

TunnelQuestion.init(
	{
		id: {
			type: DataTypes.INTEGER,
			field: "id",
			primaryKey: true,
			autoIncrement: true,
			allowNull: false,
		},
		userId: {
			type: DataTypes.INTEGER,
			field: "user_id",
			allowNull: false,
		},
		themeId: {
			type: DataTypes.INTEGER,
			field: "theme_id",
			allowNull: false,
		},
		difficulty: {
			type: DataTypes.TINYINT,
			field: "difficulty",
			allowNull: false,
		},
		statement: {
			type: DataTypes.STRING(1000),
			field: "statement",
			allowNull: false,
		},
		answer: {
			type: DataTypes.STRING(255),
			field: "answer",
			allowNull: false,
		},
		explanation: {
			type: DataTypes.TEXT,
			field: "explanation",
			allowNull: true,
		},
		hostNote: {
			type: DataTypes.STRING(1000),
			field: "host_note",
			allowNull: true,
		},
		createdAt: {
			type: DataTypes.DATE(3),
			field: "created_at",
			allowNull: false,
		},
		updatedAt: {
			type: DataTypes.DATE(3),
			field: "updated_at",
			allowNull: false,
		},
	},
	{
		sequelize,
		tableName: "tunnel_question",
		modelName: "TunnelQuestion",
		timestamps: true,
	},
);

TunnelTheme.hasMany(TunnelQuestion, { foreignKey: "themeId", as: "questions" });
TunnelQuestion.belongsTo(TunnelTheme, { foreignKey: "themeId", as: "theme" });
