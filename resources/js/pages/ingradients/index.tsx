import { Form, Head } from '@inertiajs/react';
import ingredients from '@/routes/ingradients';
import { Table, TableHeader, TableBody , TableRow , TableHead, TableCell } from '@/components/ui/table';
import { Ingredient, PaginationCollection } from '@/types';
import CollectionPagination from '@/components/collection-pagination';
import TopActions from '@/components/top-actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
type Props = {
    collection: PaginationCollection<Ingredient>;
    search: string | null;
}



export default function index({search , collection}: Props) {
  return (
    <div className=' flex flex-col space-y-4'>
        <Head title="Ingredients" />

        <TopActions>
            <Form className='flex gap-1 items-center'  href={ingredients.index().url} >
                <Input autoFocus type="search" placeholder="Rechercher un ingrédient..." name='q' />
                <Button type='submit' >Rechercher</Button>
            </Form>
        </TopActions>

        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Nom</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {collection.data.map(item => (
                    <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>{item.name}</TableCell>

                        {/* Actions of item */}
                        <TableCell>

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
