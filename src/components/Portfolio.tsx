import { work, companies } from "../data/work.ts";
import { groupBy } from "lodash";
import Job from "./Job.tsx";
import { Anchor, Card } from "@mantine/core";
import type { CompanyName } from "../types.tsx";

export default function Portfolio() {
  const jobs = groupBy(work, "job.name");
  return (
    <>
      {
        Object.keys(jobs).map((company) => (
          <Card key={company} shadow="md" bg="ume.1" mt="xl">
            <Anchor size="xl" c="grayUme.7" fw={700} pb="md" href={companies[company as CompanyName].url}>
              {company}
            </Anchor>
            <Job projects={jobs[company]}></Job>
          </Card>
        ))
      }
    </>
  )
};
