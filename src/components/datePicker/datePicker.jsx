import { Controller } from "react-hook-form";
import { MantineYearPicker } from "./style";
import dayjs from "dayjs";

export const DatePickerContainer = ({
  control,
  name,
  label,
  placeholder,
  disabled = false,
  ...props
}) => {
  return (
    <>
      <Controller
        name={name}
        control={control}
        {...props}
        // defaultValue={new Date()}
        render={({ field, fieldState: { invalid, error } }) => (
          <MantineYearPicker
            {...field}
            {...props}
            label={label || ""}
            radius={8}
            // settings={{ locale: 'ru' }}
            placeholder={placeholder || "Танланг"}
            disabled={disabled}
            valueFormat="YYYY-MM-DD"
            format="YYYY-MM-DD"
            // onChange={(e) => {
            //   console.log(e);
            //   return e;
            // }}
            value={field?.value}
            error={invalid ? error.message : ""}
            styles={{
              rightSection: invalid
                ? {
                    border: "0.795144px solid #fa5252 !important",
                    borderLeftColor: "transparent !important",
                  }
                : undefined,
            }}
            mx="auto"
            locale="uz"
          />
        )}
      />
    </>
  );
};
