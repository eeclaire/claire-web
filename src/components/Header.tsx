import { Anchor, Divider, Group, SegmentedControl, Text } from "@mantine/core";
import type { Lang } from "../types.tsx";
import classes from "./Header.module.css";


interface HeaderProps {
  lang: Lang;
  changeLang: (lang: string) => void;
}

export default function Header({ lang, changeLang }: HeaderProps) {
  const links = [
    { url: "https://github.com/eeclaire", label: "GitHub" },
    { url: "https://www.linkedin.com/in/eeclaire/", label: "LinkedIn" },
  ]
  const headerTextColor = "ume";
  return (
    <>
      <Group justify="space-between">
        <Text c={headerTextColor} className={classes.text}>
          {lang === "en" ? "Hi 👋 I'm Claire." : "Coucou 👋 moi, c'est Claire." }
        </Text>
        <Group justify="flex-end">
          {
            links.map((item, ) => (
              <Anchor href={item.url} key={item.label} c={headerTextColor}>{item.label}</Anchor>
            ))
          }
          <SegmentedControl ml="md"
            value={lang}
            onChange={changeLang}
            data={[
              { label: "en ", value: "en" },
              { label: "fr ", value: "fr" },
            ]}
            color="ume"
          />
        </Group>
      </Group>
      <Divider color="ume" my="lg"></Divider>
    </>
  )
};