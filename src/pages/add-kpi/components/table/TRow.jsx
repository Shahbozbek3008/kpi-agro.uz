import { TableRow } from "@/styles/style";
import React, { Fragment, useState } from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { TableRowSub, Tr, UploadButton } from "./style";
import { FaPlus } from "react-icons/fa6";
import Button from "@/components/Button";
import { Input } from "@/components/input";
import { SelectContainer } from "@/components/select";
import { option } from "../hooks/constant";
import { DatePickerContainer } from "@/components/datePicker";
import { TextareaComponent } from "@/components/textarea";
import IconEdit from "@/assets/icons/pencil.svg?react";
import { MdOutlineDelete } from "react-icons/md";
import {
  ActionIcon,
  Avatar,
  FileButton,
  MultiSelect,
  NumberInput,
  Popover,
  Tooltip,
} from "@mantine/core";
import UploadIcon from "@/assets/icons/upload.svg?react";
import { AiOutlinePlus } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import FileUpload from "@/components/fileUpload";
import useDeleteKpi from "../hooks/useDeleteKpi";
import { deleteAllRequest } from "@/shared/modules/deleteAllRequest";
import { useQuery } from "@tanstack/react-query";
import { notifications } from "@mantine/notifications";

export default function TRow({ index, item, userSelectOptions, deleteKpi }) {
  const { control, watch } = useFormContext();
  const [rowId, setRowId] = useState(null);
  const baseURL = import.meta.env.VITE_API_BASE_URL;
  const { mutate, mutateForSub } = useDeleteKpi();

  const {
    fields: subKpi,
    append: subAppend,
    remove: subRemove,
  } = useFieldArray({
    control,
    name: `kpiData.${index}.subs`,
  });

  const deleteKpifunc = () => {
    if (
      item.kpi_id === undefined ||
      item.kpi_id === "undefined" ||
      item.kpi_id === null
    ) {
      deleteKpi(index);
    } else {
      mutate(item.kpi_id, {
        onSuccess: () => {
          deleteKpi(index);
          notifications.show({
            title: "Success",
            message: `Vazifa muvaffaqiyatli o'chirildi!`,
            color: "teal",
          });
        },
        onError: (err) => {
          notifications.show({
            title: "Error",
            message: JSON.stringify(err?.response?.data?.detail),
            color: "red",
          });
        },
      });
    }
  };
  const deleteSubKpifunc = (id, i) => {
    if (id === undefined || id === "undefined" || id === null) {
      subRemove(i);
    } else {
      mutateForSub(id, {
        onSuccess: () => {
          subRemove(i);
          notifications.show({
            title: "Success",
            message: `Sub vazifa muvaffaqiyatli o'chirildi!`,
            color: "teal",
          });
        },
        onError: (err) => {
          notifications.show({
            title: "Error",
            message: JSON.stringify(err?.response?.data?.detail),
            color: "red",
          });
        },
      });
    }
  };

  return (
    <Fragment>
      <TableRow>
        {/* <td>
          <input type="checkbox" />
        </td> */}
        <td>{index + 1}</td>
        <td>
          <TextareaComponent
            className={"textarea-css"}
            control={control}
            name={`kpiData[${index}].name`}
          />
        </td>
        <td>
          <SelectContainer
            control={control}
            name={`kpiData[${index}].unit`}
            data={option}
          />
        </td>
        <td>
          <Input
            control={control}
            type="number"
            // component={NumberInput}
            // hideControls
            name={`kpiData[${index}].plan`}
          />
        </td>

        <td>
          <Input
            control={control}
            type="number"
            name={`kpiData[${index}].weight`}
          />
        </td>
        <td>
          <DatePickerContainer
            control={control}
            name={`kpiData[${index}].deadline`}
            defaultValue="2024-03-28T19:00:00Z"
          />
        </td>
        <td>
          <TextareaComponent
            className={"textarea-css"}
            control={control}
            name={`kpiData[${index}].description`}
          />
        </td>
        <td>
          <FileUpload control={control} name={`kpiData[${index}].basis`} />
        </td>
        <td>
          <Popover width={300} position="bottom-end" withArrow shadow="md">
            <Popover.Target>
              <Avatar.Group>
                {watch(`kpiData[${index}].performers`)?.length > 0 &&
                userSelectOptions.length > 0 ? (
                  <Avatar
                    style={{ height: "auto" }}
                    size={"md"}
                    src={
                      baseURL +
                      userSelectOptions?.filter((item) =>
                        watch(`kpiData[${index}].performers`)?.includes(
                          item.value
                        )
                      )[0]?.image
                    }
                    w={38}
                    mah={38}
                  />
                ) : null}
                {/* <Avatar src="https://picsum.photos/300" /> */}
                {watch(`kpiData[${index}].performers`)?.length > 1 && (
                  <Avatar>
                    +{watch(`kpiData[${index}].performers`)?.length - 1}
                  </Avatar>
                )}

                <Avatar size={"md"}>
                  <AiOutlinePlus />
                </Avatar>
              </Avatar.Group>
            </Popover.Target>
            <Popover.Dropdown>
              <Controller
                control={control}
                name={`kpiData[${index}].performers`}
                render={({ field, formState: { errors } }) => (
                  <MultiSelect
                    {...field}
                    name={`kpiData[${index}].performers`}
                    leftSection={<CiSearch />}
                    placeholder="tanlang"
                    data={userSelectOptions}
                    searchable
                    comboboxProps={{ withinPortal: false }}
                  />
                )}
              />
            </Popover.Dropdown>
          </Popover>
        </td>
        <td>
          <ActionIcon
            onClick={deleteKpifunc}
            style={{ background: "transparent" }}
          >
            <MdOutlineDelete
              color="var(--text-status-destructive)"
              width={24}
              height={24}
              size={24}
            />
          </ActionIcon>
        </td>
      </TableRow>
      {subKpi?.length > 0
        ? subKpi?.map((itm, i) => (
            <TableRowSub key={itm.id}>
              <td>
                {index + 1}.{i + 1}
              </td>
              <td>
                <TextareaComponent
                  className={"textarea-css"}
                  control={control}
                  name={`kpiData[${index}].subs[${i}].name`}
                />
                {/* <Input control={control} /> */}
              </td>
              <td>
                <SelectContainer
                  control={control}
                  name={`kpiData[${index}].subs[${i}].unit`}
                  data={option}
                />
              </td>
              <td>
                <Input
                  control={control}
                  name={`kpiData[${index}].subs[${i}].plan`}
                />
              </td>
              
              <td>
                <Input
                  control={control}
                  name={`kpiData[${index}].subs[${i}].weight`}
                />
              </td>
              <td>
                <DatePickerContainer
                  control={control}
                  name={`kpiData[${index}].subs[${i}].deadline`}
                />
              </td>
              <td>
                <TextareaComponent
                  className={"textarea-css"}
                  control={control}
                  name={`kpiData[${index}].subs[${i}].description`}
                />
              </td>
              <td>
                <FileUpload
                  control={control}
                  name={`kpiData[${index}].subs[${i}].basis`}
                />
              </td>
              <td>
                <Popover
                  width={300}
                  position="bottom-end"
                  withArrow
                  shadow="md"
                >
                  <Popover.Target>
                    <Avatar.Group>
                      {watch(`kpiData[${index}].subs[${i}].performers`)
                        ?.length > 0 ? (
                        <Avatar
                          style={{ height: "auto" }}
                          size={"md"}
                          src={
                            baseURL +
                            userSelectOptions?.filter((item) =>
                              watch(
                                `kpiData[${index}].subs[${i}].performers`
                              )?.includes(item.value)
                            )[0]?.image
                          }
                          w={38}
                          mah={38}
                        />
                      ) : null}
                      {/* <Avatar src="https://picsum.photos/300" /> */}
                      {watch(`kpiData[${index}].subs[${i}].performers`)
                        ?.length > 1 && (
                        <Avatar>
                          +
                          {watch(`kpiData[${index}].subs[${i}].performers`)
                            ?.length - 1}
                        </Avatar>
                      )}
                      <Avatar>
                        <AiOutlinePlus />
                      </Avatar>
                    </Avatar.Group>
                  </Popover.Target>
                  <Popover.Dropdown>
                    <Controller
                      control={control}
                      name={`kpiData[${index}].subs[${i}].performers`}
                      render={({ field, formState: { errors } }) => (
                        <MultiSelect
                          {...field}
                          name={`kpiData[${index}].subs[${i}].performers`}
                          leftSection={<CiSearch />}
                          placeholder="tanlang"
                          data={userSelectOptions}
                          searchable
                          comboboxProps={{ withinPortal: false }}
                        />
                      )}
                    />
                  </Popover.Dropdown>
                </Popover>
              </td>
              <td>
                <ActionIcon
                  style={{ background: "transparent" }}
                  onClick={() => deleteSubKpifunc(itm.kpi_id, i)}
                >
                  <MdOutlineDelete
                    color="var(--text-status-destructive)"
                    width={24}
                    height={24}
                    size={24}
                  />
                </ActionIcon>
              </td>
            </TableRowSub>
          ))
        : null}
      <Tr>
        <td colSpan={11}>
          <Button
            backgroundcolor={"transparent"}
            bordercolor={"transparent"}
            text={"Subvazifa qo‘shish"}
            textcolor={"#14151A"}
            typebutton="button"
            onclickbutton={() =>
              subAppend({
                name: "",
                unit: "",
                deadline: "",
                plan: "",
                weight: "",
                description: "",
                performers: [],
                basis_file: null,
              })
            }
            // width={"200px"}
            className={"create-btn"}
            icon={<FaPlus />}
          />
        </td>
      </Tr>
    </Fragment>
  );
}
