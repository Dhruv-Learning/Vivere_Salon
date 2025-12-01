'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Wand2, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { getAiRecommendations } from '@/app/actions';
import { ProductCard } from './product-card';
import type { Product } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  preferences: z.string().min(10, {
    message: 'Please describe your preferences in at least 10 characters.',
  }),
  pastPurchases: z.string().optional(),
  browsingHistory: z.string().optional(),
});

export function AiRecommender({ allProducts }: { allProducts: Product[] }) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      preferences: '',
      pastPurchases: '',
      browsingHistory: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendations([]);

    const input = {
        userId: 'guest-user-123',
        preferences: values.preferences,
        pastPurchases: values.pastPurchases?.split(',').map(s => s.trim()).filter(Boolean) ?? [],
        browsingHistory: values.browsingHistory?.split(',').map(s => s.trim()).filter(Boolean) ?? [],
    };
    
    const result = await getAiRecommendations(input);

    if (result.success && result.data) {
        // Find the full product objects from the names returned by the AI
        const recommendedProductNames = result.data;
        const foundProducts = recommendedProductNames.map(name => 
            allProducts.find(p => p.name.toLowerCase().includes(name.toLowerCase()))
        ).filter((p): p is Product => p !== undefined);

        setRecommendations(foundProducts);
        if (foundProducts.length === 0 && recommendedProductNames.length > 0) {
             toast({
                title: 'Recommendations Found',
                description: "We have some recommendations, but couldn't display them. The suggestions are: " + recommendedProductNames.join(', '),
             });
        }
    } else {
        toast({
            variant: 'destructive',
            title: 'An error occurred',
            description: result.error || 'Could not fetch AI recommendations.',
        });
    }

    setIsLoading(false);
  }

  return (
    <div className="mt-12">
      <Card className="mx-auto max-w-3xl">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Your Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., 'I have dry, sensitive skin and I'm looking for a gentle cleanser. I prefer floral scents.'"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      The more detail you provide, the better the recommendations!
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                    control={form.control}
                    name="pastPurchases"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Past Purchases (optional)</FormLabel>
                        <FormControl>
                        <Textarea placeholder="e.g., Rosewater Facial Mist, Matte Lipstick" {...field} />
                        </FormControl>
                        <FormDescription>Separate items with a comma.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="browsingHistory"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Browsing History (optional)</FormLabel>
                        <FormControl>
                        <Textarea placeholder="e.g., Hydrating Face Serum, Luminous Foundation" {...field} />
                        </FormControl>
                        <FormDescription>Products you've viewed. Separate with a comma.</FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Get Recommendations
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      {isLoading && (
         <div className="mt-12 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary-foreground" />
            <p className="mt-2 text-muted-foreground">Our AI is curating your recommendations...</p>
         </div>
      )}
      {recommendations.length > 0 && (
        <div className="mt-16">
          <div className="text-center">
             <h3 className="font-headline text-3xl">Your Personalized Recommendations</h3>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {recommendations.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
