import { Content, Wrapper } from "@/styles/style";
import { Container } from "@mantine/core";
import React from "react";
import { IFrame } from "./style";

export default function PresentAgro() {
  return (
    <Wrapper style={{ overflow: "hidden" }}>
      <IFrame src="https://presence.agro.uz/pages/login?next=%2Fpages%2F" />
    </Wrapper>
  );
}
