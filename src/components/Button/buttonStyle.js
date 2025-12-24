import styled from "@emotion/styled";

export const ButtonStyle = styled.button`
  width: ${(props) => props.width};
  border-radius: 4px;
  background-color: ${(props) => props.backgroundcolor};
  border: ${(props) =>
    props.bordercolor ? "1px solid " + props.bordercolor : "none"} !important;
  height: 38px;
  color: ${(props) => props.textcolor};
  padding: 7px 12px;
  font-family: "Inter" !important;
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${(props) => props.opacity ?? 1};
  gap: 8px;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  &:hover {
    /* opacity: 0.8; */
    /* transform: scale(1.05); */
    box-shadow: 0px 2px 10px 0px rgba(0, 0, 0, 0.1);
    transition: all 0.3s;
  }
  &:active {
    /* opacity: 0.8; */
    /* transform: scale(1.05); */
    box-shadow: none;
    transition: all 0.3s;
  }
  &:disabled {
    background-color: #eee
  }
`;
