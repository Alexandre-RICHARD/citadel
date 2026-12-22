import { gameSignalSchema } from "../../../schema/gameSignalSchema.ts";

// Un message éphémère : relayé aux écrans connectés, jamais enregistré
export const sendGameSignalBodySchema = gameSignalSchema;
