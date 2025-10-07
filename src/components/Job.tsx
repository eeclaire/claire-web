import type { Project } from "../types"
import { em, Grid, Stack, Text, Container, Pill } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";


interface JobProps {
  projects: Project[]
}

function projectTags(project: Project) {
  return (
    project.tags.map(tag => (
      <Pill bg="ume.9" c="grayUme.0" fw={700} mr="xs" key={tag}>{tag}</Pill>
    ))
  )
}


export default function Job({ projects }: JobProps) {
  const isSmall = useMediaQuery(`(max-width: ${em(750)})`);
  return (
    <Stack gap="xl">
      {projects.map((project, index) => (
        <Grid key={index}>
          <Grid.Col span={isSmall? 12: 10}>
            <Text c="grayUme.8">{project.description}</Text>
          </Grid.Col>
          {
            isSmall ? (
              <Container>{projectTags(project)}</Container>
            ) : (
              <Grid.Col span={2}>{projectTags(project)}</Grid.Col>
            )
          }
        </Grid>
      ))}
    </Stack>
  )
};
