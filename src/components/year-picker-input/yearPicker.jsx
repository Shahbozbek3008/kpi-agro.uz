import { Controller } from "react-hook-form";
import { MantineYearPicker } from "./style";

export const YearPickerContainer = ({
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
        defaultValue={new Date()}
        render={({ field, formState: { errors } }) => (
          <MantineYearPicker
            {...field}
            {...props}
            label={label || ""}
            clearable
            placeholder={placeholder || "Танланг"}
            disabled={disabled}
            error={errors[name] ? errors[name]?.message : ""}
            mx="auto"
            locale="uz"
          />
        )}
      />
    </>
  );
};
