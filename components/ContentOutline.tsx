import { Children, cloneElement,isValidElement, ReactElement, ReactNode } from "react"
import type {ContentRowProps} from "@/components/ContentRow"

interface ContentOutlineProps {
    children: ReactNode;
}

export default function ContentOutline({children}: ContentOutlineProps) {

    const rows = Children.toArray(children).filter(isValidElement) as ReactElement<ContentRowProps>[];
    const lastIndex = rows.length - 1;
    return(
        <section className="bg-white w-full h-auto border-[0.3px] border-[#CACACA] rounded-[8px] p-[18px] flex flex-col gap-[12px] mb-[10px] select-none">
            {rows.map((row, index) => cloneElement(row, {showDivider: index !== lastIndex}))}
        </section>
    )
}