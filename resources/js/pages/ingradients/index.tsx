import { Form, Head, Link } from '@inertiajs/react';
import ingredients from '@/routes/ingradients';
import { Table, TableHeader, TableBody , TableRow , TableHead, TableCell } from '@/components/ui/table';
import { Ingredient, PaginationCollection } from '@/types';
import CollectionPagination from '@/components/collection-pagination';
import TopActions from '@/components/top-actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import SortableTableHead from '@/components/ui/sortable-table-head';
import { TrashIcon } from 'lucide-react';

type Props = {
    collection: PaginationCollection<Ingredient>;
    q: string | null;
}

export default function index({q , collection}: Props) {
    console.log(ingredients.index().url);


  return (
    <div className=' flex flex-col space-y-4'>
        <Head title="Ingredients" />

        <TopActions>
            <Form className='flex gap-1 items-center'  href={ingredients.index().url} >
                <Input defaultValue={q ?? ' '} autoFocus type="search" placeholder="Rechercher un ingrédient..." name='q' />
                <Button type='submit' >Rechercher</Button>
            </Form>
        </TopActions>

        <Table>
            <TableHeader>
                <TableRow>
                    <SortableTableHead field="id">ID</SortableTableHead>
                    <SortableTableHead field="name">Nom</SortableTableHead>
                    <TableHead className="text-end">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {collection.data.map(item => (
                    <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.name}</TableCell>

                        {/* Actions of item */}
                        <TableCell>
                            <Button asChild size="icon" variant='destructive'>
                                <Link 
                                    href={ingredients.destroy(item.id)}
                                    onBefore={()=> confirm('Voulez vous vraiment supprimer cet ingredient')}
                                >
                                    <TrashIcon size={16}/>
                                </Link>
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        <CollectionPagination collection={collection} />
    </div>
  )
}

index.layout = {

    breadcrumbs: [
            {
                title: 'Ingredients',
                href: ingredients.index().url,
            },
        ],
}
