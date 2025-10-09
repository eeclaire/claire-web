import type { Project } from "../types"
import { em, Badge, Container, Grid, Stack, Text } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";


interface JobProps {
  projects: Project[]
}

function projectTags(project: Project) {
  return (
    project.tags.map(tag => (
      <Badge mr="xs" key={tag}>{tag}</Badge>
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
            <Text>{project.description}</Text>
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
