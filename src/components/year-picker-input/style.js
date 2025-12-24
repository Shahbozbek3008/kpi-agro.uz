import styled from "@emotion/styled";
import { YearPickerInput } from "@mantine/dates";

export const MantineYearPicker = styled(YearPickerInput)`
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
