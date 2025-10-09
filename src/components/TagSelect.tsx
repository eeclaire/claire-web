import { Box, MultiSelect } from "@mantine/core";
import { tags } from "../types.tsx";
import classes from "./TagSelect.module.css";


interface TagSelectProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
}

export default function TagSelect({selectedTags, onTagsChange}: TagSelectProps) {
  return (
    <Box>
      <MultiSelect
        placeholder="Pick Tags"
        data={tags}
        value={selectedTags}
        onChange={onTagsChange}
        comboboxProps={{shadow: 'md'}}
        classNames={{pill: classes.pill}}
        clearable
        searchable
        hidePickedOptions
        miw="320"
      ></MultiSelect>
    </Box>
  )
}
