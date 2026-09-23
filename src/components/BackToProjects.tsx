import { ArrowLeft } from "lucide-react";

interface BackToProjectsProps {
    className?: string;
    projectId?: string;
}

export const BackToProjects = ({ className = "", projectId }: BackToProjectsProps) => {
    let backLink = projectId ? `/notes/${projectId}` : "/notes";

    return (
        <a
            href={backLink}
            className={`inline-flex items-center text-foreground/60 hover:text-foreground mb-8 md:mb-12 transition-colors group ${className}`}
        >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Notes
        </a>
    );
};
