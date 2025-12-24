import { Content, Wrapper } from "@/styles/style";
import { Container } from "@mantine/core";
import React from "react";
import { IFrame } from "./style";

export default function EIjro() {
  return (
    <Wrapper style={{ overflow: "hidden" }}>
     
          <IFrame src="https://edo.ijro.uz/controller/manager-panel" />
    
    </Wrapper>
  );
}
