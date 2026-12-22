import type { TunnelColorEnum } from "@citadel/specs/src/projects/tunnel/enum/tunnelColor.enum.ts";
import {
	type CreationOptional,
	DataTypes,
	type InferAttributes,
	type InferCreationAttributes,
	Model,
} from "sequelize";

import { sequelize } from "../../../configuration/sequelize.ts";

// Thème de la banque. userId vide : un thème public, inséré à la main en base, en lecture seule pour l'application
export class TunnelTheme extends Model<
	InferAttributes<TunnelTheme>,
	InferCreationAttributes<TunnelTheme>
> {
	declare id: CreationOptional<number>;
	declare userId: number | null;
	declare name: string;
	declare icon: string;
	declare color: TunnelColorEnum;
	declare createdAt: CreationOptional<Date>;
	declare updatedAt: CreationOptional<Date>;
}

TunnelTheme.init(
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
			allowNull: true,
		},
		name: {
			type: DataTypes.STRING(100),
			field: "name",
			allowNull: false,
		},
		icon: {
			type: DataTypes.STRING(32),
			field: "icon",
			allowNull: false,
		},
		color: {
			type: DataTypes.STRING,
			field: "color",
			allowNull: false,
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
		tableName: "tunnel_theme",
		modelName: "TunnelTheme",
		timestamps: true,
	},
);
