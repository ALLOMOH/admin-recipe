import type { ComponentProps } from "react";
import { TableHead } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {usePage} from "@inertiajs/react";
import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";
import { router } from "@inertiajs/react";

type Props = ComponentProps <typeof TableHead> & {
    field: string;
}

export default function SortableTableHead({field, children, className}: Props) {
    const query = usePage<{query: {sort?:string,dir?:string}}>().props.query;
    const isActive = field === query.sort;
    const direction = query.dir ?? 'desc';

    console.log(query)


    const handleSort = () => {
       const url = new URL(window.location.href)
       if(isActive){
        url.searchParams.set('dir', direction === 'asc' ? 'desc' : 'asc')
       }else{
        url.searchParams.set('dir','desc')
        url.searchParams.set('sort',field)
       }
       router.visit(url.toString())
    }

    const getSortIcon = () => {
        if (!isActive) return <ArrowUpDownIcon size={16} className="opacity-50"/>
        if (direction === 'asc') return <ArrowUpIcon size={16}/>
        return <ArrowDownIcon size={16}/>
    }

    return <TableHead className={cn("cursor-pointer select-none hover:text-foreground",isActive && 'text-foreground' , className)} data-field={field} onClick={handleSort}>
        <div className="flex item-center gap-2">
        {children}
        {getSortIcon()}
        </div>
    </TableHead>
}
