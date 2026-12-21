import alienRemainsIcon from "../../assets/exploration/alienRemains.png";
import bluePowerSlugIcon from "../../assets/exploration/bluePowerSlug.png";
import cassetteIcon from "../../assets/exploration/cassette.png";
import enemyIcon from "../../assets/exploration/enemy.svg";
import foragingIcon from "../../assets/exploration/foraging.png";
import groundItemIcon from "../../assets/exploration/groundItem.png";
import hardDriveIcon from "../../assets/exploration/hardDrive.png";
import mercerSphereIcon from "../../assets/exploration/mercerSphere.png";
import somersloopIcon from "../../assets/exploration/somersloop.png";
import { CollectibleCategoryEnum } from "../../enums/collectibleCategory.enum";

export const COLLECTIBLE_CATEGORIES: Record<
	CollectibleCategoryEnum,
	{ label: string; icon: string }
> = {
	[CollectibleCategoryEnum.HardDrive]: {
		label: "Disques durs",
		icon: hardDriveIcon,
	},
	[CollectibleCategoryEnum.MercerSphere]: {
		label: "Sphères de Mercer",
		icon: mercerSphereIcon,
	},
	[CollectibleCategoryEnum.Somersloop]: {
		label: "Somersloops",
		icon: somersloopIcon,
	},
	[CollectibleCategoryEnum.PowerSlug]: {
		label: "Électrolimaces",
		icon: bluePowerSlugIcon,
	},
	[CollectibleCategoryEnum.AlienRemains]: {
		label: "Restes d’aliens",
		icon: alienRemainsIcon,
	},
	[CollectibleCategoryEnum.Cassette]: {
		label: "Cassettes",
		icon: cassetteIcon,
	},
	[CollectibleCategoryEnum.GroundItem]: {
		label: "Objets au sol",
		icon: groundItemIcon,
	},
	[CollectibleCategoryEnum.Foraging]: {
		label: "Cueillette",
		icon: foragingIcon,
	},
	[CollectibleCategoryEnum.Enemy]: {
		label: "Ennemis",
		icon: enemyIcon,
	},
};
