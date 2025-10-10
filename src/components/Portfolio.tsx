import { useState } from "react";
import { Anchor, Card, Flex, useComputedColorScheme } from "@mantine/core";
import { groupBy } from "lodash";
import TagSelect from "./TagSelect.tsx";
import Job from "./Job.tsx";
import { companies, work } from "../data/work.ts";
import type { CompanyName, Project } from "../types.tsx";

export default function Portfolio() {
  const [tags, setTags] = useState<string[]>([]);
  const [jobs, setJobs] = useState<Record<CompanyName, Project[]>>(groupBy(work, "job.name") as Record<CompanyName, Project[]>);

  const computedColorScheme = useComputedColorScheme('light');

  function getFilteredWork(selectedTags: string[]) {
    let selectedJobs;
    if (selectedTags.length === 0) {
      selectedJobs = groupBy(work, "job.name");
    } else {
      const filteredWork: Project[] = [];
      work.forEach((project) => {
        if ((project.tags.filter(tag => selectedTags.includes(tag))).length > 0) {
          filteredWork.push(project)
        }
      })
      selectedJobs = groupBy(filteredWork, "job.name");
    }
    setJobs(selectedJobs as Record<CompanyName, Project[]>);
    setTags(selectedTags);
  }

  return (
    <>
      <Flex justify="flex-end">
        <TagSelect selectedTags={tags} onTagsChange={(tags) => getFilteredWork(tags)}></TagSelect>
      </Flex>
      {
        Object.keys(jobs).map((company) => (
          <Card key={company} shadow="md" variant="light" mt="xl">
            <Anchor
              size="xl"
              c={computedColorScheme === "light" ? "grayUme.5" : "grayUme.3"}
              ta="center"
              fw={700}
              pb="md"
              href={companies[company as CompanyName].url}
            >
              {company}
            </Anchor>
            <Job projects={jobs[company as CompanyName]}></Job>
          </Card>
        ))
      }
    </>
  )
};
