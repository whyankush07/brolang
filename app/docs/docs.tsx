'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import DocumentationGrid from './docsComponents/DocsGrid';
import { documentationSections } from './docsComponents/CodeDocuments';

export default function DocumentationPage() {

    return (
        <div className={cn(
            'min-h-screen font-satoshi antialiased',
            'bg-[#FDFDF9] dark:bg-[#060606]',
            'pt-32 pb-16'
        )}>
            <div className="w-full max-w-[1400px] mx-auto px-4 mb-12 space-y-10">
                <div>
                    <h1 className="text-3xl font-bold mb-3 text-[#1F2937] dark:text-[#E5E7EB]">
                        Brolang docs
                    </h1>
                    <p className="text-[#4B5563] dark:text-[#9CA3AF] max-w-2xl">
                        Brolang is a small language you can read out loud. Programs run in the browser, so you do not need an account, a database, or a separate compiler service.
                    </p>
                </div>

                <h2 className="text-xl font-bold text-[#1F2937] dark:text-[#E5E7EB]">
                    Examples
                </h2>
            </div>
            <DocumentationGrid
                sections={documentationSections}
                columns={3}
            />
        </div>
    );
};
