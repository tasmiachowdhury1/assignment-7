import ProductByCategory from "@/app/components/ProductsByCategory";

type Props = {
    params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
    const { slug } = await params;

    return (
        <main className="container-x py-8">
            <ProductByCategory slug={slug} />
        </main>
    );
}
