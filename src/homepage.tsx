import { Space, Text } from "@mantine/core";
import Portfolio from "./components/Portfolio.tsx";
import Header from "./components/Header.tsx";
import { useState } from "react";
import type { Lang } from "./types.tsx";



export default function HomePage() {
  const [lang, setLang] = useState("en" as Lang);


  return (
    <>
      <Header lang={lang} changeLang={(lang: string) => {setLang(lang as Lang)}} ></Header>
      <Space h="xl"></Space>
      <Text size="lg" ta="left" c="defaultText">{lang === "en" ? "Here's some work I've done:" : "Voici mon CV:" }</Text>
      <Portfolio></Portfolio>
    </>

  )
};