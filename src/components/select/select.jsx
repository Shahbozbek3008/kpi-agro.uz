import { Controller } from "react-hook-form";
import { FormGroupProvider, MantineSelect } from "./style";

export const SelectContainer = ({
  control,
  data = [],
  name,
  label,
  placeholder,
  defaultValue,
  disabled = false,
  searchable = true,
  onChange,
  clearable,
  ...props
}) => {
  return (
    <>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue ?? null}
        render={({ field, fieldState: { invalid, error } }) => (
          <FormGroupProvider>
            <MantineSelect
              {...field}
              {...props}
              data={data || []}
              label={label || ""}
              searchable={searchable}
              nothingfound="Нет вариантов"
              clearable={clearable || false}
              onChange={(e) => {
                field.onChange(e);
                onChange && onChange();
              }}
              placeholder={placeholder || "Танланг"}
              disabled={disabled}
              error={invalid ? error.message : ""}
              styles={{
                root: {
                  width: "100%",
                },
                // wrapper:
                //   ? {
                //       border: "0.795144px solid #fa5252 !important",
                //       borderLeftColor: "transparent !important",
                //     }
                //   : undefined,
              }}
            />
          </FormGroupProvider>
        )}
      />
    </>
  );
};
