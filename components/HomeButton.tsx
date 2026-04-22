"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BackButton() {
    return (
        <Link href="/">
            <Button variant="outline" size="icon" className="rounded-full" aria-label="На главную">
                <ArrowLeft className="h-5 w-5" />
            </Button>
        </Link>
    );
}