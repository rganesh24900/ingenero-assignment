import classNames from "classnames";
import { twMerge } from "tailwind-merge";

export const cn = (...classnames: any) => {
    return twMerge(classNames(...classnames));
};