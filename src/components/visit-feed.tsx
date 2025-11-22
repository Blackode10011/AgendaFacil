import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { visitFeed } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function VisitFeed() {
    const feedImages = new Map(PlaceHolderImages.map(img => [img.id, img]));

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                    Feed de Visitas
                </h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed mt-2">
                    Confira os destaques e momentos das últimas visitas.
                </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visitFeed.map(item => {
                    const image = feedImages.get(item.imageId);
                    return (
                        <Card key={item.id} className="overflow-hidden transition-transform transform-gpu hover:-translate-y-1 hover:shadow-xl">
                             <CardHeader className="p-0">
                                {image && (
                                    <div className="aspect-video relative">
                                        <Image 
                                            src={image.imageUrl}
                                            alt={image.description}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={image.imageHint}
                                        />
                                    </div>
                                )}
                            </CardHeader>
                            <CardContent className="p-6">
                                <h3 className="text-lg font-bold font-headline mb-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
