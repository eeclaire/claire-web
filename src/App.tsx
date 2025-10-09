
import './App.css'
import '@mantine/core/styles.css';
import { colorsTuple, createTheme, MantineProvider, Text, virtualColor } from '@mantine/core';
import HomePage from "./homepage.tsx";

const theme = createTheme({
  primaryColor: 'ume',
  colors: {
    umeLightText: colorsTuple("#e6cbd7"),
    umeDarkText: colorsTuple("#783a55"),
    ume:[
      "#fbeef4",
      "#f2dae4",
      "#e7b0c8",
      "#dd84ab",
      "#d46092",
      "#cf4982",
      "#ce3e7b",
      "#b63169",
      "#a3295d",
      "#801b48"

    ],
    grayUme: [
      "#f7eef2",
      "#e6cbd7",
      "#d5a9bc",
      "#c587a1",
      "#b46486",
      "#9b4b6d",
      "#783a55",
      "#562a3c",
      "#341924",
      "#11080c"
    ],
    defaultText: virtualColor({
      name: 'defaultText',
      light: 'umeDarkText',
      dark: 'umeLightText',
    }),
  },
  autoContrast: true,
  defaultRadius: 'md',
  components: {
    Text: Text.extend({
      defaultProps: {
        c: 'defaultText',
        ta: 'left',
      },
    }),
  },
})

function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="auto">
      <HomePage />
    </MantineProvider>
  );
}

export default App
