import { GameClassNamesEnum } from "../../enums/gameClassNames.enum";

// Ce qui passe par des tuyaux, dont la page ne suit pas les liaisons
export const FLUID_CLASS_NAMES: ReadonlySet<string> = new Set([
	GameClassNamesEnum.Desc_Water_C,
	GameClassNamesEnum.Desc_LiquidOil_C,
	GameClassNamesEnum.Desc_HeavyOilResidue_C,
	GameClassNamesEnum.Desc_LiquidFuel_C,
	GameClassNamesEnum.Desc_LiquidTurboFuel_C,
	GameClassNamesEnum.Desc_LiquidBiofuel_C,
	GameClassNamesEnum.Desc_AluminaSolution_C,
	GameClassNamesEnum.Desc_SulfuricAcid_C,
	GameClassNamesEnum.Desc_NitricAcid_C,
	GameClassNamesEnum.Desc_NitrogenGas_C,
	GameClassNamesEnum.Desc_DissolvedSilica_C,
	GameClassNamesEnum.Desc_RocketFuel_C,
	GameClassNamesEnum.Desc_IonizedFuel_C,
	GameClassNamesEnum.Desc_QuantumEnergy_C,
	GameClassNamesEnum.Desc_DarkEnergy_C,
]);
