import { FormGroupProvider, MantinePasswordInput } from "./style";
import { Controller } from "react-hook-form";

export const TextareaComponent = ({ control, ...props }) => {
  return (
    <>
      <Controller
        control={control}
        name={props.name}
        {...props}
        render={({
          field: { onChange, onBlur, value, name, ref },

          fieldState: { invalid, error },
        }) => {
          
          return (
            <FormGroupProvider>
              <MantinePasswordInput
                {...props}
                id={name}
                value={value || ""}
                onBlur={onBlur} // notify when input is touched
                onChange={onChange} // send value to hook form
                onWheel={(e) => e.target.blur()}
                ref={ref}
                error={invalid ? error.message : ""}
                styles={{
                  rightSection: invalid
                    ? {
                        border: "0.795144px solid #fa5252 !important",
                        borderLeftColor: "transparent !important",
                      }
                    : undefined,
                }}
              />
            </FormGroupProvider>
          );
        }}
      />
    </>
  );
};
