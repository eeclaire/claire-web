import { work, companies } from "../data/work.ts";
import { groupBy } from "lodash";
import Job from "./Job.tsx";
import { Anchor, Card, useComputedColorScheme } from "@mantine/core";
import type { CompanyName } from "../types.tsx";

export default function Portfolio() {
  const jobs = groupBy(work, "job.name");
  const computedColorScheme = useComputedColorScheme('light');
  return (
    <>
      {
        Object.keys(jobs).map((company) => (
          <Card key={company} shadow="md" variant="light" mt="xl">
            <Anchor
              size="xl"
              c={computedColorScheme === "light" ? "grayUme.5" : "grayUme.3"}
              fw={700}
              pb="md"
              href={companies[company as CompanyName].url}
            >
              {company}
            </Anchor>
            <Job projects={jobs[company]}></Job>
          </Card>
        ))
      }
    </>
  )
};
