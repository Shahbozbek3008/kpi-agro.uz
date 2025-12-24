import { UploadButton } from "@/pages/add-kpi/components/table/style";
import { FileButton, Tooltip } from "@mantine/core";
import React, { useEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";
import UploadIcon from "@/assets/icons/upload.svg?react";
import { useQuery } from "@tanstack/react-query";
import { postAllRequest } from "@/shared/modules/postAllRequiest";

export default function FileUpload(props) {
  const { watch, setValue } = useFormContext();


  useQuery(
    ["get_file_info", watch(props?.name)?.name],
    () =>
      postAllRequest(
        `/files/create/`,
        { file: watch(props?.name) },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      ),
    {
      select: (res) => {
        return res?.data;
      },
      onSuccess: (res) => {
        setValue(`${props?.name}_file`, res?.file);
      },
      onError: (err) => {
        console.log(err);
      },
      enabled: watch(props?.name)?.type==="application/pdf",
    }
  );



  return (
    <Controller
      {...props}
      render={({ field, formState: { errors } }) => (
        <FileButton  {...field} accept="application/pdf"  >
          {(props) => (
            <Tooltip label={field.value ? field.value?.name : "faylni yuklang"}>
              <UploadButton type="button" {...props}>
                <UploadIcon /> .pdf
              </UploadButton>
            </Tooltip>
          )}
        </FileButton>
      )}
    />
  );
}
