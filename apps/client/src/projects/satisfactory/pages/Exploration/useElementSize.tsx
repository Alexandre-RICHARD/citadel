import { useEffect, useRef, useState } from "react";

export function useElementSize() {
	const ref = useRef<HTMLDivElement>(null);
	const [size, setSize] = useState({ width: 0, height: 0 });

	useEffect(() => {
		if (!ref.current) return undefined;
		const observer = new ResizeObserver(([entry]) => {
			if (entry)
				setSize({
					width: entry.contentRect.width,
					height: entry.contentRect.height,
				});
		});
		observer.observe(ref.current);
		return () => {
			observer.disconnect();
		};
	}, []);

	return { ref, size };
}
