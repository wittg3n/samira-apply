
"use client";

import * as React from "react";
import type { Formation } from "@/app/types/formation";
import { FilterControls } from "@/components/filter-controls";
import { FormationCard } from "@/components/formation-card";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const ITEMS_PER_PAGE = 12;

export default function Home() {
  const [formations, setFormations] = React.useState<Formation[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [selectedUniversities, setSelectedUniversities] = React.useState<string[]>([]);
  const [currentPage, setCurrentPage] = React.useState(1);

  React.useEffect(() => {
    fetch("/formations.json")
      .then((res) => res.json())
      .then((data) => {
        setFormations(data);
      });
  }, []);

  const uniqueTags = React.useMemo(() => {
    const tags = new Set<string>();
    formations.forEach((f) => f.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [formations]);

  const uniqueUniversities = React.useMemo(() => {
    const universities = new Set<string>();
    formations.forEach((f) => universities.add(f.university));
    return Array.from(universities).sort();
  }, [formations]);

  const filteredFormations = React.useMemo(() => {
    return formations
      .filter((f) =>
        f.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(
        (f) =>
          selectedTags.length === 0 ||
          selectedTags.every((tag) => f.tags.includes(tag))
      )
      .filter(
        (f) =>
          selectedUniversities.length === 0 ||
          selectedUniversities.includes(f.university)
      );
  }, [formations, searchQuery, selectedTags, selectedUniversities]);

  const totalPages = Math.ceil(filteredFormations.length / ITEMS_PER_PAGE);

  const paginatedFormations = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredFormations.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredFormations, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  
  const getPaginationItems = () => {
    const items: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(i);
      }
    } else {
      items.push(1);
      if (currentPage > 3) {
        items.push('ellipsis');
      }
      let start = Math.max(2, currentPage - 1);
      let end = Math.min(totalPages - 1, currentPage + 1);

      if (currentPage <= 2) {
        end = 3;
      }
      if (currentPage >= totalPages - 1) {
        start = totalPages - 2;
      }
      
      for (let i = start; i <= end; i++) {
        items.push(i);
      }
      if (currentPage < totalPages - 2) {
        items.push('ellipsis');
      }
      items.push(totalPages);
    }
    return items;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight text-primary">
          Formation Finder
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Explorez des milliers de formations universitaires pour trouver celle qui vous correspond.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-8">
        <aside className="lg:col-span-1 mb-8 lg:mb-0">
          <FilterControls
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            tags={uniqueTags}
            selectedTags={selectedTags}
            onTagChange={setSelectedTags}
            universities={uniqueUniversities}
            selectedUniversities={selectedUniversities}
            onUniversityChange={setSelectedUniversities}
          />
        </aside>
        <main className="lg:col-span-3">
          <div className="mb-6 text-sm text-muted-foreground">
            Affichage de <span className="font-semibold text-foreground">{paginatedFormations.length}</span> formations sur <span className="font-semibold text-foreground">{filteredFormations.length}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paginatedFormations.map((formation, index) => (
              <FormationCard key={`${formation.link}-${index}`} formation={formation} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center">
               <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1)}} 
                      className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                    />
                  </PaginationItem>
                  {getPaginationItems().map((item, index) => (
                     <PaginationItem key={index}>
                       {item === 'ellipsis' ? (
                         <PaginationEllipsis />
                       ) : (
                         <PaginationLink 
                           href="#" 
                           onClick={(e) => { e.preventDefault(); handlePageChange(item)}} 
                           isActive={currentPage === item}
                         >
                           {item}
                         </PaginationLink>
                       )}
                     </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1)}} 
                      className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
