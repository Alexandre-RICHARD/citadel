import type { RecapFm } from "../../../api/model/recapFm.type";
import { drawText } from "./drawText";
import type { ImageSection } from "./imageSection.type";
import { imageTheme } from "./imageTheme";

const DATE_FORMAT = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" });

export function buildHeaderSection({ name, lockedAt }: RecapFm): ImageSection {
	return {
		height: 210,
		draw: (context, top) => {
			drawText(context, name, {
				x: imageTheme.padding,
				y: top + 90,
				font: `700 56px ${imageTheme.display}`,
			});
			drawText(
				context,
				`Le Tunnel · ${DATE_FORMAT.format(new Date(lockedAt))}`,
				{
					x: imageTheme.padding,
					y: top + 152,
					font: `600 28px ${imageTheme.body}`,
					color: imageTheme.muted,
				},
			);
		},
	};
}
