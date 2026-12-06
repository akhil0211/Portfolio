import clsx, { type ClassValue } from "clsx";

export const cn = (...v: ClassValue[]) => clsx(v);

/** Indian digit grouping: 8969 -> "8,969", 1234567 -> "12,34,567" */
export const formatNumber = (n: number) => new Intl.NumberFormat("en-IN").format(Math.round(n));

export const isDev = process.env.NODE_ENV !== "production";
