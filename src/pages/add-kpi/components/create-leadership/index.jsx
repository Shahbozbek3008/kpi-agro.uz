import { Container } from "@/styles/style";
import React from "react";
import { ButtonWrap, Content, H3 } from "./style";
import { CustomTable } from "@/components/table";
import useCreateHooks from "../hooks/useCreateHooks";
import { LoadingOverlay } from "@mantine/core";
import TableComp from "../table";
import Button from "@/components/Button";
import { FaPlus, FaCheck } from "react-icons/fa6";
import { FormProvider } from "react-hook-form";
import { Form } from "@/pages/auth/style";
import { useNavigate } from "react-router-dom";
import { CardLeadershipNoClick } from "@/components/cards/card-leadership/card";

export default function CreateKpiLeadership() {
  const navigate = useNavigate();
  const {
    userData,
    isLoading,
    onClickField,
    form,
    kpiFields,
    onSubmit,
    userSelectOptions,
    buttonLoading,
    kpiRemove,
  } = useCreateHooks();
  return (
    <Container>
      <LoadingOverlay
        visible={isLoading}
        zIndex={9999}
        loaderProps={{ variant: "bars" }}
      />
      <Content>
        <CardLeadershipNoClick item={userData} />
        <H3>Bajarilishi kerak bo‘lgan ishlar ro‘yhati</H3>

        <FormProvider {...form}>
          <Form onSubmit={form.handleSubmit(onSubmit)}>
            <TableComp
              data={kpiFields}
              userSelectOptions={userSelectOptions}
              deleteKpi={kpiRemove}
            />
            <ButtonWrap>
              <Button
                backgroundcolor={
                  "var(--background-surface-success-accent, #26BD6C)"
                }
                bordercolor={
                  "var(--background-surface-success-accent, #26BD6C)"
                }
                text={"Vazifa qo‘shish"}
                textcolor={"#fff"}
                typebutton="button"
                onclickbutton={onClickField}
                className={"create-btn"}
                icon={<FaPlus />}
              />
              <div style={{ display: "flex", gap: "10px" }}>
                <Button
                  backgroundcolor={"#e6483d"}
                  bordercolor={"#e6483d"}
                  text={"Ortga qaytish"}
                  textcolor={"#fff"}
                  typebutton="button"
                  // width={"200px"}
                  onclickbutton={() => navigate(-1)}
                  className={"create-btn"}
                />
                <Button
                  backgroundcolor={"#F48E2F"}
                  bordercolor={"#F48E2F"}
                  text={"Saqlash"}
                  textcolor={"#fff"}
                  typebutton="submit"
                  disabled={buttonLoading}
                  // width={"200px"}
                  className={"create-btn"}
                />
              </div>
            </ButtonWrap>
          </Form>
        </FormProvider>
      </Content>
    </Container>
  );
}
