import React from 'react';
import { ProductVariant } from '@/types';
import { cn } from '@/lib/utils';

interface VariantSelectorProps {
    variants: ProductVariant[];
    selectedVariants: Record<string, string>;
    onSelect: (variantName: string, option: string) => void;
}

export function VariantSelector({ variants, selectedVariants, onSelect }: VariantSelectorProps) {
    if (!variants || variants.length === 0) return null;

    return (
        <div className="space-y-6">
            {variants.map((variant) => (
                <div key={variant.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-gray-900">{variant.name}</h4>
                        <span className="text-sm text-gray-500">{selectedVariants[variant.name]}</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {variant.options.map((option) => {
                            const isSelected = selectedVariants[variant.name] === option;

                            // If it's a color variant, we might want to render actual colors (mocked here based on generic names)
                            const isColorName = variant.name.toLowerCase() === 'color';

                            const getColorCode = (colorName: string) => {
                                const map: Record<string, string> = {
                                    'Midnight Black': '#1a1a1a',
                                    'Matte Black': '#2a2a2a',
                                    'Rose Gold': '#b76e79',
                                    'Ocean Blue': '#0066cc',
                                    'Pearl White': '#f8f9fa',
                                    'Silver': '#c0c0c0',
                                    'Space Gray': '#4a4a4a'
                                };
                                return map[colorName] || '#dddddd';
                            };

                            return (
                                <button
                                    key={option}
                                    onClick={() => onSelect(variant.name, option)}
                                    className={cn(
                                        "relative flex items-center justify-center rounded-md border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2",
                                        isColorName
                                            ? "h-12 w-12 rounded-full border-2 p-1" // Color swatches
                                            : "h-12 px-5 py-3", // Text buttons
                                        isSelected
                                            ? "border-gray-900 text-gray-900 bg-gray-50"
                                            : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50 bg-white"
                                    )}
                                    aria-label={`Select ${variant.name} ${option}`}
                                >
                                    {isColorName ? (
                                        <span
                                            className="h-full w-full rounded-full border border-gray-100"
                                            style={{ backgroundColor: getColorCode(option) }}
                                        />
                                    ) : (
                                        <span>{option}</span>
                                    )}

                                    {/* Selected check ring for colors */}
                                    {isSelected && isColorName && (
                                        <span className="absolute -inset-1 rounded-full border-2 border-gray-900" />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
    );
}
