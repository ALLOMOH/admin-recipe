import { PaginationCollection } from "@/types";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Link } from "@inertiajs/react";
import { Button } from "./ui/button";
import { ReactNode } from "react";

type Props = {
    collection: PaginationCollection<unknown>;}

export default function CollectionPagination({collection}: Props) {
    return (
        <div className="flex items-center justify-between">
            <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
                Page {collection.meta.current_page} of {collection.meta.last_page}
            </div>
            <nav aria-label='Pagination' role="navigation" >
                <ul className="flex items-center gap-1">
                    {collection.meta.links.map((link,index) =>(
                        <li key={index}>
                            <Button 
                                disabled={link.url === null} 
                                variant={link.active ? 'outline' : 'ghost'} 
                                size="icon" 
                                aria-current={link.active ? 'page' : undefined }
                                data-active={link.active}
                                asChild
                            >
                                <Link
                                    href={link.url ?? '#'} 
                                    >
                                    {label(link.label , index, collection.meta.links.length)}
                                </Link>
                            </Button>
                        </li>
                    ))}
                </ul>

            </nav>
        </div>

    );
}

function label ( s: string, index: number, count:number):ReactNode
{
    if(index===0){
        return <ChevronLeftIcon/>
    }
    if(index === count -1 ){
        return <ChevronRightIcon/>
    }
    return s;
}
