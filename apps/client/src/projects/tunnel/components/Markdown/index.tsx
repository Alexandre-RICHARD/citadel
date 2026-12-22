import type { AnchorHTMLAttributes } from "react";
import ReactMarkdown from "react-markdown";

import styles from "./markdown.module.scss";

type Props = {
	children: string;
};

// Un lien d'une explication s'ouvre ailleurs : la partie reste à l'écran
function ExternalLink({
	href,
	children,
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
		>
			{children}
		</a>
	);
}

/**
 * L'explication d'une question, en Markdown. Le HTML brut est ignoré, et react-markdown neutralise déjà les liens
 * dangereux (javascript:…) : une explication importée ne peut rien exécuter. Les images viennent de n'importe quel
 * site en https, d'où la CSP du Caddyfile
 */
export function Markdown({ children }: Props) {
	return (
		<div className={styles.markdown}>
			<ReactMarkdown
				skipHtml
				components={{ a: ExternalLink }}
			>
				{children}
			</ReactMarkdown>
		</div>
	);
}
