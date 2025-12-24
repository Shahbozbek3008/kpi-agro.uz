import { Tabs } from "@mantine/core";
import PropTypes from "prop-types";

export const TabLayout = ({ children, value, setValue }) => {
  return (
    <Tabs color="#924FE8" defaultValue="ministry" onChange={setValue} my="xl">
      <Tabs.List justify="flex-end">
        <Tabs.Tab value="ministry">Vazifalar</Tabs.Tab>
        <Tabs.Tab value="structure">Struktura</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value={value} pt="xs">
        {children}
      </Tabs.Panel>
    </Tabs>
  );
};

TabLayout.propTypes = {
  value: PropTypes.string.isRequired,
  setValue: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};
