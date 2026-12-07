"use client";

import { useMemo, useState } from "react";
import type { ProjectItem, ProjectSector } from "@/types/domain";
import { FilterTabs, type FilterOption } from "@/components/ui/FilterTabs";
import { ProjectCard } from "@/components/domain/ProjectCard";

type SectorFilterValue = "ALL" | ProjectSector;

interface ProjectsExplorerProps {
  readonly projects: readonly ProjectItem[];
  readonly sectors: readonly ProjectSector[];
}

export function ProjectsExplorer({ projects, sectors }: ProjectsExplorerProps) {
  const [activeSector, setActiveSector] = useState<SectorFilterValue>("ALL");

  const filterOptions = useMemo<readonly FilterOption<SectorFilterValue>[]>(() => {
    const sectorOptions = sectors.map((sector) => ({
      value: sector as SectorFilterValue,
      label: sector,
      count: projects.filter((p) => p.sector === sector).length,
    }));

    return [{ value: "ALL", label: "Tüm Sektörler", count: projects.length }, ...sectorOptions];
  }, [projects, sectors]);

  const filteredProjects = useMemo(() => {
    if (activeSector === "ALL") return projects;
    return projects.filter((project) => project.sector === activeSector);
  }, [activeSector, projects]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-6 border-b border-hairline">
        <FilterTabs
          options={filterOptions}
          activeValue={activeSector}
          onChange={setActiveSector}
          ariaLabel="Sektöre göre projeleri filtrele"
        />
        <p className="tabular-meta text-xs text-ink-500 shrink-0">
          Gösterilen kayıt: {filteredProjects.length} / {projects.length}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
