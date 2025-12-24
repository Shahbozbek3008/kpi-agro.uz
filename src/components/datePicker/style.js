import styled from "@emotion/styled";
import { DateInput } from "@mantine/dates";

export const MantineYearPicker = styled(DateInput)`
  width: 100%;
  min-width: 100%;

  label {
    margin: 5px 0;
    font-family: "Inter", sans-serif;
    color: #60676d;
    font-size: 16px;
    font-weight: 500;
  }
`;
