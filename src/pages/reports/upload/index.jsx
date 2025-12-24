import { SelectContainer } from "@/components/select";
import useData from "./hooks/useData";
import { Button } from "@mantine/core";
import IconXls from "@/assets/icons/reports/tail-icon.svg?react";
import { ReportsWrapper } from "./reports";

export default function ReportsUpload({ form, formatedData, data }) {
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  const quarter = ["1-chorak", "2-chorak", "3-chorak"];
  const section = ["Xodim kesimida", "Korxona kesimida", "Vazifa kesimida"];
  return (
    <ReportsWrapper>
      <div className="wrapSelect">
        <form className="selects">
          {/* <SelectContainer
            control={form.control}
            name={"quarter"}
            data={quarter}
            defaultValue={quarter[0]}
          /> */}
          {/* <SelectContainer
            control={form.control}
            name={"section"}
            data={section}
            defaultValue={section[0]}
          /> */}
          <SelectContainer
            control={form?.control}
            name={"fullName"}
            data={formatedData}
          />
        </form>

        <Button
          component="a"
          href={baseURL + data?.excel?.excel_file}
          color="var(--background-surface-success-accent)"
          rightSection={<IconXls />}
        >
          Hisobotni yuklab olish
        </Button>
      </div>
    </ReportsWrapper>
  );
}
