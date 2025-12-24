/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { Grid, FileButton, Button as ButtonFile, Image } from "@mantine/core";
import { ButtonWrapper, Form, UploadWrapper } from "./style";
import {
  COMPANY,
  FULLNAME,
  POSITION,
  PASSWORD,
  USERNAME,
} from "../../hooks/constants";
import { Input } from "@/components/input";
import { FaCheck } from "react-icons/fa6";
import FakeImg from "@/assets/images/fakeImg.png";
import useCreate from "../../hooks/useCreate";
import { Spinner } from "@/components/spinner";
import Button from "@/components/Button";
import { useReset } from "../../hooks/useReset";

export default function CreateForm({ onClose, row }) {
  const { form, onSubmit, files, setFiles, isLoading } = useCreate({
    onClose,
    row,
  });
  const { isFetching } = useReset({
    row,
    reset: form.reset,
    setFiles,
  });

  const inputProps = {
    control: form.control,
    size: "sm",
    withAsterisk: true,
  };

  return (
    <Form onSubmit={form.handleSubmit(onSubmit)}>
      <Grid gutter={24}>
        <Grid.Col span={{ base: 12 }}>
          {row?.id && isFetching ? (
            <Spinner isLoading={isFetching} />
          ) : (
            <UploadWrapper>
              <Image
                width={100}
                miw={100}
                maw={100}
                mih={100}
                height={"auto"}
                radius={12}
                src={
                  typeof files === "string" && files
                    ? files
                    : typeof files === "object" && files
                    ? URL.createObjectURL(files)
                    : FakeImg
                }
              />
              <FileButton onChange={setFiles} accept="image/png,image/jpeg">
                {(props) => (
                  <ButtonFile
                    variant="default"
                    radius={8}
                    style={{ color: "var(--text-base-primary)" }}
                    {...props}
                  >
                    Rasm yuklash
                  </ButtonFile>
                )}
              </FileButton>
            </UploadWrapper>
          )}
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
          <Input
            name={FULLNAME}
            label={"F.I.Sh."}
            placeholder={"F.I.Sh."}
            {...inputProps}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
          <Input
            name={COMPANY}
            label={"Tashkilot nomi"}
            placeholder={"Tashkilot nomi"}
            {...inputProps}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
          <Input
            name={POSITION}
            label={"Lavozimi"}
            placeholder={"Lavozimi"}
            {...inputProps}
          />
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
          <Input
            name={USERNAME}
            label={"Login"}
            placeholder={"Login"}
            {...inputProps}
          />
        </Grid.Col>
        {row?.id ? null : (
          <Grid.Col span={{ base: 12, md: 6, lg: 4 }}>
            <Input
              name={PASSWORD}
              label={"Parol"}
              placeholder={"Parol"}
              {...inputProps}
            />
          </Grid.Col>
        )}

        <Grid.Col span={{ base: 12 }}>
          <ButtonWrapper>
            <Button
              backgroundcolor={
                "var(--background-surface-success-accent, #26BD6C)"
              }
              bordercolor={"var(--background-surface-success-accent, #26BD6C)"}
              text={"Saqlash"}
              textcolor={"#fff"}
              typebutton="submit"
              width={"200px"}
              icon={<FaCheck />}
            />
          </ButtonWrapper>
        </Grid.Col>
      </Grid>
      {isLoading && <Spinner isLoading={isLoading} />}
    </Form>
  );
}
